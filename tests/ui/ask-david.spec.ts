import { expect, test, type Page } from '@playwright/test';
const api = 'https://assistant.example/api/chat';
async function setup(page: Page, configured = true) {
  await page.route('**/ai-config*.json', route => route.fulfill({ json: configured ? { apiUrl: api, turnstileSiteKey: 'test-public-key' } : { apiUrl: '', turnstileSiteKey: '' } }));
  await page.route('https://challenges.cloudflare.com/turnstile/v0/api.js*', route => route.fulfill({ contentType: 'application/javascript', body: `
    let callback; window.turnstile = {
      render(element, options) { window.testTurnstileOptions = options; callback = options.callback; callback('test-challenge'); return 'widget'; },
      reset() { callback?.('new-test-challenge'); }, remove() {}
    };` }));
  await page.goto('/');
  await page.getByRole('button', { name: 'Ask David AI', exact: true }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  if (configured) await expect(page.locator('#ai-question')).toBeEnabled();
  await page.locator('.ai-panel').evaluate(e => Promise.all(e.getAnimations().map(a => a.finished)));
}
const reply = { answer: 'David contributed to a Backbase migration using Angular and microfrontends.', sources: [{ id: 'experience', url: '#experience', label: 'Experience / Experiencia' }] };
test('launcher opens, Escape closes and restores focus', async ({ page }) => {
  await setup(page);
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).not.toBeVisible();
  await expect(page.getByRole('button', { name: 'Ask David AI', exact: true })).toBeFocused();
});
test('suggestion sends verified question and shows approved source', async ({ page }) => {
  let sent: any;
  await page.route(api, route => { sent = route.request().postDataJSON(); return route.fulfill({ json: reply }); });
  await setup(page);
  await page.getByRole('button', { name: "What's David's experience in digital banking?" }).click();
  await expect(page.getByText(reply.answer, { exact: true }).first()).toBeVisible();
  expect(sent.challengeToken).toBe('test-challenge');
  expect(sent.messages).toHaveLength(1);
  await expect(page.getByRole('link', { name: 'Experience / Experiencia' })).toHaveAttribute('href', '#experience');
});
test('Enter sends, Shift+Enter adds newline, duplicate submission is blocked', async ({ page }) => {
  let calls = 0; let release!: () => void;
  const ready = new Promise<void>(r => { release = r; });
  await page.route(api, async route => { calls++; await ready; await route.fulfill({ json: reply }); });
  await setup(page);
  const input = page.locator('#ai-question');
  await input.fill('Tell me about');
  await input.press('Shift+Enter');
  await input.press('a');
  expect(await input.inputValue()).toContain('\n');
  await input.press('Enter');
  await expect(input).toBeDisabled();
  await expect(page.getByRole('button', { name: 'Send question' })).toBeDisabled();
  await expect.poll(() => calls).toBe(1);
  release();
  await expect(input).toBeEnabled();
});
test('errors preserve input, retry sends once, reset clears history', async ({ page }) => {
  let calls = 0; const histories: any[] = [];
  await page.route(api, route => { histories.push(route.request().postDataJSON().messages); return route.fulfill(++calls === 1 ? { status: 503, json: { error: { code: 'unavailable' } } } : { json: reply }); });
  await setup(page);
  const input = page.locator('#ai-question');
  await input.fill('What does David know about Angular?'); await input.press('Enter');
  await expect(input).toHaveValue('What does David know about Angular?');
  await expect(page.getByRole('button', { name: 'Retry question' })).toBeEnabled();
  await page.getByRole('button', { name: 'Retry question' }).click();
  await expect(page.getByText(reply.answer, { exact: true }).first()).toBeVisible();
  expect(histories[1]).toEqual(histories[0]);
  await page.getByRole('button', { name: 'Clear conversation' }).click();
  await expect(page.locator('.ai-message')).toHaveCount(0);
  await expect(input).toHaveValue('');
  await expect(input).toBeFocused();
});
test('follow-ups include bounded alternating context without system messages', async ({ page }) => {
  const histories: any[] = [];
  await page.route(api, route => { histories.push(route.request().postDataJSON().messages); return route.fulfill({ json: { ...reply, answer: `${reply.answer} (${histories.length})` } }); });
  await setup(page);
  for (let i = 0; i < 6; i++) {
    await page.locator('#ai-question').fill(`Question ${i}`);
    await page.getByRole('button', { name: 'Send question' }).click();
    await expect(page.locator('#ai-question')).toBeEnabled();
    await expect.poll(() => histories.length).toBe(i + 1);
    await expect(page.locator('.ai-message:not(.ai-user) p').last()).toHaveText(`${reply.answer} (${i + 1})`);
    await expect(page.locator('.ai-thinking')).toHaveCount(0);
  }
  const recent = histories.at(-1);
  expect(recent.length).toBe(7);
  expect(recent.map((m: any) => m.role)).toEqual(['user', 'assistant', 'user', 'assistant', 'user', 'assistant', 'user']);
  expect(recent.at(-1).content).toBe('Question 5');
  await expect(page.locator('.ai-message')).toHaveCount(8);
});
test('plain-text rendering prevents HTML execution and drops unsafe source links', async ({ page }) => {
  await page.route(api, route => route.fulfill({ json: { answer: '<img src=x onerror="window.hacked=true">', sources: [{ id: 'contact', url: 'javascript:alert(1)', label: 'unsafe' }] } }));
  await setup(page);
  await page.locator('#ai-question').fill('Test'); await page.locator('#ai-question').press('Enter');
  await expect(page.locator('.ai-message p').last()).toHaveText('<img src=x onerror="window.hacked=true">');
  await expect(page.locator('.ai-message img')).toHaveCount(0);
  await expect(page.getByRole('link', { name: 'unsafe' })).toHaveCount(0);
  expect(await page.evaluate(() => (window as any).hacked)).toBeUndefined();
});
test('unconfigured state is honest and provides contact', async ({ page }) => {
  await setup(page, false);
  await expect(page.getByText('The assistant is not configured yet.', { exact: false })).toBeVisible();
  await expect(page.locator('#ai-question')).toBeDisabled();
  await page.getByRole('link', { name: 'Contact David', exact: true }).click();
  await expect(page.getByRole('dialog')).not.toBeVisible();
  expect(page.url()).toContain('#contact');
});
test('rate-limit cooldown prevents retry storms', async ({ page }) => {
  await page.route(api, route => route.fulfill({ status: 429, headers: { 'Retry-After': '60' }, json: { error: { code: 'rate_limited' } } }));
  await setup(page);
  await page.locator('#ai-question').fill('Banking?'); await page.locator('#ai-question').press('Enter');
  await expect(page.getByText('The assistant has reached a request limit.', { exact: false })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Retry question' })).toBeDisabled();
});
test('locale, theme, responsive bounds and focus trap', async ({ page }, testInfo) => {
  await page.addInitScript(() => { localStorage.setItem('dm-language', 'es'); localStorage.setItem('dm-theme', 'light'); });
  await setup(page);
  await expect(page.getByText('Conoce al ingeniero detrás del trabajo.')).toBeVisible();
  const panel = page.getByRole('dialog'); const box = await panel.boundingBox();
  const viewport = page.viewportSize()!;
  expect(box!.x).toBeGreaterThanOrEqual(0);
  expect(box!.x + box!.width).toBeLessThanOrEqual(viewport.width + 1);
  expect(box!.y).toBeGreaterThanOrEqual(0);
  expect(box!.y + box!.height).toBeLessThanOrEqual(viewport.height + 1);
  expect(await page.locator('html').evaluate(e => e.scrollWidth <= innerWidth)).toBe(true);
  for (let i = 0; i < 16; i++) await page.keyboard.press('Tab');
  expect(await panel.evaluate(e => e.contains(document.activeElement))).toBe(true);
  await page.screenshot({ animations: 'disabled', path: `test-results/ask-david-${testInfo.project.name}-light-es.png` });
});
test('desktop/mobile dark welcome layout', async ({ page }, testInfo) => {
  await page.addInitScript(() => localStorage.setItem('dm-theme', 'dark'));
  await setup(page);
  await page.screenshot({ animations: 'disabled', path: `test-results/ask-david-${testInfo.project.name}-dark-en.png` });
  await expect(page.locator('.ai-panel')).toBeVisible();
});

test('background click closes chat, restores scroll/focus and preserves the draft', async ({ page }) => {
  await setup(page);
  await page.locator('#ai-question').fill('My unfinished question');
  await expect(page.locator('body')).toHaveCSS('overflow', 'hidden');
  await page.mouse.click(8, 4);
  await expect(page.getByRole('dialog')).not.toBeVisible();
  await expect(page.getByRole('button', { name: 'Ask David AI', exact: true })).toBeFocused();
  await expect(page.locator('body')).not.toHaveCSS('overflow', 'hidden');
  await page.getByRole('button', { name: 'Ask David AI', exact: true }).click();
  await expect(page.locator('#ai-question')).toHaveValue('My unfinished question');
});
test('clicking inside the panel keeps it open', async ({ page }) => {
  await setup(page);
  await page.locator('.ai-welcome h3').click();
  await expect(page.getByRole('dialog')).toBeVisible();
});
test('dragging from the panel onto the background does not dismiss it', async ({ page }) => {
  await setup(page);
  const box = await page.locator('.ai-welcome h3').boundingBox();
  await page.mouse.move(box!.x + 12, box!.y + 12);
  await page.mouse.down();
  await page.mouse.move(8, 4);
  await page.mouse.up();
  await expect(page.getByRole('dialog')).toBeVisible();
});

test('approved email, profile and resume names are visible clickable answer links', async ({ page }) => {
  await page.route(api, route => route.fulfill({ json: { answer: 'Email: josedavid_maza@hotmail.com.\nLinkedIn\nGitHub\nEnglish resume\nSpanish resume\n[Untrusted](https://evil.example)', sources: [] } }));
  await setup(page);
  await page.locator('#ai-question').fill('How can I contact David?');
  await page.getByRole('button', { name: 'Send question', exact: true }).click();
  const answer = page.locator('.ai-message:not(.ai-user)');
  await expect(answer.getByRole('link', { name: 'josedavid_maza@hotmail.com', exact: true })).toHaveAttribute('href', 'mailto:josedavid_maza@hotmail.com');
  await expect(answer.getByRole('link', { name: 'GitHub', exact: true })).toHaveAttribute('href', 'https://github.com/JoseDMV');
  await expect(answer.getByRole('link', { name: 'LinkedIn', exact: true })).toHaveAttribute('target', '_blank');
  await expect(answer.getByRole('link', { name: 'English resume', exact: true })).toHaveAttribute('href', 'resume-david-maza-en.pdf');
  await expect(answer.getByRole('link', { name: 'Spanish resume', exact: true })).toHaveAttribute('href', 'resume-david-maza-es.pdf');
  await expect(answer.getByRole('link', { name: 'Untrusted' })).toHaveCount(0);
  await expect(answer.getByRole('link', { name: 'GitHub', exact: true })).toBeVisible();
});
test('verification is interaction-only and token refresh does not add a success panel', async ({ page }) => {
  await page.route(api, route => route.fulfill({ json: reply }));
  await setup(page);
  expect(await page.evaluate(() => (window as any).testTurnstileOptions.appearance)).toBe('interaction-only');
  await page.locator('#ai-question').fill('Angular?');
  await page.getByRole('button', { name: 'Send question', exact: true }).click();
  await expect(page.locator('.ai-message:not(.ai-user)')).toHaveCount(1);
  await page.locator('#ai-question').fill('And backend?');
  await expect(page.getByRole('button', { name: 'Send question', exact: true })).toBeEnabled();
  expect(await page.locator('.ai-verification').evaluate(e => e.getBoundingClientRect().height)).toBe(0);
});
test('scrolling preserves older reading position and offers smooth return to latest', async ({ page }) => {
  let calls = 0; let release!: () => void;
  const gate = new Promise<void>(resolve => { release = resolve; });
  const longAnswer = Array.from({ length: 16 }, (_, i) => `Paragraph ${i}: David builds accessible Angular applications and enterprise platforms.`).join('\n\n');
  await page.route(api, async route => {
    calls++;
    if (calls === 2) await gate;
    await route.fulfill({ json: { answer: longAnswer, sources: [] } });
  });
  await setup(page);
  await page.locator('#ai-question').fill('Experience?');
  await page.getByRole('button', { name: 'Send question', exact: true }).click();
  const thread = page.locator('#ai-thread');
  const distance = () => thread.evaluate(e => e.scrollHeight - e.scrollTop - e.clientHeight);
  await expect(page.locator('.ai-message:not(.ai-user)')).toHaveCount(1);
  await expect.poll(distance).toBeLessThan(5);
  await page.locator('#ai-question').fill('Tell me more');
  await page.getByRole('button', { name: 'Send question', exact: true }).click();
  await expect.poll(() => calls).toBe(2);
  await thread.evaluate(e => { e.dispatchEvent(new WheelEvent('wheel', { deltaY: -500 })); e.scrollTo({ top: 0, behavior: 'instant' }); e.dispatchEvent(new Event('scroll')); });
  await expect(page.getByRole('button', { name: 'Back to latest', exact: true })).toBeVisible();
  release();
  await expect(page.locator('.ai-message:not(.ai-user)')).toHaveCount(2);
  await expect.poll(() => thread.evaluate(e => e.scrollTop)).toBeLessThan(5);
  await page.getByRole('button', { name: 'Back to latest', exact: true }).click();
  await expect.poll(distance).toBeLessThan(5);
  await expect(page.getByRole('button', { name: 'Back to latest', exact: true })).toHaveCount(0);
});
test('reduced motion uses immediate scrolling instead of animation', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.route(api, route => route.fulfill({ json: reply }));
  await setup(page);
  await page.locator('#ai-thread').evaluate(e => {
    const scroll = e.scrollTo.bind(e);
    e.scrollTo = ((options: ScrollToOptions) => { (window as any).lastChatScrollBehavior = options.behavior; scroll(options); }) as typeof e.scrollTo;
  });
  await page.locator('#ai-question').fill('Experience?');
  await page.getByRole('button', { name: 'Send question', exact: true }).click();
  await expect.poll(() => page.evaluate(() => (window as any).lastChatScrollBehavior)).toBe('instant');
});
