import { pathToFileURL } from 'node:url';
import { join } from 'node:path';
const { main } = await import('./cli.mjs');
try { process.exitCode = await main(process.argv.slice(2), pathToFileURL(join(import.meta.dirname, 'worker.mjs'))); }
catch (e) { console.error(e instanceof Error ? e.message : e); process.exitCode = 2; }
