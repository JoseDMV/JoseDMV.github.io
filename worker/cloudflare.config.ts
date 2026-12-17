import { readFileSync } from 'node:fs';

// cf's native configuration for the API package. Share public settings with the
// existing Worker config; local secrets are supplied by the ignored .dev.vars.
// A plain config object avoids adding a second CLI dependency to the frontend.
const config = JSON.parse(readFileSync(new URL('../wrangler.jsonc', import.meta.url), 'utf8'));

export default {
  worker: {
    name: config.name,
    entrypoint: './src/index.ts',
    compatibilityDate: config.compatibility_date,
    observability: { enabled: false },
    env: {
      ...Object.fromEntries(Object.entries(config.vars).map(([key, value]) => [key, { type: 'text', value }])),
      GEMINI_API_KEY: { type: 'secret' },
      TURNSTILE_SECRET_KEY: { type: 'secret' },
      IP_HASH_SECRET: { type: 'secret' },
      QUOTAS: { type: 'durable-object', worker: config.name, exportName: 'ChatQuota' },
    },
    exports: { ChatQuota: { type: 'durable-object', storage: 'sqlite' } },
  },
};
