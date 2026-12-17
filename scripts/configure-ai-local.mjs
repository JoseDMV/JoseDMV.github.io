import { access, writeFile, rm } from 'node:fs/promises';
// Public local settings only. The Gemini key is read by the local API from
// .dev.vars; it is never copied to an Angular asset or browser configuration.
const path = 'public/ai-config.local.json';
try {
  await access('.dev.vars');
} catch {
  await rm(path, { force: true });
  console.log('Portfolio ready. To enable local chat, configure .dev.vars and run npm run ai:dev.');
  process.exit(0);
}
await writeFile(path, JSON.stringify({
  apiUrl: 'http://127.0.0.1:8787/api/chat',
  turnstileSiteKey: '1x00000000000000000000BB',
}, null, 2) + '\n');
console.log('Local chat configured at http://127.0.0.1:8787/api/chat. Start the API with npm run ai:dev.');
