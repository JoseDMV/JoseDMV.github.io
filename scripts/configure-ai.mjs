import { writeFile } from 'node:fs/promises';
const apiUrl = process.env.CHAT_API_URL;
const turnstileSiteKey = process.env.TURNSTILE_SITE_KEY;
if (apiUrl || turnstileSiteKey) {
  if (!apiUrl || !turnstileSiteKey) throw new Error('Set both CHAT_API_URL and TURNSTILE_SITE_KEY (public configuration only).');
  const url = new URL(apiUrl);
  if ((url.protocol !== 'https:' && !(url.protocol === 'http:' && ['localhost', '127.0.0.1'].includes(url.hostname))) || url.pathname !== '/api/chat' || url.search || url.hash || url.username || url.password) throw new Error('CHAT_API_URL must be an HTTPS /api/chat endpoint (HTTP allowed for loopback).');
  await writeFile('public/ai-config.json', JSON.stringify({ apiUrl: url.href, turnstileSiteKey }, null, 2) + '\n');
  console.log('Wrote public assistant endpoint and CAPTCHA site key.');
}
