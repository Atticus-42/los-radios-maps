// node build-terrain.mjs <regionId>
import { fromUrl } from 'geotiff';
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib';
const regions = JSON.parse(fs.readFileSync(new URL('./regions.json', import.meta.url)));
const id = process.argv[2]; const reg = regions[id]; if (!reg) throw new Error('unknown region ' + id);
const [w, s, e, n] = reg.bbox; const SIZE = 3601;
const regionDir = path.join('out', id);
const outDir = path.join(regionDir, 'terrain'); fs.mkdirSync(outDir, { recursive: true });
const seaFile = path.join(regionDir, 'sea-tiles.json');
const key = (la, lo) => `${la >= 0 ? 'N' : 'S'}${String(Math.abs(la)).padStart(2, '0')}${lo >= 0 ? 'E' : 'W'}${String(Math.abs(lo)).padStart(3, '0')}`;
const cop = (la, lo) => {
  const ns = la >= 0 ? 'N' : 'S', ew = lo >= 0 ? 'E' : 'W';
  const name = `Copernicus_DSM_COG_10_${ns}${String(Math.abs(la)).padStart(2, '0')}_00_${ew}${String(Math.abs(lo)).padStart(3, '0')}_00_DEM`;
  return `https://copernicus-dem-30m.s3.amazonaws.com/${name}/${name}.tif`;
};
const sleep = ms => new Promise(r => setTimeout(r, ms));
// Returns the HTTP status; retries network errors / 5xx up to 3 times with backoff, then throws.
async function head(url) {
  let last;
  for (let a = 0; a < 3; a++) {
    try {
      const r = await fetch(url, { method: 'HEAD' });
      if (r.status < 500) return r.status;
      last = new Error('HTTP ' + r.status);
    } catch (err) { last = err; }
    await sleep(1000 * 2 ** a);
  }
  throw last;
}
const sea = new Set(fs.existsSync(seaFile) ? JSON.parse(fs.readFileSync(seaFile, 'utf8')) : []);
const failures = [];
for (let la = Math.floor(s); la < Math.ceil(n); la++) for (let lo = Math.floor(w); lo < Math.ceil(e); lo++) {
  const k = key(la, lo), file = path.join(outDir, `${k}.lrt`);
  if (fs.existsSync(file)) { console.log('skip', k); continue; }
  const url = cop(la, lo);
  try {
    const status = await head(url);
    // Only 403/404 means "no COG published" (all-sea tile). Anything else is a real failure.
    if (status === 403 || status === 404) { console.log('sea', k, status); sea.add(k); continue; }
    if (status < 200 || status >= 300) throw new Error('unexpected HTTP ' + status);
    const img = await (await fromUrl(url)).getImage();
    // Copernicus COGs vary in width by latitude; resample to SIZE x SIZE.
    const [ras] = await img.readRasters({ width: SIZE, height: SIZE, resampleMethod: 'bilinear' });
    const buf = Buffer.alloc(16 + SIZE * SIZE * 2);
    buf.write('LRT1', 0, 'ascii'); buf.writeInt16LE(la, 4); buf.writeInt16LE(lo, 6); buf.writeUInt16LE(SIZE, 8);
    for (let i = 0; i < SIZE * SIZE; i++) {
      const v = ras[i]; buf.writeInt16LE(Number.isFinite(v) ? Math.max(-32767, Math.min(32767, Math.round(v))) : -32768, 16 + i * 2);
    }
    const tmp = `${file}.tmp`;
    fs.writeFileSync(tmp, zlib.zstdCompressSync(buf, { params: { [zlib.constants.ZSTD_c_compressionLevel]: 19 } }));
    fs.renameSync(tmp, file);
    console.log('wrote', k);
  } catch (err) {
    console.error('FAILED', k, String((err && err.message) || err));
    failures.push(k);
  }
}
fs.writeFileSync(seaFile, JSON.stringify([...sea].sort()));
if (failures.length) { console.error('failed tiles:', failures.join(', ')); process.exit(1); }
