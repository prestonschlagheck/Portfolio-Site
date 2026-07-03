'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';
import { projects } from '@/lib/projects';

type NavItem = { id: string; label: string; menu?: 'projects' | 'experience' };

const items: NavItem[] = [
  { id: 'about', label: 'About' },
  { id: 'software', label: 'Tools' },
  { id: 'experience', label: 'Experience', menu: 'experience' },
  { id: 'projects', label: 'Projects', menu: 'projects' },
  { id: 'certifications', label: 'Education' },
];

const experienceMenu = [
  { label: 'Software & AI', href: '/#experience' },
  { label: 'Internships', href: '/#experience' },
  { label: 'Leadership', href: '/#experience' },
];

const Navigation = () => {
  const pathname = usePathname();
  const onHome = pathname === '/';
  const [activeSection, setActiveSection] = useState('about');
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<'projects' | 'experience' | null>(null);

  useEffect(() => {
    if (!onHome) return;
    const ids = items.map((s) => s.id);
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
      const mid = window.scrollY + window.innerHeight / 2.4;
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (mid >= el.offsetTop && mid < el.offsetTop + el.offsetHeight) {
          setActiveSection(id);
          break;
        }
      }
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [onHome]);

  const go = (id: string) => (e: React.MouseEvent) => {
    setMenuOpen(false);
    setOpenMenu(null);
    if (!onHome) return; // let the Link navigate to /#id
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.offsetTop - 90, behavior: 'smooth' });
  };

  const showSolid = scrolled || !!openMenu;

  return (
    <header
      className="hidden md:block fixed top-0 left-0 w-full z-[9999]"
      onMouseLeave={() => setOpenMenu(null)}
    >
      {/* Bar */}
      <div
        className="relative transition-colors duration-300"
        style={{
          background: showSolid ? 'rgba(242,241,234,0.80)' : 'transparent',
          backdropFilter: showSolid ? 'saturate(180%) blur(16px)' : 'none',
          WebkitBackdropFilter: showSolid ? 'saturate(180%) blur(16px)' : 'none',
        }}
      >
        <nav className="relative mx-auto flex items-center justify-center" style={{ maxWidth: 'var(--maxw)', padding: '1.15rem 2rem' }}>
          {/* Desktop links — centered */}
          <div className="hidden md:flex items-center justify-center" style={{ gap: '3.25rem' }}>
            {items.map((s) => {
              const active = onHome && activeSection === s.id;
              return (
                <div key={s.id} onMouseEnter={() => setOpenMenu(s.menu ?? null)} className="relative">
                  <Link
                    href={onHome ? `#${s.id}` : `/#${s.id}`}
                    onClick={go(s.id)}
                    className="relative no-underline transition-colors duration-200 inline-block"
                    style={{ fontSize: 12, fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase', color: active || openMenu === s.menu ? 'var(--ink)' : 'var(--ink-2)', paddingBottom: 2 }}
                  >
                    {s.label}
                    <span
                      className="absolute left-0 -bottom-1 h-[1.5px] transition-transform duration-300"
                      style={{ width: '100%', background: 'var(--accent)', transformOrigin: 'left center', transform: active ? 'scaleX(1)' : 'scaleX(0)' }}
                    />
                  </Link>
                </div>
              );
            })}
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden flex flex-col justify-center items-end gap-[5px] absolute"
            style={{ width: 26, height: 26, right: '2rem', top: '50%', transform: 'translateY(-50%)' }}
            aria-label="Menu"
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span className="block h-[1.5px] bg-ink transition-all duration-300" style={{ width: 22, transform: menuOpen ? 'translateY(6.5px) rotate(45deg)' : 'none' }} />
            <span className="block h-[1.5px] bg-ink transition-all duration-300" style={{ width: 16, opacity: menuOpen ? 0 : 1 }} />
            <span className="block h-[1.5px] bg-ink transition-all duration-300" style={{ width: menuOpen ? 22 : 12, transform: menuOpen ? 'translateY(-6.5px) rotate(-45deg)' : 'none' }} />
          </button>
        </nav>

        {/* Mega dropdown panel */}
        <div
          className="hidden md:block absolute left-0 w-full overflow-hidden"
          style={{
            top: '100%',
            background: 'rgba(242,241,234,0.97)',
            backdropFilter: 'saturate(180%) blur(16px)',
            WebkitBackdropFilter: 'saturate(180%) blur(16px)',
            borderTop: openMenu ? '1px solid var(--line)' : '1px solid transparent',
            opacity: openMenu ? 1 : 0,
            transform: openMenu ? 'translateY(0)' : 'translateY(-8px)',
            pointerEvents: openMenu ? 'auto' : 'none',
            transition: 'opacity 0.3s cubic-bezier(0.22,1,0.36,1), transform 0.3s cubic-bezier(0.22,1,0.36,1)',
          }}
        >
          <div className="mx-auto" style={{ maxWidth: 'var(--maxw)', padding: '2rem 2rem 2.25rem' }}>
            {openMenu === 'projects' && (
              <div>
                <div className="label" style={{ marginBottom: '1.25rem' }}>Selected Work</div>
                <div className="grid grid-cols-2 lg:grid-cols-3" style={{ gap: '0.25rem 2.5rem' }}>
                  {projects.map((p) => (
                    <Link
                      key={p.slug}
                      href={`/projects/${p.slug}`}
                      onClick={() => setOpenMenu(null)}
                      className="group no-underline flex items-start justify-between gap-3"
                      style={{ padding: '0.7rem 0', borderBottom: '1px solid var(--line)' }}
                    >
                      <span>
                        <span className="block text-ink" style={{ fontSize: 15, fontWeight: 600, letterSpacing: '-0.01em' }}>{p.tileTitle ?? p.title}</span>
                        <span className="block text-ink-3" style={{ fontSize: 12, marginTop: 2 }}>{p.category}</span>
                      </span>
                      <ArrowUpRight size={15} className="text-ink-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 shrink-0 mt-0.5" />
                    </Link>
                  ))}
                </div>
              </div>
            )}
            {openMenu === 'experience' && (
              <div>
                <div className="label" style={{ marginBottom: '1.25rem' }}>By focus</div>
                <div className="flex flex-col" style={{ maxWidth: 360 }}>
                  {experienceMenu.map((m) => (
                    <Link
                      key={m.label}
                      href={m.href}
                      onClick={go('experience')}
                      className="group no-underline flex items-center justify-between"
                      style={{ padding: '0.7rem 0', borderBottom: '1px solid var(--line)', fontSize: 15, fontWeight: 500, color: 'var(--ink)' }}
                    >
                      {m.label}
                      <ArrowUpRight size={15} className="text-ink-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

      </div>

      {/* Page blur overlay while a menu is open */}
      <div
        className="hidden md:block fixed inset-0 -z-10 transition-opacity duration-300"
        style={{
          background: 'rgba(23,24,26,0.08)',
          backdropFilter: openMenu ? 'blur(3px)' : 'none',
          WebkitBackdropFilter: openMenu ? 'blur(3px)' : 'none',
          opacity: openMenu ? 1 : 0,
          pointerEvents: openMenu ? 'auto' : 'none',
        }}
        onMouseEnter={() => setOpenMenu(null)}
      />

      {/* Mobile menu */}
      <div
        className="md:hidden overflow-hidden transition-all duration-300"
        style={{
          maxHeight: menuOpen ? 420 : 0,
          background: 'rgba(242,241,234,0.97)',
          backdropFilter: 'blur(14px)',
          WebkitBackdropFilter: 'blur(14px)',
        }}
      >
        <div className="flex flex-col" style={{ padding: '0.5rem 2rem 1.5rem' }}>
          {items.map((s) => (
            <Link
              key={s.id}
              href={onHome ? `#${s.id}` : `/#${s.id}`}
              onClick={go(s.id)}
              className="no-underline text-ink py-3"
              style={{ fontSize: 20, fontWeight: 500, letterSpacing: '-0.02em', borderBottom: '1px solid var(--line)' }}
            >
              {s.label}
            </Link>
          ))}
          <a href="mailto:prestonschlagheck@gmail.com" className="btn btn-solid" style={{ marginTop: '1.25rem', justifyContent: 'center' }}>
            Get in touch
          </a>
        </div>
      </div>
    </header>
  );
};

export default Navigation;
