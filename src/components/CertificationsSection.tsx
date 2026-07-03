'use client';

interface Credential {
  kind: 'Education' | 'Certification';
  title: string;
  org: string;
  meta: string;
  description: string;
  tags: string[];
}

const credentials: Credential[] = [
  {
    kind: 'Education',
    title: 'B.S. Business Administration',
    org: 'Darla Moore School of Business - University of South Carolina',
    meta: 'Expected May 2028',
    description:
      'Finance & Business Analytics. GPA 3.79 / 4.00. President’s List, Dean’s List.',
    tags: ['Finance', 'Business Analytics'],
  },
  {
    kind: 'Certification',
    title: 'UBS M&A Finance Accelerator',
    org: 'AmplifyME',
    meta: '2025',
    description:
      'UBS-partnered M&A simulation covering deal structuring, financial modeling, and valuation.',
    tags: ['Financial Modeling', 'M&A', 'Valuation'],
  },
];

const CertificationsSection = () => {
  return (
    <section id="certifications" className="scroll-mt-24" style={{ background: 'var(--paper-2)' }}>
      <div className="mx-auto px-6 md:px-8 py-12 md:py-16" style={{ maxWidth: 'var(--maxw)' }}>
        <div data-reveal style={{ marginBottom: '2.5rem' }}>
          <div className="flex items-center gap-3" style={{ marginBottom: '1rem' }}>
            <span className="label">04 - Education &amp; Certifications</span>
            <span className="label">[ {String(credentials.length).padStart(2, '0')} ]</span>
          </div>
          <h2 className="display text-ink" style={{ fontSize: 'clamp(2.25rem, 5vw, 3.75rem)' }}>
            Education &amp; Certifications
          </h2>
        </div>

        <div style={{ borderTop: '1px solid var(--line)' }}>
          {credentials.map((c, i) => (
            <div
              key={c.title}
              data-reveal
              className="grid items-start"
              style={{ gridTemplateColumns: 'auto 1fr', gap: '1.75rem', padding: '1.9rem 0', borderBottom: '1px solid var(--line)', transitionDelay: `${i * 60}ms` }}
            >
              <span className="mono-index" style={{ fontSize: 15, paddingTop: 8 }}>
                {String(i + 1).padStart(2, '0')}
              </span>
              <div>
                <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-1 md:gap-6">
                  <div className="flex items-center gap-3 min-w-0">
                    <h3 className="text-ink" style={{ fontSize: 'clamp(1.25rem, 2.2vw, 1.6rem)', fontWeight: 600, letterSpacing: '-0.02em' }}>
                      {c.title}
                    </h3>
                  </div>
                  <span className="label">{c.meta}</span>
                </div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1" style={{ marginTop: 8 }}>
                  <span className="text-ink-2" style={{ fontSize: 15 }}>{c.org}</span>
                  <span className="text-ink-3">·</span>
                  <span className="text-ink-3" style={{ fontSize: 14 }}>{c.kind}</span>
                </div>
                <p className="hidden md:block text-ink-2" style={{ fontSize: 15, lineHeight: 1.6, marginTop: 12, maxWidth: '70ch' }}>
                  {c.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;
