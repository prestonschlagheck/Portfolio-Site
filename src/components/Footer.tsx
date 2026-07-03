'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

const explore = [
  { label: 'About', href: '/#about' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Projects', href: '/#projects' },
  { label: 'Certifications', href: '/#certifications' },
];

const connect = [
  { label: 'Email', href: 'mailto:prestonschlagheck@gmail.com' },
  { label: 'Phone', href: 'tel:+19593330277' },
  { label: 'Résumé', href: '/Preston-Schlagheck-Resume.pdf' },
];

const social = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/preston-schlagheck/' },
  { label: 'GitHub', href: 'https://github.com/prestonschlagheck' },
  { label: 'Instagram', href: 'https://www.instagram.com/prestonschlagheck/' },
];

function FooterColumn({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h4 className="label" style={{ marginBottom: '1.25rem', color: 'rgba(242,241,234,0.45)' }}>{title}</h4>
      <ul className="flex flex-col gap-3">
        {links.map((l) => {
          const external = l.href.startsWith('http');
          const inner = (
            <span className="group inline-flex items-center gap-1.5 transition-colors" style={{ fontSize: 15, color: 'var(--paper)' }}>
              <span className="sweep">{l.label}</span>
              {external && <ArrowUpRight size={13} style={{ color: 'rgba(242,241,234,0.5)' }} className="tile-shift" />}
            </span>
          );
          return (
            <li key={l.label}>
              {external ? (
                <a href={l.href} target="_blank" rel="noopener noreferrer" className="no-underline">{inner}</a>
              ) : (
                <Link href={l.href} className="no-underline">{inner}</Link>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

const Footer = () => {
  return (
    <footer id="contact" style={{ background: 'var(--ink)', color: 'var(--paper)' }}>
      <div className="mx-auto px-6 md:px-8" style={{ maxWidth: 'var(--maxw)', paddingTop: '3.5rem', paddingBottom: '2.5rem' }}>
        {/* CTA */}
        <div data-reveal className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8" style={{ paddingBottom: '3.5rem' }}>
          <div>
            <h2 className="display" style={{ color: 'var(--paper)', fontSize: 'clamp(1.6rem, 5vw, 4rem)', whiteSpace: 'nowrap' }}>
              Let&rsquo;s Work Together.
            </h2>
            <p style={{ color: 'rgba(242,241,234,0.62)', fontSize: 15, lineHeight: 1.6, marginTop: '1.5rem', maxWidth: '42ch' }}>
              Open to Summer 2027 roles in AI engineering, deployment strategy, and
              defense-tech - plus select consulting through CogNodes.
            </p>
          </div>
          <a
            href="mailto:prestonschlagheck@gmail.com"
            className="btn btn-invert"
            style={{ flexShrink: 0 }}
          >
            Start a conversation <ArrowUpRight size={16} />
          </a>
        </div>

        <hr style={{ border: 0, borderTop: '1px solid rgba(242,241,234,0.16)' }} />

        {/* Columns — desktop */}
        <div className="hidden md:grid md:grid-cols-4 gap-10" style={{ padding: '3.5rem 0' }}>
          <div>
            <span className="font-semibold tracking-tight" style={{ fontSize: 22, letterSpacing: '-0.02em' }}>Preston Schlagheck</span>
            <p style={{ color: 'rgba(242,241,234,0.6)', fontSize: 14, lineHeight: 1.6, marginTop: '1.25rem', maxWidth: '30ch' }}>
              AI systems, deployment strategy, and automation for environments that
              can&rsquo;t afford to be wrong.
            </p>
          </div>
          <FooterColumn title="Explore" links={explore} />
          <FooterColumn title="Connect" links={connect} />
          <FooterColumn title="Social" links={social} />
        </div>

        {/* Social only — mobile, single row */}
        <div className="md:hidden" style={{ padding: '2.75rem 0 0.5rem' }}>
          <div className="label" style={{ marginBottom: '1rem', color: 'rgba(242,241,234,0.45)' }}>Social</div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            {social.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 no-underline"
                style={{ fontSize: 15, color: 'var(--paper)' }}
              >
                <span className="sweep">{l.label}</span>
                <ArrowUpRight size={13} style={{ color: 'rgba(242,241,234,0.5)' }} className="tile-shift" />
              </a>
            ))}
          </div>
        </div>

        <hr className="hidden md:block" style={{ border: 0, borderTop: '1px solid rgba(242,241,234,0.16)' }} />

        {/* Bottom */}
        <div className="hidden md:flex flex-col md:flex-row md:items-center md:justify-between gap-4" style={{ paddingTop: '2rem' }}>
          <span className="label" style={{ color: 'rgba(242,241,234,0.5)' }}>© 2026 Preston Schlagheck - All rights reserved</span>
          <span className="label" style={{ color: 'rgba(242,241,234,0.5)' }}>Designed &amp; built by Preston Schlagheck</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
