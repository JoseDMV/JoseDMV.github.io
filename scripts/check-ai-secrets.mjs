import { readFile, readdir } from 'node:fs/promises';
const secretNames = ['GEMINI_API_KEY', 'TURNSTILE_SECRET_KEY', 'IP_HASH_SECRET', 'CLOUDFLARE_API_TOKEN', 'CLOUDFLARE_API_KEY'];
const values = secretNames.map(name => process.env[name]).filter(Boolean);
for (const file of ['.dev.vars', '.env.production']) {
  try {
    for (const line of (await readFile(file, 'utf8')).split('\n')) {
      const i = line.indexOf('=');
      if (secretNames.includes(line.slice(0, i))) values.push(line.slice(i + 1).trim().replace(/^"|"$/g, ''));
    }
  } catch { /* CI may have no local secret files. */ }
}
// Cloudflare publishes these dummy secrets specifically for local testing.
const privateValues = values.filter(value => value.length >= 16 && !/^[123]x0{10,}/.test(value));
let count = 0;
async function scan(directory) {
  let entries;
  try { entries = await readdir(directory, { withFileTypes: true }); } catch { return; }
  for (const entry of entries) {
    if (['node_modules', '.cloudflare', '.wrangler'].includes(entry.name)) continue;
    const path = `${directory}/${entry.name}`;
    if (entry.isDirectory()) { await scan(path); continue; }
    if (!/\.(?:js|ts|txt|html|json|md|css|map|mjs|cjs|yml)$/.test(path)) continue;
    const content = await readFile(path, 'utf8'); count++;
    if (privateValues.some(value => content.includes(value)) || /AIza[\w-]{30,}|AQ\.[\w-]{35,}|(?:cfk_|cfut_|cfat_)[A-Za-z0-9]{40,}|github_pat_[A-Za-z0-9_]{40,}|gh[pousr]_[A-Za-z0-9]{30,}/.test(content)) {
      throw new Error(`Potential credential in ${path}; value withheld.`);
    }
  }
}
for (const dir of ['src', 'public', 'dist', 'worker', 'scripts', 'tests', '.github']) await scan(dir);
console.log(`PASS: ${count} source/public/browser files scanned; no private credentials found.`);
