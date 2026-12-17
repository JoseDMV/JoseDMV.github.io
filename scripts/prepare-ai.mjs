import { access, symlink } from 'node:fs/promises';

// Reuse the root npm install from the API package. This prepares tooling only;
// it does not read credentials, contact Cloudflare, upload files, or deploy.
await access(new URL('../node_modules/wrangler/package.json', import.meta.url)).catch(() => {
  throw new Error('Install repository dependencies with npm ci before preparing the API.');
});
try { await symlink('../node_modules', new URL('../worker/node_modules', import.meta.url), 'dir'); }
catch (error) { if (error.code !== 'EEXIST') throw error; }
console.log('API tooling ready. Cloudflare commands run from worker/.');
