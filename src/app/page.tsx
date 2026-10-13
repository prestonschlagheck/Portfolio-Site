'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

const LINKS = {
  mano: 'https://manowellness.co/',
  manoApp: 'https://apps.apple.com/us/app/mano-wellness/id6783495822',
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
  email: 'mailto:prestonschlagheck@gmail.com',
};

const RESUMES = [
  { label: 'Finance & Consulting', href: '/Preston-Schlagheck-Resume-Finance-Consulting.pdf' },
  { label: 'Supply Chain & Operations', href: '/Preston-Schlagheck-Resume-Supply-Chain-Operations.pdf' },
  { label: 'Tech & Data', href: '/Preston-Schlagheck-Resume-Tech-Data.pdf' },
];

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
    label: 'Head of Product at Mano Wellness',
    meta: 'Sep',
    href: LINKS.mano,
    desc: 'Building Manny, a private health coach that reads your wearables, sleep, and nutrition. Hundreds of users and 4+ corporate clients since launch.',
  },
  {
    year: '2026',
    label: 'AI Strategy & Automations at Direct Journeyline Holdings',
    meta: 'May',
    href: LINKS.djh,
    desc: 'Building forecasting models and automations across a logistics portfolio that save the team 10+ hours a week.',
  },
  {
    year: '2025',
    label: 'Co-Founder & Lead Engineer at Diffuse',
    meta: 'Dec',
    href: LINKS.diffuse,
    desc: 'Built an AI journalism product that reached 25,000+ monthly readers and turned a profit in four months.',
  },
  {
    year: '2025',
    label: 'Co-Founder & AI Strategy Consultant at CogNodes',
    meta: 'Oct',
    // No href on the row itself: the description carries its own links, and an
    // anchor can't nest inside another anchor.
    desc: (
      <>
        AI strategy and production builds for 8 paying clients, including <a href={LINKS.mano}>Mano</a> and{' '}
        <span className="faux-link">Lookr</span>.
      </>
    ),
  },
  {
    year: '2025',
    label: 'Generative & Agentic AI Integrations Intern at US HealthConnect',
    meta: 'Sep',
    href: LINKS.ushc,
    desc: 'Built 6 automation workflows and 2 AI agents for finance, compliance, and operations teams, cutting turnaround time 35%.',
  },
  {
    year: '2025',
    label: 'Web Developer at Direct Journeyline Holdings',
    meta: 'Jul',
    href: LINKS.djh,
    desc: 'Rebuilt the portfolio sites and cut average click paths in half.',
  },
];

const education: Row[] = [
  {
    year: 'USC',
    label: 'B.S. in Business Administration at the University of South Carolina',
    meta: 'Exp May 2028',
    href: LINKS.moore,
    desc: 'Finance & Business Analytics at the Darla Moore School, 3.72 GPA.',
  },
  {
    year: '',
    label: 'Chief Technology Officer at Garnet Fund',
    meta: 'Jul 2026',
    href: LINKS.garnet,
    desc: 'Built the portfolio platform for USC’s first student-run investment fund, with live Schwab data and risk monitoring for 35+ members and $100K+ in assets.',
  },
  {
    year: '',
    label: 'President at Sigma Phi Epsilon, SC Alpha',
    meta: 'Nov 2025',
    href: LINKS.sigep,
    desc: 'Budget, recruitment, and compliance for 230+ members, leading the campus in GPA and size.',
  },
  {
    year: '',
    label: 'Alpha Fund Manager at Alpha Kappa Psi',
    meta: 'Jun 2025',
    href: LINKS.akpsi,
    desc: 'Ran a $23,000 portfolio with 12 analysts, up 12% over six months.',
  },
];

const additional: Row[] = [
  {
    year: '2026',
    label: 'Stealth',
    meta: 'Aug',
    desc: 'Internal products I’m building that aren’t public yet.',
  },
];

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

/* One résumé per track. Hover (or keyboard focus) lifts the three links above
   the label; touch has no hover, so a tap toggles them instead. */
function ResumeMenu() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('pointerdown', close);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', close);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className={open ? 'resume open' : 'resume'}>
      <button
        type="button"
        className="resume-trigger"
        aria-expanded={open}
        aria-controls="resume-menu"
        onClick={() => setOpen(!open)}
      >
        Résumé
      </button>
      <div id="resume-menu" className="resume-menu">
        <ul>
          {RESUMES.map((r) => (
            <li key={r.href}>
              <a href={r.href} target="_blank" rel="noopener noreferrer">
                {r.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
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
                  {row.label}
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

export default function Home() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <main className="page">
      <header className="masthead">
        <div>
          <h1 className="name">Preston Schlagheck</h1>
          <p className="updated">Updated Oct 12, 2026</p>
        </div>
        <div className="avatar">
          <Image
            src="/headshot2.jpeg"
            alt="Preston Schlagheck"
            width={88}
            height={88}
            priority
            quality={95}
          />
        </div>
      </header>

      <div className="prose">
        <p>
          Born in Hartford, CT, now based in Columbia, SC, where I study Finance &amp; Business Analytics
          at USC.
        </p>

        <p>
          I&rsquo;m Head of Product at <a href={LINKS.mano}>Mano Wellness</a>, where we built Manny, a
          private health coach that adapts to you. It reads your wearables, sleep, and nutrition to
          track your habits and hold you accountable. Since launching in September, Manny has grown to
          hundreds of users with no paid marketing and is live with 4+ corporate clients. Available on{' '}
          <a href={LINKS.manoApp}>iPhone</a> and <a href={LINKS.manoWeb}>web</a>.
        </p>

        <p>
          I also work at <a href={LINKS.djh}>Direct Journeyline Holdings</a>, where I build forecasting
          models and automations across their logistics portfolio. My workflows save the team 10+ hours a
          week.
        </p>

        <p>
          Before that I co-founded <a href={LINKS.diffuse}>Diffuse</a> and{' '}
          <a href={LINKS.cognodes}>CogNodes</a>, where we built different AI products for clients. Recently
          we finished <span className="faux-link">Lookr</span>, a fit-based feed that gives you live outfit
          feedback and matches you with people who dress like you and wear your sizes.
        </p>

        <p>
          I&rsquo;m recruiting for Summer 2027 internships in operations, supply chain and finance.
        </p>

        <p>
          You can find me on <a href={LINKS.linkedin}>LinkedIn</a> and <a href={LINKS.x}>X</a>, or reach me
          at <a href={LINKS.email}>prestonschlagheck@gmail.com</a>.
        </p>
      </div>

      <Timeline title="Work" rows={work} openId={openId} setOpenId={setOpenId} />
      <Timeline title="Education" rows={education} openId={openId} setOpenId={setOpenId} />
      <Timeline title="Additional Projects" rows={additional} openId={openId} setOpenId={setOpenId} />

      <footer className="footer">
        <a href={LINKS.email}>Email</a>
        <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href={LINKS.x} target="_blank" rel="noopener noreferrer">X</a>
        <ResumeMenu />
      </footer>
    </main>
  );
}
