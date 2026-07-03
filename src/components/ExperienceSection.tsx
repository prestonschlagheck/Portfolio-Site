'use client';

import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

interface Experience {
  title: string;
  company: string;
  location: string;
  period: string;
  description: string;
  current: boolean;
  categories: string[];
}

const experiences: Experience[] = [
  {
    title: 'AI Strategy & Automations Intern',
    company: 'Direct Journeyline Holdings, LLC',
    location: 'Knoxville, TN',
    period: 'May 2026 - Aug 2026',
    description:
      'Building LLM agent architectures and automation pipelines for KPI reporting, construction budget management, and executive workflow tooling across a multi-company holding portfolio. Running competitive market analysis and authoring executive presentations for portfolio leadership.',
    current: true,
    categories: ['software-ai', 'internships'],
  },
  {
    title: 'Co-Founder & Lead Engineer',
    company: 'DPJ Media, LLC (Diffuse.AI)',
    location: 'Remote · PA',
    period: 'Dec 2025 - Present',
    description:
      'Built and deployed Diffuse, a proprietary AI content platform converting audio, documents, and public records into publication-ready articles with automated CMS publishing in under five minutes. Architected multi-tenant infrastructure with organization workspaces, member roles, and plan gating. 25,000+ monthly readers; profitable within four months.',
    current: true,
    categories: ['software-ai'],
  },
  {
    title: 'Co-Founder & AI Strategy Consultant',
    company: 'CogNodes, LLC',
    location: 'Freehold, NJ',
    period: 'Oct 2025 - Present',
    description:
      'Run end-to-end consulting engagements for paying clients across SaaS, e-commerce, and professional services - discovery, quantitative analysis, product roadmaps, and go-to-market. Ship custom AI automation systems, API integrations, and production full-stack products.',
    current: true,
    categories: ['software-ai'],
  },
  {
    title: 'Generative & Agentic AI Integrations Intern',
    company: 'US HealthConnect, Inc.',
    location: 'Fort Washington, PA',
    period: 'Sep 2025 - Apr 2026',
    description:
      'Designed and deployed LLM agent workflows using n8n and OpenAI APIs, automating document drafting and operational tasks across finance, compliance, and operations - cutting turnaround time 35% and drafting time 20%, adopted across technical and non-technical teams.',
    current: false,
    categories: ['software-ai', 'internships'],
  },
  {
    title: 'Web Developer',
    company: 'Direct Journeyline Holdings, LLC',
    location: 'Knoxville, TN',
    period: 'Jul 2025 - May 2026',
    description:
      'Redesigned site architecture across multiple portfolio companies, cutting average click-path length 50% and implementing analytics tracking to capture user-behavior data for marketing and budget decisions.',
    current: false,
    categories: ['software-ai'],
  },
  {
    title: 'President',
    company: 'Sigma Phi Epsilon, SC Alpha Chapter',
    location: 'Columbia, SC',
    period: 'Nov 2025 - Present',
    description:
      "Lead executive board operations and IFC compliance programming for USC's largest chapter - #1 GPA ranking out of 23 IFC fraternities - overseeing operating budget, recruitment pipeline, and risk compliance across 230+ active members.",
    current: true,
    categories: ['leadership'],
  },
  {
    title: 'Alpha Fund Manager',
    company: 'Alpha Kappa Psi, Beta Upsilon Chapter',
    location: 'Columbia, SC',
    period: 'Mar 2025 - Dec 2025',
    description:
      'Managed a $23,000 student investment portfolio (+12% over 3 months, +18% over 12 months) through financial modeling, sector research, and analyst team leadership. Ran weekly investment-committee meetings with 12 analysts evaluating equity pitches via DCF defense.',
    current: false,
    categories: ['leadership'],
  },
];

const filters = [
  { id: 'all', label: 'All' },
  { id: 'software-ai', label: 'Software & AI' },
  { id: 'internships', label: 'Internships' },
  { id: 'leadership', label: 'Leadership' },
];

const linkFor = (company: string) =>
  company === 'CogNodes, LLC'
    ? 'https://cognodes.com'
    : 'https://www.linkedin.com/in/preston-schlagheck/';

const ExperienceSection = () => {
  const [active, setActive] = useState('all');
  const [expanded, setExpanded] = useState<string | null>(null);
  const shown =
    active === 'all' ? experiences : experiences.filter((e) => e.categories.includes(active));

  return (
    <section id="experience" className="scroll-mt-24" style={{ background: 'var(--ink)', color: 'var(--on-dark)' }}>
      <div className="mx-auto px-6 md:px-8 py-12 md:py-16" style={{ maxWidth: 'var(--maxw)' }}>
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6" style={{ marginBottom: '3rem' }}>
          <div data-reveal>
            <div className="flex items-center gap-3" style={{ marginBottom: '1rem' }}>
              <span className="label" style={{ color: 'var(--on-dark-3)' }}>02 - Experience</span>
              <span className="label" style={{ color: 'var(--on-dark-3)' }}>[ {String(experiences.length).padStart(2, '0')} ]</span>
            </div>
            <h2 className="display" style={{ color: 'var(--on-dark)', fontSize: 'clamp(2.25rem, 5vw, 3.75rem)' }}>
              Where I&rsquo;ve Worked
            </h2>
          </div>

          {/* Filters */}
          <div className="flex flex-nowrap gap-1.5 md:gap-2">
            {filters.map((f) => {
              const on = active === f.id;
              return (
                <button
                  key={f.id}
                  onClick={() => setActive(f.id)}
                  className="transition-colors duration-200 whitespace-nowrap text-[11px] md:text-xs px-2.5 py-1.5 md:px-3.5 md:py-2"
                  style={{
                    letterSpacing: '0.03em',
                    borderRadius: 0,
                    border: `1px solid ${on ? 'var(--on-dark)' : 'var(--on-dark-line)'}`,
                    background: on ? 'var(--on-dark)' : 'transparent',
                    color: on ? 'var(--ink)' : 'var(--on-dark-2)',
                    fontWeight: 500,
                  }}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Rows */}
        <div key={active} style={{ borderTop: '1px solid var(--on-dark-line)' }}>
          {shown.map((exp, i) => {
            const id = `${exp.company}-${exp.title}`;
            const isOpen = expanded === id;
            const link = linkFor(exp.company);
            const onRowClick = () => {
              if (window.matchMedia('(max-width: 767px)').matches) {
                setExpanded((prev) => (prev === id ? null : id));
              } else {
                window.open(link, '_blank', 'noopener,noreferrer');
              }
            };
            return (
              <div
                key={id}
                role="button"
                tabIndex={0}
                onClick={onRowClick}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onRowClick(); } }}
                className="group block cursor-pointer"
                data-reveal
                data-scroll-active
                style={{ borderBottom: '1px solid var(--on-dark-line)', transitionDelay: `${i * 50}ms` }}
              >
                <div
                  className="grid items-start"
                  style={{ gridTemplateColumns: 'auto 1fr', gap: '1.75rem', padding: '1.9rem 0' }}
                >
                  <span className="mono-index" style={{ fontSize: 15, paddingTop: 8, color: 'var(--on-dark-3)' }}>
                    {String(i + 1).padStart(2, '0')}
                  </span>

                  <div>
                    <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-1 md:gap-6">
                      <div className="flex items-center gap-3 min-w-0">
                        <h3
                          className="tile-shift"
                          style={{ color: 'var(--on-dark)', fontSize: 'clamp(1.25rem, 2.2vw, 1.6rem)', fontWeight: 600, letterSpacing: '-0.02em' }}
                        >
                          {exp.title}
                        </h3>
                        <a
                          href={link}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          aria-label={`Open ${exp.company}`}
                          className="shrink-0 transition-all duration-300 opacity-100 translate-x-0 md:opacity-0 md:-translate-x-1 md:group-hover:opacity-100 md:group-hover:translate-x-0"
                          style={{ color: 'var(--on-dark-2)' }}
                        >
                          <ArrowUpRight size={18} />
                        </a>
                      </div>
                      <div className="flex items-center gap-3 shrink-0">
                        {exp.current && (
                          <span className="label" style={{ color: 'var(--accent-soft)' }}>Current</span>
                        )}
                        <span className="label" style={{ color: 'var(--on-dark-3)' }}>{exp.period}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1" style={{ marginTop: 8 }}>
                      <span style={{ color: 'var(--on-dark)', fontSize: 15 }}>{exp.company}</span>
                      <span style={{ color: 'var(--on-dark-3)' }}>·</span>
                      <span style={{ color: 'var(--on-dark-3)', fontSize: 14 }}>{exp.location}</span>
                    </div>

                    <p className={`exp-desc ${isOpen ? 'open' : ''}`} style={{ color: 'var(--on-dark-2)', fontSize: 15, lineHeight: 1.6, maxWidth: '78ch' }}>
                      {exp.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
