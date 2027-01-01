// Tiles of a joined country map must be the ones that were checked, and its metas the same apart from the build date.
// node check-country.mjs <folder> <approved.json> <earliest build date>      node check-country.mjs --make <folder> > approved.json
import { readFileSync, readdirSync } from 'node:fs'; import { createHash } from 'node:crypto'; import { join } from 'node:path';
const PACKS = ['cover-luzon', 'cover-visayas', 'cover-mindanao'];
const sha = f => createHash('sha256').update(readFileSync(f)).digest('hex');
const read = dir => { const tiles = {}, meta = {}, built = {};
  for (const p of PACKS) {
    for (const f of readdirSync(join(dir, p), { recursive: true }).map(x => String(x).replaceAll('\\', '/')).filter(x => x.endsWith('.lcc')).sort()) tiles[`${p}/${f}`] = sha(join(dir, p, f));
    const { built: b, ...rest } = JSON.parse(readFileSync(join(dir, p, 'coverage/meta.json'), 'utf8')); meta[p] = rest; built[p] = b;
  }
  return { tiles, meta, built }; };
if (process.argv[2] === '--make') { const { tiles, meta } = read(process.argv[3]); process.stdout.write(JSON.stringify({ tiles, meta }, null, 1) + '\n'); process.exit(0); }
const [dir, list, earliest] = process.argv.slice(2), want = JSON.parse(readFileSync(list, 'utf8')), got = read(dir), bad = [];
if (!/^\d{4}-\d\d-\d\d$/.test(earliest ?? '')) bad.push('no earliest date given');
for (const k of new Set([...Object.keys(want.tiles), ...Object.keys(got.tiles)])) if (want.tiles[k] !== got.tiles[k]) bad.push(`tile ${k}: ${got.tiles[k] ? 'differs' : 'missing'}`);
for (const p of PACKS) {
  if (JSON.stringify(got.meta[p]) !== JSON.stringify(want.meta[p])) bad.push(`${p}: meta.json differs from the checked one`);
  if ((got.meta[p].failedSites ?? 0) !== 0 || (got.meta[p].failedReach ?? 0) !== 0) bad.push(`${p}: has failed sites`);
  if (!(got.built[p] >= earliest)) bad.push(`${p}: built ${got.built[p]}, needs ${earliest} or later`);
}
if (bad.length) { console.error(bad.slice(0, 20).join('\n')); process.exit(1); }
console.log(`${Object.keys(got.tiles).length} tiles match the checked ones; built ${JSON.stringify(got.built)}`);
