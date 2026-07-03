'use client';

import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const works = [
  { label: 'Diffuse', href: '/projects/diffuse' },
  { label: 'CogNodes', href: '/projects/cognodes' },
  { label: 'Direct Journeyline Holdings', href: '/projects/directjh' },
];

const capabilities = [
  { label: 'LLM Pipelines', href: '/projects/diffuse' },
  { label: 'Agent Architecture', href: '/projects/diffuse' },
  { label: 'Automation', href: '/projects/biomed-lit-review' },
  { label: 'Deployment Strategy', href: '/projects/directjh' },
];

const AboutSection = () => {
  return (
    <section id="about" className="relative">
      <div
        className="mx-auto px-6 md:px-8 pt-24 md:pt-36 pb-14 md:pb-20"
        style={{ maxWidth: 'var(--maxw)' }}
      >
        {/* ---- Mobile: name + portrait (portrait height == the stacked name's height) ---- */}
        <div className="md:hidden reveal-up flex items-stretch justify-between gap-4">
          <h1 className="display text-ink flex-1 min-w-0" style={{ fontSize: 'clamp(2.75rem, 11vw, 3.5rem)' }}>
            Preston Schlagheck
          </h1>
          <div
            className="relative shrink-0 self-stretch overflow-hidden"
            style={{ width: 'clamp(58px, 17vw, 80px)', border: '1px solid var(--line)', background: 'var(--surface)' }}
          >
            <Image
              src="/headshot2.jpeg"
              alt="Preston Schlagheck"
              fill
              priority
              quality={95}
              className="object-cover"
              style={{ objectPosition: '50% 22%' }}
              sizes="96px"
            />
          </div>
        </div>

        <div className="md:hidden">
          <p
            className="reveal-up text-ink"
            style={{ fontSize: 'clamp(1.2rem, 2vw, 1.6rem)', lineHeight: 1.32, letterSpacing: '-0.02em', marginTop: '1.5rem', maxWidth: '38ch', animationDelay: '0.06s' }}
          >
            I build AI systems that ship to production and pay for themselves.
          </p>
          <div className="reveal-up flex items-stretch gap-3" style={{ marginTop: '1.75rem', animationDelay: '0.12s' }}>
            <a
              href="mailto:prestonschlagheck@gmail.com"
              className="btn btn-solid btn-compact flex-1 justify-center whitespace-nowrap"
            >
              Get in touch <ArrowUpRight size={15} />
            </a>
            <a
              href="/Preston-Schlagheck-Resume.pdf"
              download="Preston_Schlagheck_Resume.pdf"
              className="btn btn-compact flex-1 justify-center whitespace-nowrap"
            >
              Download résumé
            </a>
          </div>
        </div>

        {/* ---- Desktop: portrait spans the full header block (name → bottom of buttons) ---- */}
        <div className="hidden md:block relative">
          <div className="flex flex-col" style={{ maxWidth: 'calc(100% - 190px)' }}>
            <div>
              <h1 className="reveal-up display text-ink whitespace-nowrap" style={{ fontSize: 'clamp(2.5rem, 5vw, 4.75rem)' }}>
                Preston Schlagheck
              </h1>
              <p
                className="reveal-up text-ink whitespace-nowrap"
                style={{ fontSize: 'clamp(0.95rem, 1.5vw, 1.45rem)', lineHeight: 1.32, letterSpacing: '-0.02em', marginTop: '1.4rem', animationDelay: '0.06s' }}
              >
                I build AI systems that ship to production and pay for themselves.
              </p>
            </div>
            <div className="reveal-up flex items-center gap-3" style={{ marginTop: '1.75rem', animationDelay: '0.12s' }}>
              <a href="mailto:prestonschlagheck@gmail.com" className="btn btn-solid justify-center whitespace-nowrap">
                Get in touch <ArrowUpRight size={15} />
              </a>
              <a
                href="/Preston-Schlagheck-Resume.pdf"
                download="Preston_Schlagheck_Resume.pdf"
                className="btn justify-center whitespace-nowrap"
              >
                Download résumé
              </a>
            </div>
          </div>

          {/* Portrait: bound to the text block's height (top of name → bottom of buttons) */}
          <div
            className="reveal-scale absolute top-0 bottom-0 right-0 overflow-hidden"
            style={{ width: 'clamp(130px, 11vw, 160px)', border: '1px solid var(--line)', background: 'var(--surface)', animationDelay: '0.1s' }}
          >
            <Image
              src="/headshot2.jpeg"
              alt="Preston Schlagheck"
              fill
              priority
              quality={95}
              className="object-cover"
              style={{ objectPosition: '50% 22%' }}
              sizes="200px"
            />
          </div>
        </div>

        {/* Bottom: organized, labeled columns */}
        <div
          className="reveal-up grid grid-cols-2 md:grid-cols-12 gap-y-8 gap-x-8 md:items-start"
          style={{ marginTop: 'clamp(2.5rem, 5vh, 4rem)', paddingTop: '1.75rem', borderTop: '1px solid var(--line)', animationDelay: '0.2s' }}
        >
          {/* Capabilities — desktop only */}
          <div className="hidden md:block md:col-span-3">
            <div className="label" style={{ marginBottom: '1.1rem' }}>Capabilities</div>
            <div className="flex flex-col items-start gap-2">
              {capabilities.map((c) => (
                <Link key={c.label} href={c.href} className="text-link" style={{ fontSize: 14.5 }}>{c.label}</Link>
              ))}
            </div>
          </div>

          {/* Background */}
          <div className="col-span-2 md:col-span-4">
            <div className="label" style={{ marginBottom: '1.1rem' }}>Background</div>
            <p className="text-ink-2" style={{ fontSize: 15, lineHeight: 1.65 }}>
              Co-founder &amp; lead engineer at DPJ Media, where I built{' '}
              <Link href="/projects/diffuse" className="text-link-accent">Diffuse</Link>. Co-founder
              &amp; AI strategy consultant at{' '}
              <Link href="/projects/cognodes" className="text-link-accent">CogNodes</Link>. Joining{' '}
              <Link href="/projects/directjh" className="text-link-accent">Direct Journeyline Holdings</Link>{' '}
              as an AI Strategy &amp; Automations Intern. Finance &amp; Business Analytics at the
              Darla Moore School of Business, USC, class of 2028.
            </p>
          </div>

          {/* Selected work */}
          <div className="flex col-span-1 md:col-span-3 flex-col">
            <div className="label" style={{ marginBottom: '1.1rem' }}>Selected Work</div>
            <div className="flex flex-col items-start gap-2.5">
              {works.map((w) => (
                <Link key={w.href} href={w.href} className="linkcaps">{w.label}</Link>
              ))}
            </div>
          </div>

          {/* Availability + Focus */}
          <div className="flex col-span-1 md:col-span-2 flex-col gap-6">
            <div>
              <div className="label" style={{ marginBottom: 6 }}>Availability</div>
              <div className="text-ink" style={{ fontSize: 14 }}>Summer 2027</div>
            </div>
            <div>
              <div className="label" style={{ marginBottom: 6 }}>Focus</div>
              <div className="text-ink" style={{ fontSize: 14, lineHeight: 1.5 }}>AI Engineering · Defense-Tech · Consulting</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
