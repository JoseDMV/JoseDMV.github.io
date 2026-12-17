// Opt-in: exercises the real local Worker -> Turnstile test verification ->
// durable quota -> Gemini path. No deployment or production CAPTCHA bypass.
import { Miniflare, convertV4MiniflareOptions } from 'miniflare';
import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
const local = await readFile('.dev.vars', 'utf8');
const vars = Object.fromEntries(local.split('\n').filter(line => /^[A-Z_]+=/.test(line)).map(line => { const i = line.indexOf('='); return [line.slice(0, i), line.slice(i + 1)]; }));
if (!vars.GEMINI_API_KEY || !vars.IP_HASH_SECRET) throw new Error('Configure .dev.vars before running the live local smoke check.');
const mf = new Miniflare(convertV4MiniflareOptions({
  modules: true, script: await readFile('.test-build/worker-bundle/index.js', 'utf8'), compatibilityDate: '2026-12-01',
  durableObjects: { QUOTAS: { className: 'ChatQuota', useSQLite: true } },
  bindings: { ...vars, CHAT_ENABLED: 'true', ENVIRONMENT: 'development', AI_PROVIDER: 'gemini', GEMINI_MODEL: process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite', ALLOWED_ORIGINS: 'http://127.0.0.1:4200', TURNSTILE_SECRET_KEY: '1x0000000000000000000000000000000AA' },
}));
try {
  const response = await mf.dispatchFetch('http://127.0.0.1:8787/api/chat', {
    method: 'POST', headers: { Origin: 'http://127.0.0.1:4200', 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages: [{ role: 'user', content: 'What is David’s DevOps experience? Distinguish listed cloud skills from confirmed production infrastructure ownership.' }], challengeToken: 'XXXX.DUMMY.TOKEN.XXXX' }),
  });
  const reply = await response.json();
  assert.equal(response.status, 200, `Live Worker returned safe error ${reply.error?.code || 'unavailable'}; check configuration and provider quotas.`);
  assert.match(reply.answer, /Azure DevOps/i);
  assert(reply.sources.every(source => ['#experience', '#projects', '#skills', '#education', '#contact'].includes(source.url)));
  assert(!JSON.stringify(reply).includes(vars.GEMINI_API_KEY));
  console.log('PASS: real local Worker, Turnstile test verification, SQLite quota, Gemini answer and source allowlist.');
} finally { await mf.dispose(); }
