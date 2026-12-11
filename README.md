# prestonsch.com

My personal site: a one-page résumé with work, education and projects, at [prestonsch.com](https://www.prestonsch.com).

Each row in the timeline opens on hover to show a short description. Touch screens have no hover, so a tap opens the row and an arrow inside it follows the link. The Open Graph image is drawn in `src/app/og/route.tsx` with the same type as the page, and refreshes hourly with the GitHub total.

Stack: Next.js 15 (App Router), React 19, Tailwind CSS 4, TypeScript. Deployed on Vercel.

## Run it

```bash
npm install
npm run dev
```

The site runs at http://localhost:3000. Set `NEXT_PUBLIC_SITE_URL` to change the canonical URL used in metadata; it defaults to https://www.prestonsch.com.

## Editing

All the content lives in `src/app/home.tsx`: links at the top, then the `work`, `education` and `additional` rows. The résumé PDF is `public/Preston-Schlagheck-Resume.pdf`.
