export interface GalleryItem {
  name: string;
  thumbnail: string;
  link?: string;
}

export interface Project {
  slug: string;
  /** Full title used on the detail page + tile */
  title: string;
  /** Optional shorter title for the compact tile */
  tileTitle?: string;
  /** One-line subtitle shown under the title */
  subtitle: string;
  /** Uppercase category label (detail eyebrow) */
  category: string;
  year: string;
  role: string;
  status: 'Completed' | 'In Progress';
  /** Long-form write-up for the detail page */
  description: string;
  /** Extra paragraphs for the detail page */
  detail?: string[];
  technologies: string[];
  /** Live site */
  link?: string;
  /** Tile + detail hero image (public path, spaces url-encoded) */
  hero?: string;
  /** Desktop column span within a 6-column grid */
  span: 3 | 4 | 6;
  tall?: boolean;
  gallery?: { title: string; kind?: 'logo' | 'shot'; items: GalleryItem[] };
}

export const projects: Project[] = [
  {
    slug: 'diffuse',
    title: 'Diffuse',
    subtitle: 'A proprietary AI platform that turns audio, documents, and public records into publication-ready articles in under five minutes.',
    category: 'AI Platform · Founder',
    year: '2025 - Present',
    role: 'Co-Founder & Lead Engineer',
    status: 'Completed',
    description:
      'Built and deployed Diffuse, a proprietary AI content platform that converts audio recordings, documents, and public records into publication-ready articles with automated CMS publishing in under five minutes.',
    detail: [
      'Architected multi-tenant infrastructure supporting organization workspaces, member roles, and subscription-plan gating.',
      'Reached 25,000+ monthly readers and operational profitability within four months of launch. The pipeline chains AssemblyAI transcription, Claude and GPT-4o-mini for structured generation and editing, and DALL·E 3 for imagery, orchestrated through n8n on a Supabase backbone.',
    ],
    technologies: ['Next.js', 'TypeScript', 'Supabase', 'AssemblyAI', 'Claude', 'GPT-4o-mini', 'DALL·E 3', 'n8n'],
    link: 'https://www.diffuse.press/',
    hero: '/Diffuse.AI%20Thumb.png',
    span: 6,
    tall: true,
    gallery: {
      title: 'Live properties',
      items: [
        { name: 'Diffuse.Press', thumbnail: '/Diffuse.AI%20Thumb.png', link: 'https://www.diffuse.press/' },
        { name: 'Spring-Ford Press', thumbnail: '/SFP%20Thumb.png', link: 'https://www.springford.press/' },
      ],
    },
  },
  {
    slug: 'cognodes',
    title: 'CogNodes',
    subtitle: 'A conversion-focused sales platform and brand system for an AI consultancy.',
    category: 'Web · Brand',
    year: '2025',
    role: 'Co-Founder - Design & Build',
    status: 'Completed',
    description:
      'A conversion-focused sales platform built to improve lead capture and clarify service value for CogNodes, paired with a full brand identity system.',
    technologies: ['Next.js', 'React', 'TypeScript'],
    link: 'https://cognodes.com',
    hero: '/CogNodes%20Thumb.png',
    span: 3,
    gallery: {
      title: 'Brand creative',
      kind: 'logo',
      items: [
        { name: 'Logo I', thumbnail: '/14.png' },
        { name: 'Logo II', thumbnail: '/15.png' },
        { name: 'Logo III', thumbnail: '/7.png' },
        { name: 'Logo IV', thumbnail: '/8.png' },
        { name: 'Logo V', thumbnail: '/12.png' },
        { name: 'Logo VI', thumbnail: '/13.png' },
      ],
    },
  },
  {
    slug: 'directjh',
    title: 'Direct Journeyline Holdings',
    subtitle: 'A corporate site and brand refresh for a multi-company logistics and construction holding group.',
    category: 'Web · Brand',
    year: '2025',
    role: 'Solo - Design & Build',
    status: 'Completed',
    description:
      'Built the corporate website for Direct Journeyline Holdings to showcase its portfolio and strengthen brand visibility, and redesigned site architecture across portfolio companies - cutting average click-path length 50% and adding analytics tracking to inform marketing and budget decisions.',
    technologies: ['TypeScript', 'React', 'CSS'],
    link: 'https://www.directjh.com/',
    hero: '/DJH%20Thumb.png',
    span: 3,
    gallery: {
      title: 'Brand creative',
      kind: 'logo',
      items: [
        { name: 'Logo I', thumbnail: '/2.png' },
        { name: 'Logo II', thumbnail: '/4.png' },
        { name: 'Logo III', thumbnail: '/3.png' },
        { name: 'Logo IV', thumbnail: '/5.png' },
      ],
    },
  },
  {
    slug: 'biomed-lit-review',
    title: 'Biomedical Literature Review Generator',
    subtitle: 'An n8n workflow that retrieves peer-reviewed literature and drafts format-conformant review articles.',
    category: 'Automation',
    year: '2025',
    role: 'Solo',
    status: 'Completed',
    description:
      'An n8n workflow that ingests biomedical research inputs, retrieves relevant peer-reviewed literature via the PubMed API, structures citation graphs, and generates format-conformant review articles through LLM logic.',
    technologies: ['n8n', 'JavaScript', 'OpenAI API', 'PubMed API'],
    hero: '/itworkflow.png',
    span: 6,
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
