import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

export const alt = 'Preston Schlagheck';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const PAPER = '#f2f1ea';
const INK = '#17181a';
const INK_3 = '#8b8d86';
const LINE = 'rgba(23, 24, 26, 0.14)';

/* Rendered at build time, so the card always matches the page copy. */
export default async function Image() {
  const dir = join(process.cwd(), 'src/app');
  const [regular, medium, headshot] = await Promise.all([
    readFile(join(dir, 'og-fonts/HelveticaNowDisplay-Regular.ttf')),
    readFile(join(dir, 'og-fonts/HelveticaNowDisplay-Medium.ttf')),
    readFile(join(process.cwd(), 'public/headshot2.jpeg')),
  ]);

  const avatar = `data:image/jpeg;base64,${headshot.toString('base64')}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: PAPER,
          color: INK,
          padding: '76px 80px',
          fontFamily: 'Helvetica Now Display',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              justifyContent: 'space-between',
              marginBottom: 54,
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ fontSize: 46, fontWeight: 500, letterSpacing: '-0.01em' }}>
                Preston Schlagheck
              </div>
              <div style={{ fontSize: 28, color: INK_3, marginTop: 8 }}>Updated Aug 27, 2026</div>
            </div>
            <img src={avatar} alt="" width={96} height={96} style={{ borderRadius: 96 }} />
          </div>

          <div style={{ display: 'flex', fontSize: 31, lineHeight: 1.45, marginBottom: 26 }}>
            Born in Hartford, CT, now based in Columbia, SC, where I study Finance &amp; Business
            Analytics at the University of South Carolina.
          </div>

          <div style={{ display: 'flex', fontSize: 31, lineHeight: 1.45 }}>
            I&rsquo;m Head of Product at Mano Wellness, where we built Manny, a private health coach
            that adapts to you.
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', height: 1, background: LINE, marginBottom: 22 }} />
          <div style={{ display: 'flex', fontSize: 25, color: INK_3 }}>prestonschlagheck.com</div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: 'Helvetica Now Display', data: regular, weight: 400, style: 'normal' },
        { name: 'Helvetica Now Display', data: medium, weight: 500, style: 'normal' },
      ],
    },
  );
}
