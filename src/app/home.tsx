'use client';

import Image from 'next/image';
import { useState } from 'react';

const LINKS = {
  usc: 'https://sc.edu/',
  manoApp: 'https://apps.apple.com/us/app/mano-wellness/id6783495822',
  manoAndroid: 'https://play.google.com/store/apps/details?id=com.manowellness.mano',
  anduril: 'https://www.anduril.com/',
  manoWeb: 'https://manowellness.app/',
  garnet: 'https://www.garnetfund.org/',
  djh: 'https://www.directjh.com/',
  diffuse: 'https://www.diffuse.press/',
  cognodes: 'https://cognodes.com',
  ushc: 'https://www.ushealthconnect.com/',
  sigep: 'https://southcarolina.sigep.org/',
  akpsi: 'https://www.linkedin.com/company/alpha-kappa-psi-beta-upsilon1801',
  moore: 'https://www.sc.edu/study/colleges_schools/moore/',
  linkedin: 'https://www.linkedin.com/in/preston-schlagheck/',
  x: 'https://x.com/prestonschlag',
  github: 'https://github.com/prestonschlagheck',
  email: 'mailto:prestonschlagheck@gmail.com',
};

const RESUME = '/Preston-Schlagheck-Resume.pdf';

interface Row {
  year: string;
  label: string;
  meta: string;
  desc: React.ReactNode;
  href?: string;
  isNew?: boolean;
}

const work: Row[] = [
  {
    year: '2026',
    label: 'Incoming at Anduril Industries',
    meta: 'Starts May',
    href: LINKS.anduril,
    desc: 'Finance Data Analyst Intern',
    isNew: true,
  },
  {
    year: '2026',
    label: 'Head of Product at Mano Wellness',
    meta: 'Sep – Present',
    href: LINKS.manoApp,
    desc: 'Product lead on Manny, a private AI health coach built on your wearables, sleep, and nutrition.',
  },
  {
    year: '2026',
    label: 'AI Strategy Intern at Direct Journeyline Holdings',
    meta: 'May – Sep',
    href: LINKS.djh,
    desc: 'Automating month-end close, reporting, and forecasting across a portfolio of logistics companies.',
  },
  {
    year: '2025',
    label: 'Co-Founder & Lead Engineer at Diffuse',
    meta: 'Dec – Aug 2026',
    href: LINKS.diffuse,
    desc: 'Built an AI newsroom that one editor runs, reaching close to 40,000 monthly pageviews across 3 sites. Profitable in four months.',
  },
  {
    year: '2025',
    label: 'Co-Founder & AI Strategy Consultant at CogNodes',
    meta: 'Oct – Aug 2026',
    href: LINKS.cognodes,
    desc: 'AI strategy and production builds for 4 paying clients.',
  },
  {
    year: '2025',
    label: 'Generative & Agentic AI Integrations Intern at US HealthConnect',
    meta: 'Sep – Mar 2026',
    href: LINKS.ushc,
    desc: 'Built automation workflows and AI agents for finance, compliance, and operations.',
  },
  {
    year: '2025',
    label: 'Web Developer at Direct Journeyline Holdings',
    meta: 'Jul – May 2026',
    href: LINKS.djh,
    desc: 'Rebuilt the company’s portfolio sites.',
  },
];

const education: Row[] = [
  {
    year: 'USC',
    label: 'B.S. in Business Administration at the University of South Carolina',
    meta: 'Exp May 2028',
    href: LINKS.moore,
    desc: 'Finance + Business Analytics, Darla Moore School, 3.72 GPA.',
  },
  {
    year: '',
    label: 'Chief Technology Officer at Garnet Fund',
    meta: 'Jul – Dec 2026',
    href: LINKS.garnet,
    desc: 'Built the risk platform for USC’s first student-run fund.',
  },
  {
    year: '',
    label: 'President at Sigma Phi Epsilon, SC Alpha',
    meta: 'Nov 2025 – Nov 2026',
    href: LINKS.sigep,
    desc: 'Led 230+ members, first on campus in size and GPA.',
  },
  {
    year: '',
    label: 'Alpha Fund Manager at Alpha Kappa Psi',
    meta: 'Jun – Nov 2025',
    href: LINKS.akpsi,
    desc: 'Ran a $23,000 portfolio with 12 analysts, up 12% in six months.',
  },
];

const additional: Row[] = [
  {
    year: '2026',
    label: 'Stealth',
    meta: 'Aug',
    desc: 'Shhhhhhh.',
  },
];

/* "Role at Company": the company never breaks across lines. */
function splitAt(label: string) {
  const i = label.lastIndexOf(' at ');
  if (i < 0) return label;
  return (
    <>
      {label.slice(0, i + 4)}
      <span className="nowrap">{label.slice(i + 4)}</span>
    </>
  );
}

/* Over-drawn marker loop, the way you'd circle something by hand. */
function NewMark() {
  return (
    <em className="new">
      <svg viewBox="0 0 68 28" preserveAspectRatio="none" aria-hidden="true">
        <path
          d="M52 6.4C44.6 1.6 27.8-0.7 15.2 3.4 4.2 7 0.2 14.8 6.6 20.6c6.6 6 24.1 8.2 36.6 4.9 10.4-2.7 19.6-8.2 18.6-14.2C61 6.6 54.6 3.6 45.4 3"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      New
    </em>
  );
}

/* Touch has no hover, so a tap can't both open a row and follow its link. The
   tap toggles the row; this arrow, revealed once it's open, is the link. */
function GoMark() {
  return (
    <span className="row-go" aria-hidden="true">
      <svg viewBox="0 0 16 16">
        <path
          d="M4.75 11.25 11.25 4.75M5.5 4.75h5.75v5.75"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

function Timeline({
  title,
  rows,
  openId,
  setOpenId,
}: {
  title: string;
  rows: Row[];
  openId: string | null;
  setOpenId: (id: string | null) => void;
}) {
  return (
    <section className="section">
      <p className="section-title">{title}</p>
      <div className="rows">
        {rows.map((row, i) => {
          const id = `${title}-${i}`;
          const isOpen = openId === id;

          /* Without hover there is nowhere to show the description, so taps
             open and close the row and never navigate. GoMark carries the link. */
          const touch = () => !window.matchMedia('(hover: hover)').matches;

          const onClick = (e: React.MouseEvent) => {
            if (!touch()) return;
            /* The arrow is the only way out of the row, so its taps fall
               through to the anchor wrapping it. */
            if ((e.target as Element).closest('.row-go')) return;
            e.preventDefault();
            setOpenId(isOpen ? null : id);
          };

          /* Rows with nowhere to link just toggle, and only where hover can't.
             Their descriptions carry their own links, which still navigate. */
          const onToggle = (e: React.MouseEvent) => {
            if (!touch() || (e.target as Element).closest('a')) return;
            setOpenId(isOpen ? null : id);
          };

          const body = (
            <>
              <span className="row-head">
                <span className="row-label">
                  {splitAt(row.label)}
                  {row.isNew && <NewMark />}
                </span>
                <span className="row-meta">{row.meta}</span>
              </span>
              <span className="row-desc">
                <span>{row.desc}</span>
              </span>
            </>
          );

          return (
            <div key={id} className={isOpen ? 'row open' : 'row'}>
              {/* Outside the link, so hovering the gutter never wakes the row. */}
              <span className="row-year">{rows[i - 1]?.year === row.year ? '' : row.year}</span>
              {row.href ? (
                <a
                  className="row-link"
                  href={row.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onClick}
                >
                  {body}
                  <GoMark />
                </a>
              ) : (
                <span
                  className="row-link"
                  onClick={onToggle}
                >
                  {body}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default function Home({ contributions }: { contributions?: React.ReactNode }) {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <main className="page">
      <section className="intro">
        <div className="avatar">
          <Image src="/headshot2.jpeg" alt="Preston Schlagheck" width={176} height={176} priority quality={95} />
        </div>
        <header className="masthead">
          <h1 className="name">Preston Schlagheck</h1>
          <p className="subtitle">
            Finance + Business Analytics at <a className="nowrap" href={LINKS.usc}>University of South Carolina</a>
          </p>
        </header>
      </section>

      <div className="prose">
        <p>
          I study finance and business analytics at USC, and most of what I do sits between money and
          software. I&rsquo;m Head of Product at <a href={LINKS.manoApp}>Mano Wellness</a>, where I built{' '}
          <a href={LINKS.manoApp}>Manny</a>, a private health coach that reads your wearables, sleep, and
          nutrition. It&rsquo;s on <a href={LINKS.manoApp}>iPhone</a>,{' '}
          <a href={LINKS.manoAndroid}>Android</a>, and <a href={LINKS.manoWeb}>web</a>.
        </p>

        <p>
          Before that, I did AI strategy at <a className="nowrap" href={LINKS.djh}>Direct Journeyline Holdings</a>,
          co-founded <a href={LINKS.diffuse}>Diffuse</a>, co-founded <a href={LINKS.cognodes}>CogNodes</a>, and
          was CTO of <a href={LINKS.garnet}>Garnet Fund</a>.
        </p>

        <p>
          This summer, I&rsquo;ll be joining <a href={LINKS.anduril}>Anduril</a> as a finance data analyst
          intern.
        </p>
      </div>

      <Timeline title="Work" rows={work} openId={openId} setOpenId={setOpenId} />
      <Timeline title="Education" rows={education} openId={openId} setOpenId={setOpenId} />
      <Timeline title="Projects" rows={additional} openId={openId} setOpenId={setOpenId} />

      {contributions}

      <footer className="footer">
        <a href={LINKS.email}>Email</a>
        <a href={LINKS.github} target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href={LINKS.x} target="_blank" rel="noopener noreferrer">X</a>
        <a href={RESUME} target="_blank" rel="noopener noreferrer">Résumé</a>
      </footer>
    </main>
  );
}
