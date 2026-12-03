import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { loadContributions } from '../github';

/* The share card. A plain route rather than opengraph-image.tsx because Next
   serves that file with a one-year immutable cache and a URL that only changes
   on deploy, so the card froze at the last build. layout.tsx links here with
   the current total in the query, so each new total is a new URL that social
   sites fetch fresh; the CDN keeps a copy for an hour. */
export const dynamic = 'force-dynamic';

const size = { width: 1200, height: 630 };

const PAPER = '#f2f1ea';
const INK = '#17181a';
const INK_2 = '#5c5e5a';
const INK_3 = '#8b8d86';
const DOT = '#252521';
// Same shades as the site's GitHub section (ink at rising opacity).
const LEVEL_OPACITY = [0.08, 0.25, 0.45, 0.68, 0.9];

/* One margin on every side. The calendar is sized to fill the width exactly
   (53 weeks x 16px squares + 52 x 4px gaps = 1056px); the name's cap line sits
   on the top margin and the calendar's last row on the bottom margin. */
const M = 72;
const CONTENT_W = 1200 - M * 2; // 1056
const CONTENT_H = 630 - M * 2; // 486
const GAP = 4; // between squares, both directions
const NAME = 104;
const CAP_INSET = Math.round(NAME * 0.16); // space above the caps inside the line box

/* Name, title, then the GitHub contributions calendar. */
export async function GET() {
  const dir = join(process.cwd(), 'src/app');
  const [regular, medium, data] = await Promise.all([
    readFile(join(dir, 'og-fonts/PlusJakartaSans-400.ttf')),
    readFile(join(dir, 'og-fonts/PlusJakartaSans-500.ttf')),
    loadContributions(),
  ]);

  // Lay the days out as week columns, Sunday on top, like GitHub.
  const weeks: (number | null)[][] = [];
  if (data) {
    const first = new Date(`${data.days[0].date}T00:00:00Z`).getUTCDay();
    const cells: (number | null)[] = [...Array(first).fill(null), ...data.days.map((d) => d.level)];
    for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));
  }
  const cell = weeks.length ? Math.floor((CONTENT_W - (weeks.length - 1) * GAP) / weeks.length) : 0;
  const gridW = weeks.length * cell + (weeks.length - 1) * GAP;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          padding: M,
          background: PAPER,
          color: INK,
          fontFamily: 'Plus Jakarta Sans',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            width: CONTENT_W,
            height: CONTENT_H,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', marginTop: -CAP_INSET }}>
            <div style={{ display: 'flex', fontSize: NAME, fontWeight: 500, lineHeight: 1, letterSpacing: '-0.04em' }}>
              Preston Schlagheck
            </div>
            <div style={{ display: 'flex', marginTop: 22, fontSize: 34, lineHeight: 1.3, color: INK_2 }}>
              Finance + Business Analytics at the University of South Carolina
            </div>
          </div>

          {data && (
            <div style={{ display: 'flex', flexDirection: 'column', width: gridW }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'baseline',
                  marginBottom: 18,
                  fontSize: 24,
                  lineHeight: 1.2,
                  color: INK_3,
                }}
              >
                <div style={{ display: 'flex' }}>{data.total} contributions in the last year</div>
                <div style={{ display: 'flex' }}>prestonsch.com</div>
              </div>
              <div style={{ display: 'flex', gap: GAP }}>
                {weeks.map((week, w) => (
                  <div key={w} style={{ display: 'flex', flexDirection: 'column', gap: GAP }}>
                    {Array.from({ length: 7 }, (_, d) => {
                      const level = week[d];
                      return (
                        <div
                          key={d}
                          style={{
                            width: cell,
                            height: cell,
                            borderRadius: 3,
                            background: DOT,
                            opacity: level == null ? 0 : LEVEL_OPACITY[level],
                          }}
                        />
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    ),
    {
      ...size,
      headers: { 'Cache-Control': 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400' },
      fonts: [
        { name: 'Plus Jakarta Sans', data: regular, weight: 400, style: 'normal' },
        { name: 'Plus Jakarta Sans', data: medium, weight: 500, style: 'normal' },
      ],
    },
  );
}
