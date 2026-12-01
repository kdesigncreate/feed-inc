import sharp from 'sharp';
import { readFileSync, readdirSync, mkdirSync, existsSync } from 'fs';
import path from 'path';
// コード中で参照されている画像だけを各幅の WebP に変換して out/img-opt に置く
const files = readdirSync('src', { recursive: true }).filter((f) => /\.(tsx?|json)$/.test(f));
const refs = new Set();
for (const f of files) for (const m of readFileSync(path.join('src', f), 'utf8').matchAll(/\/image\/[\w\/.-]+\.(?:png|jpe?g|webp)/g)) refs.add(m[0]);
for (const i of [1, 2, 3, 4]) refs.add(`/image/top/top_WF_0${i}_image.png`);
let n = 0;
for (const r of refs) {
  if (!existsSync('public' + r)) { console.warn('missing', r); continue; }
  const base = 'out/img-opt/' + r.replace(/^\/image\//, '').replace(/\.([^.]+)$/, '_$1');
  mkdirSync(path.dirname(base), { recursive: true });
  for (const w of [640, 1080, 1920]) { await sharp('public' + r).rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: 75 }).toFile(`${base}-${w}.webp`); n++; }
}
console.log('optimized', refs.size, 'images ->', n, 'files');
