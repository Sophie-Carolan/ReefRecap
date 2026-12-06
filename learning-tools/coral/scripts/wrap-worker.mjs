import { copyFileSync, writeFileSync } from 'node:fs';
const dir = new URL('../dist/server/', import.meta.url);
copyFileSync(new URL('index.js', dir), new URL('rsc-entry.js', dir));
writeFileSync(new URL('index.js', dir), `export * from './rsc-entry.js';
import handler from './rsc-entry.js';
export default {
  async fetch(request, env, ctx) {
    const pathname = new URL(request.url).pathname;
    if (env.ASSETS && (pathname.startsWith('/_next/') || pathname.startsWith('/corals/') || pathname.startsWith('/anatomy/') || pathname === '/favicon.ico')) {
      return env.ASSETS.fetch(request);
    }
    return handler(request);
  }
};
`);
