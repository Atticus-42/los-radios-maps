// node make-manifest.mjs <regionId> [--allow-unversioned]   (--help for the flags)
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto';
import { BUILDER_VERSION } from './coverage/builder-version.mjs';
const HELP = `Usage: node make-manifest.mjs <regionId> [--allow-unversioned]
Writes out/<regionId>/manifest.json (run from tools/packs). The region must be in regions.json.

A coverage pack (cover-luzon) is refused unless its coverage/meta.json is LCOV1, is not a one-province build,
counts sites for smart, globe and dito, has main and reach tiles for each in equal numbers, has no
failed site or low-band pass, and was made by the current builder (version ${BUILDER_VERSION}).

  --allow-unversioned  Accept a coverage meta.json with no builder version (a build started before the field
                       existed). Use it only after checking by hand that every tile came from one finished run
                       of the current builder. An older builder version is still refused, and so is everything else.
  --help               Show this text.`;
const flags = process.argv.slice(2).filter(a => a.startsWith('--'));
if (flags.includes('--help') || process.argv.includes('-h')) { console.log(HELP); process.exit(0); }
const unknown = flags.find(a => a !== '--allow-unversioned');
if (unknown) { console.error(`ERROR: unknown flag ${unknown}. Run with --help for the flags.`); process.exit(1); }
const allowUnversioned = flags.includes('--allow-unversioned');
const regions = JSON.parse(fs.readFileSync(new URL('./regions.json', import.meta.url)));
const id = process.argv.slice(2).find(a => !a.startsWith('-')); const reg = regions[id]; if (!reg) { console.error('unknown region ' + id); process.exit(1); }
const dir = path.join('out', id);
const files = [];
const add = rel => {
  const b = fs.readFileSync(path.join(dir, rel));
  files.push({ path: rel, bytes: b.length, sha256: crypto.createHash('sha256').update(b).digest('hex') });
};
// A tower pack (kind "cells", cell Task 5): exactly cells/515.cel and its CC BY-SA attribution, no terrain checks.
// A mast pack (kind "masts"): exactly masts/ph.json and its ODbL attribution, kept apart from the OpenCelliD file.
const ONLY = { cells: ['cells/515.cel', 'cells/ATTRIBUTION.txt', 'build-cells.mjs'], masts: ['masts/ph.json', 'masts/ATTRIBUTION.txt', 'build-masts.mjs'], sites: ['sites/ph.json', 'sites/ATTRIBUTION.txt', 'build-sites.mjs'] }[reg.kind];
// A site pack (kind "sites"): exactly sites/ph.json and its attribution (the Smart and Globe site lists), apart from both of the above.
if (ONLY) {
  const [data, attribution, builder] = ONLY;
  for (const rel of [data, attribution]) {
    if (!fs.existsSync(path.join(dir, rel))) { console.error(`ERROR: ${id}: ${rel} is missing; a ${reg.kind} pack must carry its data file and its ATTRIBUTION.txt. Re-run ${builder}.`); process.exit(1); }
    add(rel);
  }
  fs.writeFileSync(path.join(dir, 'manifest.json'), JSON.stringify({ region: id, name: reg.name, kind: reg.kind, version: new Date().toISOString().slice(0, 10), bbox: reg.bbox, files }, null, 1));
  console.log(id, files.length, 'files', (files.reduce((a, f) => a + f.bytes, 0) / 1e6).toFixed(1), 'MB');
  process.exit(0);
}
// A coverage pack (kind "coverage"): coverage/meta.json plus every coverage/<network>/<layer>/<key>.lcc tile build-coverage.mjs wrote.
if (reg.kind === 'coverage') {
  // Nothing is written unless the pack is whole: each refusal is one sentence that names what is wrong.
  const refuse = why => { console.error(`ERROR: ${id}: ${why}`); process.exit(1); };
  const cdir = path.join(dir, 'coverage');
  if (!fs.existsSync(path.join(cdir, 'meta.json'))) refuse('coverage/meta.json is missing, so the build did not finish. Re-run build-coverage.mjs.');
  let cmeta;
  try { cmeta = JSON.parse(fs.readFileSync(path.join(cdir, 'meta.json'), 'utf8')); } catch { refuse('coverage/meta.json cannot be read as JSON. Re-run build-coverage.mjs.'); }
  if (!cmeta || typeof cmeta !== 'object') refuse('coverage/meta.json cannot be read as JSON. Re-run build-coverage.mjs.');
  if (cmeta.format !== 'LCOV1') refuse(`the meta.json format is ${cmeta.format ?? 'not given'}, not LCOV1.`);
  if (cmeta.partial !== undefined) refuse(`this build covers only ${cmeta.partial}; a one-province build is never published. Re-run build-coverage.mjs without --only.`);
  if (cmeta.builder === undefined || cmeta.builder === null) {
    if (!allowUnversioned) refuse(`meta.json has no builder version, so it cannot be shown that builder ${BUILDER_VERSION} made these tiles; re-run build-coverage.mjs, or pass --allow-unversioned after checking the build by hand.`);
  } else if (!Number.isInteger(cmeta.builder)) refuse(`meta.json has no builder version that can be read (${JSON.stringify(cmeta.builder)}). Re-run build-coverage.mjs.`);
  else if (cmeta.builder < BUILDER_VERSION) refuse(`this pack was made by builder version ${cmeta.builder} and the current builder is version ${BUILDER_VERSION}. Re-run build-coverage.mjs.`);
  const NETS = ['smart', 'globe', 'dito'], LAYERS = ['main', 'reach'];
  for (const net of NETS) {
    const n = cmeta.sites?.[net];
    // An island group may have no tower of a network standing on it; Luzon never lacks one.
    if (!Number.isInteger(n) || n < 0 || (n === 0 && id === 'cover-luzon')) refuse(`meta.json has no site count for ${net}, so ${net} was not modelled in this build.`);
    if (id !== 'cover-luzon' && (!Number.isInteger(cmeta.modelled?.[net]) || cmeta.modelled[net] <= 0)) refuse(`meta.json has no modelled count for ${net} above zero, so ${net} was not modelled in this build.`);
  }
  // A site or a low-band pass that could not be modelled reads as "no usable signal", which nobody worked out, so the build is not published.
  const total = NETS.reduce((a, net) => a + cmeta.sites[net], 0);
  if ((cmeta.failedSites ?? 0) !== 0) refuse(`${cmeta.failedSites} of ${total} sites could not be modelled; fix the cause and re-run build-coverage.mjs.`);
  if ((cmeta.failedReach ?? 0) !== 0) refuse(`${cmeta.failedReach} low-band pass could not be modelled; fix the cause and re-run build-coverage.mjs.`);
  add('coverage/meta.json');
  const counts = [];
  for (const net of NETS) for (const layer of LAYERS) {
    const ldir = path.join(cdir, net, layer);
    const tiles = fs.existsSync(ldir) ? fs.readdirSync(ldir).filter(f => /^[NS][0-9]{2}[EW][0-9]{3}[.]lcc$/.test(f)).sort() : [];
    if (!tiles.length) refuse(`${net} has no ${layer} tiles.`);
    counts.push(`${net} ${layer} ${tiles.length}`);
    tiles.forEach(f => add(`coverage/${net}/${layer}/${f}`));
  }
  // A full run writes every land tile for every network and layer, so unequal counts mean tiles from different runs.
  if (new Set(counts.map(c => c.split(' ')[2])).size > 1) refuse(`the tile counts differ (${counts.join(', ')}), so the tiles come from more than one run.`);
  const big = files.filter(f => f.bytes > 100e6);
  if (big.length) refuse(`a file is over 100 MB: ${big[0].path}`);
  fs.writeFileSync(path.join(dir, 'manifest.json'), JSON.stringify({ region: id, name: reg.name, kind: reg.kind, version: new Date().toISOString().slice(0, 10), bbox: reg.bbox, files }, null, 1));
  console.log(id, files.length, 'files', (files.reduce((a, f) => a + f.bytes, 0) / 1e6).toFixed(1), 'MB');
  process.exit(0);
}
// Whitelist: only terrain/*.lrt, landcover/*.lcv and topo.pmtiles (ignores *.tmp, sea-tiles.json, anything else).
const tdir = path.join(dir, 'terrain');
if (fs.existsSync(tdir)) fs.readdirSync(tdir).filter(f => /^[NS][0-9]{2}[EW][0-9]{3}[.]lrt$/.test(f)).sort().forEach(f => add('terrain/' + f));
const ldir = path.join(dir, 'landcover');
if (fs.existsSync(ldir)) fs.readdirSync(ldir).filter(f => /^[NS][0-9]{2}[EW][0-9]{3}[.]lcv$/.test(f)).sort().forEach(f => add('landcover/' + f));
const fdir = path.join(dir, 'forest');
if (fs.existsSync(fdir)) fs.readdirSync(fdir).filter(f => /^[NS][0-9]{2}[EW][0-9]{3}[.]lbe$/.test(f)).sort().forEach(f => add('forest/' + f));
if (files.some(f => f.path.startsWith('forest/'))) {
  const missing = files.filter(f => f.path.startsWith('terrain/')).map(f => f.path.replace('terrain/', 'forest/').replace('.lrt', '.lbe')).filter(p => !files.some(f => f.path === p));
  if (missing.length || !fs.existsSync(path.join(fdir, 'ATTRIBUTION.txt'))) {
    console.error(`ERROR: ${id}: incomplete forest layer or missing forest/ATTRIBUTION.txt: ${missing.join(', ')}`); process.exit(1);
  }
  add('forest/ATTRIBUTION.txt');
}
if (fs.existsSync(path.join(dir, 'topo.pmtiles'))) add('topo.pmtiles');
// The sunspot forecast from build-ssn.mjs --pack, newer than the one inside the app.
if (fs.existsSync(path.join(dir, 'hf', 'ssn.json'))) add('hf/ssn.json');
const seaFile = path.join(dir, 'sea-tiles.json');
const seaTiles = fs.existsSync(seaFile) ? JSON.parse(fs.readFileSync(seaFile, 'utf8')) : [];
const [w, s, e, n] = reg.bbox; const have = new Set(files.map(f => f.path)); const sea = new Set(seaTiles);
const missing = [];
for (let la = Math.floor(s); la < Math.ceil(n); la++) for (let lo = Math.floor(w); lo < Math.ceil(e); lo++) {
  const k = `${la >= 0 ? 'N' : 'S'}${String(Math.abs(la)).padStart(2, '0')}${lo >= 0 ? 'E' : 'W'}${String(Math.abs(lo)).padStart(3, '0')}`;
  if (!have.has(`terrain/${k}.lrt`) && !sea.has(k)) missing.push(k);
}
if (missing.length) { console.error(`ERROR: ${id}: tiles neither built nor recorded as sea: ${missing.join(', ')}. Re-run build-terrain.mjs.`); process.exit(1); }
// Land cover is optional per pack; if any was built, every cell must be built or recorded in no-landcover.json.
const noLcFile = path.join(dir, 'no-landcover.json');
const noLandCover = fs.existsSync(noLcFile) ? JSON.parse(fs.readFileSync(noLcFile, 'utf8')) : [];
if (files.some(f => f.path.startsWith('landcover/'))) {
  const nl = new Set(noLandCover), lcMissing = [];
  for (let la = Math.floor(s); la < Math.ceil(n); la++) for (let lo = Math.floor(w); lo < Math.ceil(e); lo++) {
    const k = `${la >= 0 ? 'N' : 'S'}${String(Math.abs(la)).padStart(2, '0')}${lo >= 0 ? 'E' : 'W'}${String(Math.abs(lo)).padStart(3, '0')}`;
    if (!have.has(`landcover/${k}.lcv`) && !nl.has(k)) lcMissing.push(k);
  }
  if (lcMissing.length) { console.error(`ERROR: ${id}: cells neither built nor recorded as no land cover: ${lcMissing.join(', ')}. Re-run build-landcover.mjs.`); process.exit(1); }
}
const list = f => JSON.stringify({ region: id, name: reg.name, version: new Date().toISOString().slice(0, 10), bbox: reg.bbox, seaTiles, ...(noLandCover.length ? { noLandCover } : {}), files: f }, null, 1);
// Apps up to 2.0.0-preview.29 refuse a manifest that lists forest/ files, so the full list goes in pack.json
// (read first by newer apps) and manifest.json keeps only what every app accepts. When publishing a forest
// layer to a region already on the host, add pack.json and forest/ and leave the host's manifest.json as it
// is: a new manifest.json version makes old apps download the whole region again.
fs.writeFileSync(path.join(dir, 'manifest.json'), list(files.filter(f => !f.path.startsWith('forest/'))));
fs.writeFileSync(path.join(dir, 'pack.json'), list(files));
console.log(id, files.length, 'files', (files.reduce((a, f) => a + f.bytes, 0) / 1e6).toFixed(0), 'MB');
