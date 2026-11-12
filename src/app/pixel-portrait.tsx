'use client';

import { useEffect, useRef } from 'react';
import DOTS from './portrait-dots.json';

/* Halftone portrait.

   At rest it's printed from public/portrait-tone.png (scripts/portrait-tone.mjs:
   the photo with the R9 tone curve and R19 fade) through a fine screen, one cell
   every CSS pixel, aligned to whole device pixels so nothing clumps. Each cell's
   ink sits in its centre pixel first and spills into the rest only for darker
   tones, capped so no cell fills completely.

   Hovering (or touching: a tap scatters and returns, a hold keeps it
   scattered and follows the finger) crossfades into a 100x100 grid of round dots
   (scripts/portrait-dots.mjs) that fly outward from the cursor along a slight
   arc, shrinking and fading until the portrait is gone. Leaving reverses it.
   The canvas is padded on every side so scattered dots have room to travel. */

const PORTRAIT = 500; // portrait area in canvas units
const PAD = 150;
const SIZE = PORTRAIT + PAD * 2; // 800
const INK = '#252521';
const DURATION = 850; // ms for a full scatter or return
const SWAP = 0.18; // share of the scatter over which the still image hands off to the dots
const DOT_SPACING = 1; // CSS px per screen cell at rest
const STRENGTH = 0.94; // overall ink: under 1 softens the whole portrait
const MAX_FILL = 0.88; // no cell fills completely, so even the hair stays dotted

type Dot = { x: number; y: number; distance: number; curve: number };
type Level = { radius: number; alpha: number; dots: Dot[] };

const LEVELS: Level[] = Array.from({ length: 32 }, (_, l) => {
  const a = l / 31;
  const cell = PORTRAIT / 100;
  return {
    radius: 0.65 + 1.65 * a,
    alpha: 0.2 + 0.8 * a,
    dots: (DOTS as [number, number, number][])
      .filter(([, , level]) => level === l)
      .map(([x, y]) => ({
        x: (x + 0.5) * cell,
        y: (y + 0.5) * cell,
        // Deterministic per-dot variety: how far it flies and how much it curves.
        distance: 90 + ((17 * x + 31 * y) % 60),
        curve: ((7 * x + 13 * y) % 32) - 16,
      })),
  };
}).filter((lv) => lv.dots.length);

/* Prints the tone map through the screen: one `pitch` x `pitch` cell per CSS
   pixel. Returns a canvas the size of the whole (padded) drawing surface. */
function printStill(img: HTMLImageElement, size: number, origin: number, span: number, pitch: number) {
  // Read the photo layer at its own resolution and average the exact source
  // area under each cell; the browser's own image scaling is too soft for this.
  const W = img.naturalWidth;
  const tone = document.createElement('canvas');
  tone.width = tone.height = W;
  const tctx = tone.getContext('2d', { willReadFrequently: true })!;
  tctx.drawImage(img, 0, 0);
  const src = tctx.getImageData(0, 0, W, W).data;

  const out = document.createElement('canvas');
  out.width = out.height = size;
  const octx = out.getContext('2d')!;
  const printed = octx.createImageData(span, span);
  const dst = printed.data;

  const n = Math.floor(span / pitch);
  const start = Math.floor((span - n * pitch) / 2);
  const k = W / span; // source px per device px
  const area = pitch * pitch;
  const centre = Math.floor(pitch / 2);
  const put = (x: number, y: number, a: number) => {
    if (a <= 0) return;
    const i = (y * span + x) * 4;
    dst[i] = 37;
    dst[i + 1] = 37;
    dst[i + 2] = 33;
    dst[i + 3] = Math.round(Math.min(1, a) * 255);
  };

  for (let j = 0; j < n; j++) {
    const py = start + j * pitch;
    const y0 = Math.floor(py * k);
    const y1 = Math.min(W, Math.max(y0 + 1, Math.floor((py + pitch) * k)));
    for (let i = 0; i < n; i++) {
      const px = start + i * pitch;
      const x0 = Math.floor(px * k);
      const x1 = Math.min(W, Math.max(x0 + 1, Math.floor((px + pitch) * k)));
      let sum = 0;
      for (let y = y0; y < y1; y++) {
        for (let x = x0; x < x1; x++) sum += src[(y * W + x) * 4 + 3];
      }
      // Ink for the whole cell, in pixels' worth, softened and capped.
      const ink = Math.min((sum / 255 / ((y1 - y0) * (x1 - x0))) * area * STRENGTH, area * MAX_FILL);
      if (ink <= 0) continue;
      const core = Math.min(1, ink);
      const rest = Math.max(0, (ink - 1) / (area - 1));
      for (let y = 0; y < pitch; y++) {
        for (let x = 0; x < pitch; x++) put(px + x, py + y, x === centre && y === centre ? core : rest);
      }
    }
  }
  octx.putImageData(printed, origin, origin);
  return out;
}

export default function PixelPortrait({ alt }: { alt: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const origin = { x: PORTRAIT / 2, y: PORTRAIT / 2 }; // eased cursor
    const pointer = { x: PORTRAIT / 2, y: PORTRAIT / 2 }; // raw cursor
    let progress = 0; // 0 = assembled, 1 = fully scattered
    let goal = 0;
    let raf = 0;
    let last = 0;
    let still: HTMLCanvasElement | null = null;
    // Touch: a tap scatters and comes straight back ("bounce"); a hold keeps
    // it scattered until the finger lifts. Scrolls are left to the browser,
    // which cancels the pointer when it starts panning.
    let touchId: number | null = null;
    let touchStart = 0;
    let bounce = false;
    const TAP_MS = 300;
    let toneFailed = false;
    const tone = new Image();

    const draw = () => {
      ctx.clearRect(0, 0, SIZE, SIZE);
      // Nothing until the photo layer arrives (dots only if it fails to load).
      if (!still && !toneFailed && progress === 0) return;

      // The still image fades out over the first part of the scatter while
      // the dots fade in, so the hand-off isn't a jump.
      const stillAlpha = still ? Math.max(0, 1 - progress / SWAP) : 0;
      if (still && stillAlpha > 0) {
        ctx.save();
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.globalAlpha = stillAlpha;
        ctx.drawImage(still, 0, 0);
        ctx.restore();
      }
      if (still && progress === 0) return;

      const fade = Math.pow(1 - progress, 1.4) * (still ? Math.min(1, progress / SWAP) : 1);
      if (fade === 0) return;
      const e = progress * progress * (3 - 2 * progress);
      const arc = Math.sin(e * Math.PI);
      ctx.fillStyle = INK;
      for (const lv of LEVELS) {
        const r = lv.radius * (1 - 0.25 * e);
        ctx.beginPath();
        for (const d of lv.dots) {
          let x = PAD + d.x;
          let y = PAD + d.y;
          if (e > 0) {
            const dx = d.x - origin.x;
            const dy = d.y - origin.y;
            const len = Math.hypot(dx, dy) || 1;
            const ux = dx / len;
            const uy = dy / len;
            const side = arc * d.curve;
            x += ux * d.distance * e - uy * side;
            y += uy * d.distance * e + ux * side;
          }
          ctx.moveTo(x + r, y);
          ctx.arc(x, y, r, 0, Math.PI * 2);
        }
        ctx.globalAlpha = lv.alpha * fade;
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const tick = (t: number) => {
      const dt = last ? Math.min(t - last, 40) : 16;
      last = t;
      const follow = Math.min(1, dt / 100);
      origin.x += (pointer.x - origin.x) * follow;
      origin.y += (pointer.y - origin.y) * follow;
      const step = dt / DURATION;
      progress = goal > progress ? Math.min(goal, progress + step) : Math.max(goal, progress - step);
      if (bounce && progress >= 1) {
        bounce = false;
        goal = 0;
      }
      draw();
      raf = progress !== goal ? requestAnimationFrame(tick) : 0;
    };

    const setGoal = (g: number) => {
      goal = g;
      if (reduced.matches) {
        cancelAnimationFrame(raf);
        raf = 0;
        progress = goal;
        draw();
      } else if (!raf && progress !== goal) {
        last = 0;
        raf = requestAnimationFrame(tick);
      }
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 3);
      const px = Math.max(1, Math.round(canvas.getBoundingClientRect().width * dpr));
      if (canvas.width !== px || canvas.height !== px) {
        canvas.width = canvas.height = px;
        ctx.setTransform(px / SIZE, 0, 0, px / SIZE, 0, 0);
      }
      if (tone.complete && tone.naturalWidth) {
        const unit = px / SIZE;
        // Whole device pixels per cell (2 on 2x screens, 3 on 3x) so every
        // cell lands the same way on the pixel grid.
        const pitch = Math.max(2, Math.floor(DOT_SPACING * dpr));
        still = printStill(tone, px, Math.round(PAD * unit), Math.round(PORTRAIT * unit), pitch);
      }
      draw();
    };

    // Cursor position in portrait units, clamped to the portrait area.
    const toPortrait = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      const s = SIZE / r.width;
      return {
        x: Math.max(0, Math.min(PORTRAIT, (e.clientX - r.left) * s - PAD)),
        y: Math.max(0, Math.min(PORTRAIT, (e.clientY - r.top) * s - PAD)),
      };
    };

    const kick = () => {
      if (!raf && progress !== goal) {
        last = 0;
        raf = requestAnimationFrame(tick);
      }
    };

    const onMove = (e: PointerEvent) => {
      const p = toPortrait(e);
      if (e.pointerType !== 'mouse') {
        // Finger dragging while held: the scatter follows it.
        if (e.pointerId !== touchId) return;
        pointer.x = p.x;
        pointer.y = p.y;
        kick();
        return;
      }
      pointer.x = p.x;
      pointer.y = p.y;
      if (goal === 0) {
        if (progress === 0) Object.assign(origin, p);
        setGoal(1);
      } else if (progress < 1 && !raf) {
        last = 0;
        raf = requestAnimationFrame(tick);
      }
    };
    const onLeave = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') setGoal(0);
    };

    const onDown = (e: PointerEvent) => {
      if (e.pointerType === 'mouse' || touchId !== null) return;
      touchId = e.pointerId;
      touchStart = performance.now();
      bounce = false;
      const p = toPortrait(e);
      pointer.x = p.x;
      pointer.y = p.y;
      if (progress === 0) Object.assign(origin, p);
      setGoal(1);
    };
    const onUp = (e: PointerEvent) => {
      if (e.pointerId !== touchId) return;
      touchId = null;
      if (performance.now() - touchStart < TAP_MS && progress < 1) {
        // A tap: finish scattering, then come back together.
        bounce = true;
        kick();
      } else {
        setGoal(0);
      }
    };
    // The browser took the gesture (a scroll): just reassemble.
    const onCancel = (e: PointerEvent) => {
      if (e.pointerId !== touchId) return;
      touchId = null;
      bounce = false;
      setGoal(0);
    };
    // No long-press callout or selection menu over the portrait.
    const onContext = (e: Event) => e.preventDefault();

    tone.onload = resize;
    tone.onerror = () => {
      toneFailed = true;
      draw();
    };
    tone.src = '/portrait-tone.png';

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();
    // The square the portrait occupies listens, not the padded canvas, so the
    // overflow never blocks the text around it.
    const zone = canvas.parentElement!;
    zone.addEventListener('pointermove', onMove);
    zone.addEventListener('pointerleave', onLeave);
    zone.addEventListener('pointerdown', onDown);
    zone.addEventListener('pointerup', onUp);
    zone.addEventListener('pointercancel', onCancel);
    zone.addEventListener('contextmenu', onContext);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf);
      tone.onload = null;
      tone.onerror = null;
      zone.removeEventListener('pointermove', onMove);
      zone.removeEventListener('pointerleave', onLeave);
      zone.removeEventListener('pointerdown', onDown);
      zone.removeEventListener('pointerup', onUp);
      zone.removeEventListener('pointercancel', onCancel);
      zone.removeEventListener('contextmenu', onContext);
    };
  }, []);

  return (
    <div className="portrait-wrap">
      <canvas ref={canvasRef} className="portrait" role="img" aria-label={alt} />
    </div>
  );
}
