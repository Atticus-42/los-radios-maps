// node build-landcover.mjs <regionId>
// ESA WorldCover 2021 v200 (3x3 deg COGs, 10 m) -> out/<id>/landcover/<key>.lcv (1201x1201, uint8 class, rows N->S, zstd).
import { fromUrl } from 'geotiff';
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib';
const regions = JSON.parse(fs.readFileSync(new URL('./regions.json', import.meta.url)));
const id = process.argv[2]; const reg = regions[id]; if (!reg) throw new Error('unknown region ' + id);
const [w, s, e, n] = reg.bbox; const SIZE = 1201;
const regionDir = path.join('out', id);
const outDir = path.join(regionDir, 'landcover'); fs.mkdirSync(outDir, { recursive: true });
const noFile = path.join(regionDir, 'no-landcover.json');
const key = (la, lo) => `${la >= 0 ? 'N' : 'S'}${String(Math.abs(la)).padStart(2, '0')}${lo >= 0 ? 'E' : 'W'}${String(Math.abs(lo)).padStart(3, '0')}`;
const fl3 = v => Math.floor(v / 3) * 3;
const wc = (la3, lo3) => `https://esa-worldcover.s3.eu-central-1.amazonaws.com/v200/2021/map/ESA_WorldCover_10m_2021_v200_${key(la3, lo3)}_Map.tif`;
const sleep = ms => new Promise(r => setTimeout(r, ms));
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
const none = new Set(fs.existsSync(noFile) ? JSON.parse(fs.readFileSync(noFile, 'utf8')) : []);
const images = new Map(); // 3-deg tile url -> image | null (no COG)
const failures = [];
for (let la = Math.floor(s); la < Math.ceil(n); la++) for (let lo = Math.floor(w); lo < Math.ceil(e); lo++) {
  const k = key(la, lo), file = path.join(outDir, `${k}.lcv`);
  if (fs.existsSync(file)) { console.log('skip', k); continue; }
  const la3 = fl3(la), lo3 = fl3(lo), url = wc(la3, lo3);
  try {
    if (!images.has(url)) {
      const status = await head(url);
      // Only 403/404 means "no COG published" (all-sea 3-deg tile). Anything else is a real failure.
      if (status === 403 || status === 404) images.set(url, null);
      else if (status < 200 || status >= 300) throw new Error('unexpected HTTP ' + status);
      else images.set(url, await (await fromUrl(url)).getImage());
    }
    const img = images.get(url);
    if (!img) { console.log('no landcover', k); none.add(k); continue; }
    const [ox, oy] = img.getOrigin(), [rx, ry] = img.getResolution(); // origin = NW corner; ry < 0
    const x0 = Math.round((lo - ox) / rx), x1 = Math.round((lo + 1 - ox) / rx);
    const y0 = Math.round((la + 1 - oy) / ry), y1 = Math.round((la - oy) / ry);
    // Post (r,c) samples lat = la+1-r/1200, lon = lo+c/1200: use a window of 1201 px-centres by reading the exact cell and nearest-resampling.
    const [ras] = await img.readRasters({ window: [x0, y0, x1, y1], width: SIZE, height: SIZE, resampleMethod: 'nearest' });
    const buf = Buffer.alloc(16 + SIZE * SIZE);
    buf.write('LCV1', 0, 'ascii'); buf.writeInt16LE(la, 4); buf.writeInt16LE(lo, 6); buf.writeUInt16LE(SIZE, 8);
    for (let i = 0; i < SIZE * SIZE; i++) buf[16 + i] = ras[i];
    const tmp = `${file}.tmp`;
    fs.writeFileSync(tmp, zlib.zstdCompressSync(buf, { params: { [zlib.constants.ZSTD_c_compressionLevel]: 19 } }));
    fs.renameSync(tmp, file);
    none.delete(k);
    console.log('wrote', k, fs.statSync(file).size);
  } catch (err) {
    console.error('FAILED', k, String((err && err.message) || err));
    failures.push(k);
  }
}
fs.writeFileSync(noFile, JSON.stringify([...none].sort()));
if (failures.length) { console.error('failed cells:', failures.join(', ')); process.exit(1); }
