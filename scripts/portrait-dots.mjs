// Builds src/app/portrait-dots.json from a background-removed headshot.
// usage: node scripts/portrait-dots.mjs scripts/source/headshot-cutout.png <out-prefix> '<json params>'
// Current portrait was made with:
//   '{"left":110,"top":90,"size":680,"lo":0.36,"hi":0.88,"gamma":1.25,"sharpen":3,
//     "minLevel":3,"maxLevel":28,"fadeTop":0.7,"rx":0.44,"ry":0.62,"d0":0.98,"d1":1.45,
//     "dither":1.4,"toneFloor":0.25,"bottomFade":0.12}'
// Writes <out-prefix>.json (copy to src/app/portrait-dots.json) and a preview PNG.
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const sharp = require('sharp');
import fs from 'fs';

const [, , input, out, pjson] = process.argv;
const P = Object.assign(
  { left: 140, top: 90, size: 620, grid: 100, clahe: 0, sharpen: 1.2, lo: 0.2, hi: 0.75, gamma: 1, fadeTop: 0.6, cx: 0.5, cy: 0.42, rx: 0.42, ry: 0.55, d0: 0.9, d1: 1.28, dither: 1.3, toneFloor: 0.35, bottomFade: 0.2, minLevel: 2, maxLevel: 28 },
  JSON.parse(pjson || '{}'),
);
const G = P.grid;

const base = sharp(input).extract({ left: P.left, top: P.top, width: P.size, height: P.size });
const alpha = await base.clone().extractChannel(3).resize(G, G, { kernel: 'cubic' }).raw().toBuffer();
let g = base.clone().flatten({ background: '#ffffff' }).grayscale();
if (P.sharpen) g = g.sharpen({ sigma: P.sharpen });
if (P.clahe) g = g.clahe({ width: P.clahe, height: P.clahe, maxSlope: 3 });
const lum = await g.resize(G, G, { kernel: 'lanczos3' }).raw().toBuffer();

const dots = [];
for (let y = 0; y < G; y++) {
  for (let x = 0; x < G; x++) {
    const a = alpha[y * G + x] / 255;
    if (a < 0.5) continue;
    const d = 1 - lum[y * G + x] / 255;
    let t = Math.min(1, Math.max(0, (d - P.lo) / (P.hi - P.lo))) ** P.gamma;
    const fy = y / G;
    if (P.neckY && fy > P.neckY && Math.abs(x / G - 0.5) > P.neckW) continue;
    // Soft, randomized fade below the face: distance from an ellipse around
    // the head decides how likely a dot survives and how light it gets, so
    // the shoulders and bottom edge dissolve into scattered dots instead of
    // ending on a line. Only the lower part fades; the hair is untouched.
    if (fy > P.fadeTop) {
      const ex = (x / G - 0.5) / P.rx;
      const ey = (fy - P.cy) / P.ry;
      const dist = Math.sqrt(ex * ex + ey * ey);
      let f = 1 - Math.min(1, Math.max(0, (dist - P.d0) / (P.d1 - P.d0)));
      // ease in over the first rows below fadeTop so there's no seam
      const blend = Math.min(1, (fy - P.fadeTop) / 0.08);
      f = 1 - blend * (1 - f);
      // and always thin out to nothing at the frame's bottom edge
      f *= Math.min(1, Math.max(0, (1 - fy) / P.bottomFade));
      const r = Math.abs(Math.sin(x * 12.9898 + y * 78.233) * 43758.5453) % 1;
      if (r > f ** P.dither) continue;
      t *= P.toneFloor + (1 - P.toneFloor) * f;
    }
    const level = Math.round(P.minLevel + t * (P.maxLevel - P.minLevel));
    dots.push([x, y, level]);
  }
}
fs.writeFileSync(out + '.json', JSON.stringify(dots));

// Preview drawn exactly like the site will: 5px cells, round dots.
const S = 500;
let svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${S}" height="${S}" viewBox="0 0 ${S} ${S}"><rect width="100%" height="100%" fill="#f2f1ea"/>`;
for (const [x, y, l] of dots) {
  const a = l / 31;
  svg += `<circle cx="${(x + 0.5) * (500 / G)}" cy="${(y + 0.5) * (500 / G)}" r="${((0.65 + 1.65 * a) * (100 / G)).toFixed(2)}" fill="#252521" fill-opacity="${(0.2 + 0.8 * a).toFixed(2)}"/>`;
}
svg += '</svg>';
await sharp(Buffer.from(svg), { density: 144 }).png().toFile(out + '.png');
const hist = Array(32).fill(0);
dots.forEach(([, , l]) => hist[l]++);
console.log(dots.length, hist.join(','));
