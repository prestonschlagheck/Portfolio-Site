'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';

const UPPER = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWER = 'abcdefghijklmnopqrstuvwxyz';
const DIGIT = '0123456789';
const SYMB = '/\\<>[]{}=+*#-';

function randGlyphFor(ch: string): string {
  if (ch >= 'A' && ch <= 'Z') return UPPER[Math.floor(Math.random() * UPPER.length)];
  if (ch >= 'a' && ch <= 'z') return LOWER[Math.floor(Math.random() * LOWER.length)];
  if (ch >= '0' && ch <= '9') return DIGIT[Math.floor(Math.random() * DIGIT.length)];
  return SYMB[Math.floor(Math.random() * SYMB.length)];
}

type Props = {
  text: string;
  className?: string;
  style?: CSSProperties;
};

/**
 * Renders `text`. When the closest ancestor tile is hovered (desktop) or gains
 * the `.active` class (mobile scroll), the whole string scrambles, then locks
 * back into the real text left-to-right — like it's being decoded in order.
 *
 * The real text is rendered invisibly to reserve height/wrapping; the animating
 * text is absolutely overlaid so re-wrapping never shifts surrounding layout.
 */
export default function ScrambleText({ text, className, style }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    setDisplay(text);
    const el = ref.current;
    if (!el) return;
    const tile = el.closest('a');
    if (!tile) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const len = text.length;
    const HOLD = 8;    // frames where everything scrambles before locking begins
    const SWEEP = 95;  // frames over which characters lock in, left to right (shorter = faster overall)
    const END = HOLD + SWEEP;
    const glyphOf = new Array<string>(len).fill('');
    let raf = 0;
    let frame = 0;

    const tick = () => {
      let out = '';
      for (let i = 0; i < len; i++) {
        const ch = text[i];
        if (ch === ' ' || ch === '\n') { out += ch; continue; }
        const revealAt = HOLD + Math.floor((i / len) * SWEEP);
        if (frame >= revealAt) {
          out += ch;
        } else {
          // Re-roll a glyph only occasionally so it reads as a slow decode, not flicker.
          // Match case/kind of the target character (upper→upper, lower→lower, etc.).
          if (!glyphOf[i] || Math.random() < 0.1) {
            glyphOf[i] = randGlyphFor(ch);
          }
          out += glyphOf[i];
        }
      }
      setDisplay(out);
      frame++;
      if (frame <= END) raf = requestAnimationFrame(tick);
      else setDisplay(text);
    };

    const run = () => { cancelAnimationFrame(raf); frame = 0; glyphOf.fill(''); tick(); };
    const reset = () => { cancelAnimationFrame(raf); setDisplay(text); };

    tile.addEventListener('mouseenter', run);
    tile.addEventListener('mouseleave', reset);

    let wasActive = tile.classList.contains('active');
    const mo = new MutationObserver(() => {
      const isActive = tile.classList.contains('active');
      if (isActive && !wasActive) run();
      else if (!isActive && wasActive) reset();
      wasActive = isActive;
    });
    mo.observe(tile, { attributes: true, attributeFilter: ['class'] });

    return () => {
      cancelAnimationFrame(raf);
      tile.removeEventListener('mouseenter', run);
      tile.removeEventListener('mouseleave', reset);
      mo.disconnect();
    };
  }, [text]);

  return (
    <span ref={ref} className={className} style={{ position: 'relative', display: 'block', ...style }}>
      {/* invisible sizer: reserves the real text's height & wrapping */}
      <span aria-hidden style={{ visibility: 'hidden' }}>{text}</span>
      {/* animating overlay: absolute so its wrapping never moves anything */}
      <span aria-hidden style={{ position: 'absolute', left: 0, top: 0, right: 0 }}>{display}</span>
      {/* accessible real text for screen readers */}
      <span className="sr-only">{text}</span>
    </span>
  );
}
