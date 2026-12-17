import { expect, test } from '@playwright/test';

test('back-to-top appears below the top, stays clear of chat, and returns focus to the heading', async ({ page }) => {
  await page.goto('/');
  const control = page.getByRole('button', { name: 'Back to top', exact: true });
  await expect(control).toHaveCount(0);
  await page.evaluate(() => window.scrollTo({ top: 900, behavior: 'instant' }));
  await expect(control).toBeVisible();
  const top = await control.boundingBox();
  const chat = await page.locator('.ai-launcher').boundingBox();
  expect(top!.height).toBeGreaterThanOrEqual(44);
  const viewport = page.viewportSize()!;
  expect(top!.x).toBeLessThan(viewport.width / 2);
  expect(chat!.x).toBeGreaterThan(viewport.width / 2);
  expect(top!.x + top!.width).toBeLessThan(chat!.x);
  expect(Math.abs((top!.y + top!.height) - (chat!.y + chat!.height))).toBeLessThan(2);
  await control.click();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  await expect(control).toHaveCount(0);
  await expect(page.locator('main h1')).toBeFocused();
});

test('manual return to the top hides the button', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => window.scrollTo({ top: 600, behavior: 'instant' }));
  await expect(page.getByRole('button', { name: 'Back to top', exact: true })).toBeVisible();
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await expect(page.getByRole('button', { name: 'Back to top', exact: true })).toHaveCount(0);
});

test('Spanish label and reduced-motion preference work', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.addInitScript(() => localStorage.setItem('dm-language', 'es'));
  await page.goto('/');
  await page.evaluate(() => {
    window.scrollTo({ top: 600, behavior: 'instant' });
    const original = window.scrollTo.bind(window);
    window.scrollTo = ((options: ScrollToOptions) => {
      (window as any).backToTopBehavior = options.behavior;
      original(options);
    }) as typeof window.scrollTo;
  });
  const control = page.getByRole('button', { name: 'Volver arriba', exact: true });
  await expect(control).toBeVisible();
  await control.click();
  await expect.poll(() => page.evaluate(() => (window as any).backToTopBehavior)).toBe('instant');
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  await expect(control).toHaveCount(0);
});
