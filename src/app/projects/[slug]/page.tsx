import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArrowLeft, ArrowUpRight, ArrowRight } from 'lucide-react';
import { projects, getProject } from '@/lib/projects';

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: 'Project - Preston Schlagheck' };
  return {
    title: `${project.title} - Preston Schlagheck`,
    description: project.subtitle,
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const idx = projects.findIndex((p) => p.slug === slug);
  const next = projects[(idx + 1) % projects.length];

  return (
    <main className="bg-paper text-ink" style={{ minHeight: '100vh' }}>
      <div className="mx-auto px-6 md:px-8" style={{ maxWidth: 'var(--maxw)', paddingTop: '9rem', paddingBottom: '4rem' }}>
        {/* Back */}
        <Link
          href="/#projects"
          className="group inline-flex items-center gap-2 no-underline text-ink-2 hover:text-ink transition-colors"
          style={{ fontSize: 14 }}
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-0.5 transition-transform" />
          <span className="label">All projects</span>
        </Link>

        {/* Header */}
        <div className="reveal-up" style={{ marginTop: '2.5rem', maxWidth: '52rem' }}>
          <div className="label" style={{ marginBottom: '1.1rem' }}>{project.category}</div>
          <h1 className="display text-ink" style={{ fontSize: 'clamp(2.6rem, 6vw, 5rem)' }}>
            {project.title}
          </h1>
          <p className="text-ink" style={{ fontSize: 'clamp(1.15rem, 2vw, 1.5rem)', lineHeight: 1.4, letterSpacing: '-0.015em', marginTop: '1.5rem', maxWidth: '44ch' }}>
            {project.subtitle}
          </p>
        </div>

        {/* Meta strip */}
        <div
          className="reveal-up flex flex-wrap items-center gap-x-10 gap-y-5"
          style={{ marginTop: '2.75rem', paddingTop: '1.75rem', borderTop: '1px solid var(--line)', animationDelay: '0.06s' }}
        >
          <Meta label="Role" value={project.role} />
          <Meta label="Year" value={project.year} />
          <Meta
            label="Status"
            value={project.status}
            accent={project.status === 'In Progress'}
          />
          {project.link && (
            <a href={project.link} target="_blank" rel="noopener noreferrer" className="btn btn-solid" style={{ marginLeft: 'auto' }}>
              Visit live site <ArrowUpRight size={16} />
            </a>
          )}
        </div>

        {/* Hero */}
        {project.hero && (
          <div
            className="reveal-scale relative overflow-hidden"
            style={{ marginTop: '3rem', border: '1px solid var(--line)', aspectRatio: '16 / 9', background: 'var(--ink)', animationDelay: '0.1s' }}
          >
            <Image src={project.hero} alt={project.title} fill quality={100} className="object-cover" sizes="100vw" priority />
          </div>
        )}

        {/* Body + stack */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12" style={{ marginTop: '3.5rem' }}>
          <div className="lg:col-span-8">
            <h2 className="label" style={{ marginBottom: '1.25rem' }}>Overview</h2>
            <p className="text-ink" style={{ fontSize: 'clamp(1.1rem, 1.6vw, 1.3rem)', lineHeight: 1.55, letterSpacing: '-0.01em' }}>
              {project.description}
            </p>
            {project.detail?.map((para, i) => (
              <p key={i} className="text-ink-2" style={{ fontSize: 16, lineHeight: 1.7, marginTop: '1.25rem' }}>
                {para}
              </p>
            ))}
          </div>

          <aside className="lg:col-span-4">
            <h2 className="label" style={{ marginBottom: '1.25rem' }}>Stack</h2>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((t) => (
                <span
                  key={t}
                  style={{
                    fontSize: 13,
                    color: 'var(--ink-2)',
                    border: '1px solid var(--line)',
                    borderRadius: 0,
                    padding: '0.35rem 0.75rem',
                    background: 'var(--surface)',
                  }}
                >
                  {t}
                </span>
              ))}
            </div>
          </aside>
        </div>

        {/* Gallery */}
        {project.gallery && (
          <div style={{ marginTop: '4rem' }}>
            <h2 className="label" style={{ marginBottom: '1.5rem' }}>{project.gallery.title}</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4" style={{ gap: '1rem' }}>
              {project.gallery.items.map((item) => {
                const isLogo = project.gallery?.kind === 'logo';
                const inner = (
                  <div
                    className="group relative overflow-hidden"
                    style={{ border: '1px solid var(--line)', background: 'var(--surface)' }}
                  >
                    <div
                      className="relative w-full overflow-hidden"
                      style={{ aspectRatio: '4 / 3', background: isLogo ? 'var(--ink)' : 'var(--paper-2)' }}
                    >
                      <Image
                        src={item.thumbnail}
                        alt={item.name}
                        fill
                        quality={95}
                        className={`tile-media ${isLogo ? 'object-contain' : 'object-cover'}`}
                        style={isLogo ? { padding: '4%' } : undefined}
                        sizes="(max-width:1024px) 50vw, 25vw"
                      />
                    </div>
                    <div className="flex items-center justify-between" style={{ padding: '0.75rem 0.9rem' }}>
                      <span className="text-ink" style={{ fontSize: 13.5, fontWeight: 500 }}>{item.name}</span>
                      {item.link && <ArrowUpRight size={14} className="text-ink-3 tile-shift" />}
                    </div>
                  </div>
                );
                return item.link ? (
                  <a key={item.name} href={item.link} target="_blank" rel="noopener noreferrer" className="no-underline">
                    {inner}
                  </a>
                ) : (
                  <div key={item.name}>{inner}</div>
                );
              })}
            </div>
          </div>
        )}

        {/* Next project */}
        <Link
          href={`/projects/${next.slug}`}
          className="group flex items-center justify-between no-underline"
          style={{ marginTop: '4.5rem', paddingTop: '2rem', borderTop: '1px solid var(--line)' }}
        >
          <div>
            <div className="label" style={{ marginBottom: '0.6rem' }}>Next project</div>
            <span className="text-ink tile-shift block" style={{ fontSize: 'clamp(1.5rem, 3vw, 2.25rem)', fontWeight: 600, letterSpacing: '-0.025em' }}>
              {next.title}
            </span>
          </div>
          <ArrowRight size={26} className="text-ink-3 group-hover:text-ink group-hover:translate-x-1 transition-all duration-300" />
        </Link>
      </div>
    </main>
  );
}

function Meta({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div>
      <div className="label" style={{ marginBottom: 6 }}>{label}</div>
      <div
        className="inline-flex items-center gap-2"
        style={{ fontSize: 15, fontWeight: 500, color: accent ? 'var(--accent)' : 'var(--ink)' }}
      >
        {accent && <span className="inline-block rounded-full" style={{ width: 6, height: 6, background: 'var(--accent)' }} />}
        {value}
      </div>
    </div>
  );
}
