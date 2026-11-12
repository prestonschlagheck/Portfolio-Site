// Builds public/portrait-tone.png: the headshot as a single-colour ink layer
// (alpha = how much ink), used for the resting portrait. Drawn straight from
// the photo so small sizes keep real shading; the dot data
// (portrait-dots.mjs) is only used for the hover scatter.
//
// usage: node scripts/portrait-tone.mjs scripts/source/headshot-cutout.png public/portrait-tone.png
// Crop and fade match portrait-dots.mjs so the two line up exactly.
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const sharp = require('sharp');

const [, , input, output, overrides] = process.argv;
// Optional JSON overrides for experiments, e.g. '{"detailSigma":3}'.
// Defaults reproduce the R9 look (lighter skin, textured hair) from the dot
// renditions: same tone curve and the same level -> ink mapping the round
// dots use, so the screen prints what those dots printed.
const OPT = {
  lo: 0.36, // darkness below this prints as paper (keeps skin light)
  hi: 0.88, // darkness above this prints as the darkest level
  gamma: 1.25,
  sharpen: 3, // at crop resolution, as the dot generator does
  detailSigma: 0, // optional wider feature sharpen
  detailAmount: 2.2,
  dotInk: true, // map tone through the round-dot level -> ink curve
  ...JSON.parse(overrides || '{}'),
};
const P = 400; // output size; the site resamples it to the screen
const CROP = { left: 110, top: 90, width: 680, height: 680 };
const { lo: LO, hi: HI, gamma: GAMMA } = OPT;
// Ink a round dot of a given level (3-28 of 0-31) puts on its cell, scaled
// so the darkest level prints at full strength (the curve's shape is what
// gives light skin and graded hair; its absolute values top out near 54%).
const rawDotInk = (t) => {
  const a = (3 + t * 25) / 31;
  const r = (0.65 + 1.65 * a) / 5;
  return Math.min(1, Math.PI * r * r) * (0.2 + 0.8 * a);
};
const dotInk = (t) => rawDotInk(t) / rawDotInk(1);
const INK = [37, 37, 33];

// Same randomized ellipse fade as the dots: the suit dissolves at the
// shoulders and bottom edge instead of ending on a line.
const FADE = { top: 0.7, rx: 0.44, ry: 0.62, cy: 0.42, d0: 0.98, d1: 1.45, dither: 1.4, floor: 0.25, bottom: 0.12 };
function fade(fx, fy) {
  if (fy <= FADE.top) return 1;
  const d = Math.hypot((fx - 0.5) / FADE.rx, (fy - FADE.cy) / FADE.ry);
  let f = 1 - Math.min(1, Math.max(0, (d - FADE.d0) / (FADE.d1 - FADE.d0)));
  f = 1 - Math.min(1, (fy - FADE.top) / 0.08) * (1 - f);
  return f * Math.min(1, Math.max(0, (1 - fy) / FADE.bottom));
}
const rand = (x, y) => Math.abs(Math.sin(x * 12.9898 + y * 78.233) * 43758.5453) % 1;

const base = sharp(input).extract(CROP);
const alpha = await base.clone().extractChannel(3).resize(P, P, { kernel: 'lanczos3' }).raw().toBuffer();
const lum = await base
  .clone()
  .flatten({ background: '#ffffff' })
  .grayscale()
  .sharpen({ sigma: OPT.sharpen })
  // Optional wider sharpen that boosts features (eyes, smile, hairline).
  .sharpen(OPT.detailSigma ? { sigma: OPT.detailSigma, m1: 0, m2: OPT.detailAmount } : { sigma: 0.3 })
  .resize(P, P, { kernel: 'lanczos3' })
  .raw()
  .toBuffer();

const out = Buffer.alloc(P * P * 4);
for (let y = 0; y < P; y++) {
  for (let x = 0; x < P; x++) {
    const i = y * P + x;
    let t = 0;
    if (alpha[i] > 110) {
      const d = 1 - lum[i] / 255;
      t = Math.min(1, Math.max(0, (d - LO) / (HI - LO))) ** GAMMA;
      if (OPT.dotInk) t = dotInk(t);
      const f = fade(x / P, y / P);
      if (rand(x, y) > f ** FADE.dither) t = 0;
      else t *= FADE.floor + (1 - FADE.floor) * f;
    }
    out[i * 4] = INK[0];
    out[i * 4 + 1] = INK[1];
    out[i * 4 + 2] = INK[2];
    out[i * 4 + 3] = Math.round(t * 255);
  }
}
await sharp(out, { raw: { width: P, height: P, channels: 4 } }).png({ compressionLevel: 9 }).toFile(output);
console.log('wrote', output);
