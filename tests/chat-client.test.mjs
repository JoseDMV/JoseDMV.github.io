import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';
const source = await readFile('src/app/shared/ask-david/chat-client.ts', 'utf8');
const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
const { validConfig, parseReply, linkifyApprovedText } = await import(`data:text/javascript;base64,${Buffer.from(compiled).toString('base64')}`);
test('public config accepts HTTPS or loopback endpoints, rejects unsafe URLs', () => {
  assert(validConfig({ apiUrl: 'https://api.example/api/chat', turnstileSiteKey: 'public-site-key' }));
  assert(validConfig({ apiUrl: 'http://127.0.0.1:8787/api/chat', turnstileSiteKey: 'public-site-key' }));
  for (const apiUrl of ['', 'javascript:alert(1)', 'http://remote.example/api/chat', 'https://user:pass@api.example/api/chat', 'https://api.example/api/chat?key=secret', 'https://api.example/other']) assert.equal(validConfig({ apiUrl, turnstileSiteKey: 'public' }), null);
});
test('reply validation drops arbitrary source URLs and rejects malformed content', () => {
  const reply = parseReply({ answer: '<script>plain text</script>', sources: [{ id: 'contact', url: '#contact', label: 'Contact' }, { id: 'contact', url: 'javascript:alert(1)', label: 'Bad' }, { id: 'evil', url: 'https://evil.example', label: 'Bad' }] });
  assert.equal(reply.sources.length, 1);
  assert.equal(reply.answer, '<script>plain text</script>'); // Angular interpolation escapes it.
  for (const value of [null, {}, { answer: '', sources: [] }, { answer: 'x'.repeat(5001), sources: [] }]) assert.throws(() => parseReply(value));
});

const approvedLinks = [
  { labels: ['GitHub'], href: 'https://github.com/JoseDMV', newTab: true },
  { labels: ['English resume', 'CV en inglés'], href: 'resume-david-maza-en.pdf', newTab: true },
  { labels: ['josedavid_maza@hotmail.com'], href: 'mailto:josedavid_maza@hotmail.com' },
];
test('approved labels, email, Markdown and URLs become canonical links', () => {
  const text = 'GitHub — English resume. CV en inglés: josedavid_maza@hotmail.com.';
  const parts = linkifyApprovedText(text, approvedLinks);
  assert.equal(parts.map(p => p.text).join(''), text);
  assert.deepEqual(parts.filter(p => p.href).map(p => p.href), [approvedLinks[0].href, approvedLinks[1].href, approvedLinks[1].href, approvedLinks[2].href]);
  assert.equal(linkifyApprovedText('[Profile](https://github.com/JoseDMV)', approvedLinks)[0].href, approvedLinks[0].href);
  assert.equal(linkifyApprovedText('https://github.com/JoseDMV.', approvedLinks)[0].href, approvedLinks[0].href);
});
test('unapproved URLs, Markdown targets and partial names never become anchors', () => {
  for (const text of ['https://evil.example/GitHub', '[GitHub](javascript:alert(1))', '[GitHub](https://evil.example)', 'GitHubber', 'someone@GitHub.com', '<img src=x onerror=alert(1)>']) {
    const parts = linkifyApprovedText(text, approvedLinks);
    assert(parts.every(p => !p.href), text);
    assert.equal(parts.map(p => p.text).join(''), text);
  }
});
