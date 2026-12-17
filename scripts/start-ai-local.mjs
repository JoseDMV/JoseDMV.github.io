import './prepare-ai.mjs';
import { spawn } from 'node:child_process';
import { symlink } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
const workerDirectory = fileURLToPath(new URL('../worker/', import.meta.url));
try { await symlink('../.dev.vars', new URL('../worker/.dev.vars', import.meta.url), 'file'); }
catch (error) { if (error.code !== 'EEXIST') throw error; }
// Run cf in the API package so framework detection does not start Angular or
// try to configure the portfolio for Cloudflare hosting. cf delegates to the
// existing local Worker runtime using the root configuration and .dev.vars.
const child = spawn('cf', ['dev', '--', '--ip', '127.0.0.1', '--port', '8787'], {
  cwd: workerDirectory, stdio: 'inherit', env: { ...process.env, WRANGLER_SEND_METRICS: 'false' },
});
child.on('error', error => {
  console.error(error.code === 'ENOENT'
    ? 'Cloudflare CLI is missing. Install it with npm install --global cf.'
    : 'Could not start the local API.');
  process.exitCode = 1;
});
child.on('exit', (code, signal) => { process.exitCode = signal ? 1 : code ?? 1; });
for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => child.kill(signal));
