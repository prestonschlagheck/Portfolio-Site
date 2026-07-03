import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { projects, type Project } from '@/lib/projects';
import ScrambleText from '@/components/ScrambleText';

function tileHeight(p: Project): string {
  if (p.tall) return 'clamp(360px, 40vw, 520px)';
  if (p.span === 6) return 'clamp(300px, 32vw, 400px)';
  return 'clamp(300px, 28vw, 380px)';
}

function Tile({ project, index }: { project: Project; index: number }) {
  const hasImage = Boolean(project.hero);
  // Span only applies at desktop; on mobile every tile is full-width (single column).
  const spanClass = project.span === 6 ? 'lg:col-span-6' : 'lg:col-span-3';
  return (
    <Link
      href={`/projects/${project.slug}`}
      data-reveal
      data-scroll-active
      className={`group relative block overflow-hidden no-underline ${spanClass}`}
      style={{
        height: tileHeight(project),
        border: '1px solid var(--line)',
        background: 'var(--ink)',
        transitionDelay: `${index * 70}ms`,
      }}
    >
      {hasImage ? (
        <Image
          src={project.hero as string}
          alt={project.title}
          fill
          quality={95}
          className="object-cover tile-media"
          sizes="(max-width: 1024px) 100vw, 60vw"
        />
      ) : (
        <div
          className="absolute inset-0"
          style={{ background: 'radial-gradient(120% 120% at 15% 0%, #23262b 0%, #17181a 55%, #101113 100%)' }}
        />
      )}

      {/* Legibility gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to top, rgba(15,16,18,0.90) 0%, rgba(15,16,18,0.35) 42%, rgba(15,16,18,0.05) 70%, rgba(15,16,18,0) 100%)',
        }}
      />

      {/* Bottom text - title only; subtitle + arrow reveal on hover, whole block lifts */}
      <div className="tile-textwrap absolute inset-x-0 bottom-0" style={{ padding: '1.35rem 1.5rem 1.6rem' }}>
        <div className="flex items-center gap-2.5">
          <h3
            className={`tile-title ${project.tall ? 'tile-title-lg' : ''}`}
            style={{ color: '#fff' }}
          >
            {project.tileTitle ?? project.title}
          </h3>
          <ArrowUpRight className="tile-reveal shrink-0" size={project.tall ? 24 : 20} style={{ color: 'var(--accent)' }} />
        </div>
        <p
          className="tile-sub"
          style={{
            color: 'rgba(255,255,255,0.82)',
            fontSize: project.tall ? '1.05rem' : '0.95rem',
            lineHeight: 1.45,
            maxWidth: project.tall ? '52ch' : '40ch',
          }}
        >
          <ScrambleText text={project.subtitle} />
        </p>
      </div>
    </Link>
  );
}

const ProjectsSection = () => {
  return (
    <section id="projects" className="scroll-mt-24" style={{ background: 'var(--paper)' }}>
      <div className="mx-auto px-6 md:px-8 py-12 md:py-16" style={{ maxWidth: 'var(--maxw)' }}>
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6" style={{ marginBottom: '2.75rem' }}>
          <div data-reveal>
            <div className="flex items-center gap-3" style={{ marginBottom: '1rem' }}>
              <span className="label">03 - Projects</span>
              <span className="label">[ {String(projects.length).padStart(2, '0')} ]</span>
            </div>
            <h2 className="display text-ink" style={{ fontSize: 'clamp(2.25rem, 5vw, 3.75rem)' }}>
              Selected Work
            </h2>
          </div>
          <p className="text-ink-2" data-reveal style={{ fontSize: 15, lineHeight: 1.6, maxWidth: '42ch' }}>
            Production systems and interfaces I&rsquo;ve designed and shipped. Select any
            project to see the build, the stack, and the outcomes.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-6" style={{ gap: '1.25rem' }}>
          {projects.map((p, i) => (
            <Tile key={p.slug} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
