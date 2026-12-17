import { Miniflare, convertV4MiniflareOptions } from 'miniflare';
import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
const mf = new Miniflare(convertV4MiniflareOptions({
  modules: true, script: await readFile('.test-build/worker-bundle/index.js', 'utf8'),
  compatibilityDate: '2026-12-01',
  durableObjects: { QUOTAS: { className: 'ChatQuota', useSQLite: true } },
  bindings: { CHAT_ENABLED: 'false', ALLOWED_ORIGINS: 'https://josedmv.github.io' },
}));
try {
  await mf.ready;
  const response = await mf.dispatchFetch('https://worker.test/api/chat', { method: 'POST', headers: { Origin: 'https://josedmv.github.io', 'Content-Type': 'application/json' }, body: '{}' });
  assert.equal(response.status, 503);
  const namespace = await mf.getDurableObjectNamespace('QUOTAS');
  const quota = namespace.get(namespace.idFromName('runtime-quota-smoke'));
  const results = await Promise.all(Array.from({ length: 12 }, async () => {
    const r = await quota.fetch('https://quota/reserve', { method: 'POST', body: JSON.stringify({ visitor: 'a'.repeat(64) }) });
    assert.equal(r.status, 200);
    return r.json();
  }));
  assert.equal(results.filter(r => r.allowed).length, 5);
  const globalQuota = namespace.get(namespace.idFromName('runtime-global-smoke'));
  const globalResults = await Promise.all(Array.from({ length: 110 }, async (_, i) => {
    const r = await globalQuota.fetch('https://quota/reserve', { method: 'POST', body: JSON.stringify({ visitor: i.toString(16).padStart(64, '0') }) });
    return r.json();
  }));
  assert.equal(globalResults.filter(r => r.allowed).length, 100);
  console.log('PASS: local workerd endpoint fails closed, SQLite visitor/global quotas enforce atomic concurrent reservations.');
} finally { await mf.dispose(); }
