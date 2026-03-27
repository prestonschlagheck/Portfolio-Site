'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Play, Code, X, Link2, Edit, ArrowRight, Plus, Globe, Music, Camera } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';

interface Project {
  title: string;
  description: string;
  technologies: string[];
  timeline: string;
  teamSize: string;
  status: string;
  screenshot?: string;
  video?: string;
  videoEndImage?: string;
  link?: string;
  isWideLayout?: boolean;
  isDoubleHeight?: boolean;
  learningCenters?: { name: string; link: string; thumbnail: string }[];
  marketingMaterials?: { name: string; thumbnail: string; zoomCrop?: boolean; link?: string }[];
  linkedinMaterials?: { name: string; thumbnail: string }[];
  developers?: string[];
}

const DIFFUSE_PROJECT_TITLE = 'Diffuse.Press and SpringFord.Press';

/** Site thumbnail + View All row (same layout as Riggy's) */
const SITE_MARKETING_ROW_PROJECTS = new Set<string>(['Riggys.com', 'CogNodes.com', 'DirectJH.com']);

const projects: Project[] = [
  {
    title: DIFFUSE_PROJECT_TITLE,
    description:
      "Built Diffuse.AI as generative SaaS from recordings, docs, and web inputs to articles via LLMs and CMS. Reached 25,000+ monthly views and profitability in 4 months.",
    technologies: ["Next.js", "React", "TypeScript", "Supabase"],
    timeline: "Ongoing",
    teamSize: "Co-founder & lead engineer",
    status: "Completed",
    isDoubleHeight: true,
    marketingMaterials: [
      { name: "Diffuse.AI", thumbnail: "/Diffuse.AI%20Thumb.png", link: "https://www.diffuse.press/" },
      { name: "Spring-Ford Press", thumbnail: "/SFP%20Thumb.png", link: "https://www.springford.press/" },
    ],
  },
  {
    title: "CogNodes.com",
    description:
      "Developed a conversion-focused sales platform for an AI company to improve lead capture and clarify service value.",
    technologies: ["Next.js", "React", "TypeScript"],
    timeline: "3 months",
    teamSize: "Solo project",
    status: "Completed",
    link: "https://cognodes.com",
    screenshot: "/CogNodes%20Thumb.png",
    isDoubleHeight: true,
    developers: ["/profile-new.png", "/headshot.jpeg"],
    marketingMaterials: [
      { name: "Logo (I)", thumbnail: "/14.png" },
      { name: "Logo (II)", thumbnail: "/15.png" },
      { name: "Logo (III)", thumbnail: "/7.png" },
      { name: "Logo (IV)", thumbnail: "/8.png" },
      { name: "Logo (V)", thumbnail: "/12.png" },
      { name: "Logo (VI)", thumbnail: "/13.png" },
    ],
  },
  {
    title: "DirectJH.com",
    description:
      "Built a corporate website for Direct Journeyline Holdings to showcase its logistics portfolio and strengthen brand visibility.",
    technologies: ["TypeScript", "CSS", "JavaScript"],
    timeline: "3 months",
    teamSize: "Solo project",
    status: "Completed",
    link: "https://www.directjh.com/",
    screenshot: "/DJH%20Thumb.png",
    isDoubleHeight: true,
    marketingMaterials: [
      { name: "Logo (I)", thumbnail: "/2.png" },
      { name: "Logo (II)", thumbnail: "/4.png" },
      { name: "Logo (III)", thumbnail: "/3.png" },
      { name: "Logo (IV)", thumbnail: "/5.png" },
    ],
  },
  {
    title: "Riggys.com",
    description:
      "Redesigned the truck parking platform for Riggys and built marketing materials for driver, partner, and landowner outreach.",
    technologies: ["HTML", "WordPress", "Canva"],
    timeline: "3 months",
    teamSize: "Solo project",
    status: "Completed",
    link: "https://riggys.com/",
    screenshot: "/Riggys%20Thumb.png",
    isDoubleHeight: true,
    marketingMaterials: [
      {
        name: "Flyer (III)",
        thumbnail: "/RiggysMats/Flyer3.png"
      },
      {
        name: "One-Pager (I)",
        thumbnail: "/RiggysMats/Drivers.png",
        zoomCrop: true
      },
      {
        name: "One-Pager (II)",
        thumbnail: "/RiggysMats/LO1P.png",
        zoomCrop: true
      },
      {
        name: "Back of Flyer",
        thumbnail: "/RiggysMats/rearflyer.png"
      }
    ]
  },
  {
    title: "Truckbays.com",
    description:
      "Developed LinkedIn graphics for Truckbays to drive engagement and brand awareness across fleet and parking audiences.",
    technologies: ["Canva", "LinkedIn", "Instagram", "TikTok"],
    timeline: "1 month",
    teamSize: "Solo project",
    status: "Completed",
    link: "https://truckbays.com",
    isDoubleHeight: true,
    linkedinMaterials: [
      {
        name: "Landowners & Developers (I)",
        thumbnail: "/Truckbays Graphics/Landowners, Lot Operators, & Developers.png"
      },
      {
        name: "Landowners & Developers (II)",
        thumbnail: "/Truckbays Graphics/Landowners, Lot Operators, & Developers 2.png"
      },
      {
        name: "Driver Respect",
        thumbnail: "/Truckbays Graphics/Driver Respect.png"
      },
      {
        name: "Drivers",
        thumbnail: "/Truckbays Graphics/Drivers.png"
      },
      {
        name: "Efficiency",
        thumbnail: "/Truckbays Graphics/Efficiency.png"
      },
      {
        name: "Fleet Managers & Brokers",
        thumbnail: "/Truckbays Graphics/Fleet Managers & Brokers.png"
      },
      {
        name: "Partnership",
        thumbnail: "/Truckbays Graphics/Partnership.png"
      },
      {
        name: "Safety",
        thumbnail: "/Truckbays Graphics/Safety.png"
      },
      {
        name: "Scalability",
        thumbnail: "/Truckbays Graphics/Scalability.png"
      },
      {
        name: "Smart Access",
        thumbnail: "/Truckbays Graphics/Smart Access Smarter Options.png"
      }
    ]
  },
  {
    title: "Biomedical Literature Review Generator",
    description: "Workflow transforming research inputs into peer-reviewed articles with LLM logic.",
    technologies: ["n8n", "JavaScript"],
    timeline: "2 months",
    teamSize: "Solo project",
    status: "Completed",
    screenshot: "/itworkflow.png",
  },
  {
    title: "Global Learning Collaborative LCs",
    description:
      "Developed four healthcare education platforms for cardiovascular professionals with interviews, case studies, and modules.",
    technologies: ["Next.js", "React", "TypeScript"],
    timeline: "12 months",
    teamSize: "Solo project",
    status: "Completed",
    isDoubleHeight: true,
    learningCenters: [
      {
        name: "Myasthenia Matters",
        link: "https://myasthenia-lc.vercel.app/",
        thumbnail: "/myathumb.png"
      },
      {
        name: "HCM Education",
        link: "https://reachmd.com/CME/HCMcenter/",
        thumbnail: "/ryththumb.png"
      },
      {
        name: "Lipid Management",
        link: "https://lipid360-lc.vercel.app/",
        thumbnail: "/lipidthumb.png"
      },
      {
        name: "Alzheimer's Disease",
        link: "https://alz-disease-lc.vercel.app/",
        thumbnail: "/alzthumb.png"
      }
    ]
  },
  {
    title: "Acraze Campaign Creative",
    description:
      "Developed social media creative for Acraze to support campaign rollouts and strengthen brand awareness across digital channels.",
    technologies: ["Canva"],
    timeline: "1 month",
    teamSize: "Solo project",
    status: "Completed",
    isDoubleHeight: true,
    marketingMaterials: [
      { name: "Artist Creative", thumbnail: "/acraze1.png" },
      { name: "Venue Creative", thumbnail: "/acraze2.png" },
    ],
  },
];

const TRUCKBAYS_INSTAGRAM_URL = 'https://www.instagram.com/truckbays.llc/';
const TRUCKBAYS_LINKEDIN_URL = 'https://www.linkedin.com/company/truckbays/';
const ACRAZE_CREATIVE_TITLE = 'Acraze Campaign Creative';

function getResourceIconKey(tech: string): string {
  const t = tech.toLowerCase();
  if (t === 'instagram') return 'camera';
  if (t === 'n8n') return 'link2';
  if (t === 'canva') return 'edit';
  if (t === 'linkedin') return 'globe';
  if (t === 'tiktok') return 'music';
  return 'code';
}

const RESOURCE_ICON_ORDER: Record<string, number> = { edit: 0, camera: 1, globe: 2, music: 3, code: 4, link2: 5 };

function sortResourcesForDisplay(techs: string[]): string[] {
  return [...techs].sort((a, b) => {
    const keyA = getResourceIconKey(a);
    const keyB = getResourceIconKey(b);
    if (keyA !== keyB) return (RESOURCE_ICON_ORDER[keyA] ?? 99) - (RESOURCE_ICON_ORDER[keyB] ?? 99);
    return a.localeCompare(b, undefined, { sensitivity: 'base' });
  });
}

const ProjectsSection = () => {
  const [selectedScreenshot, setSelectedScreenshot] = useState<string | null>(null);
  const [videoEnded, setVideoEnded] = useState<{ [key: number]: boolean }>({});
  const [videoProgress, setVideoProgress] = useState<{ [key: number]: number }>({});
  const [selectedMarketingMaterial, setSelectedMarketingMaterial] = useState<string | null>(null);
  const [isBrandCreativeModal, setIsBrandCreativeModal] = useState(false);
  const [showLinkedinLibrary, setShowLinkedinLibrary] = useState(false);
  const [linkedinLibraryData, setLinkedinLibraryData] = useState<{ name: string; thumbnail: string }[]>([]);
  const [showMarketingLibrary, setShowMarketingLibrary] = useState(false);
  const [marketingLibraryTitle, setMarketingLibraryTitle] = useState('Marketing Materials');
  const [marketingLibraryData, setMarketingLibraryData] = useState<{ name: string; thumbnail: string; zoomCrop?: boolean }[]>([]);
  const [showLearningCentersLibrary, setShowLearningCentersLibrary] = useState(false);
  const [learningCentersLibraryData, setLearningCentersLibraryData] = useState<{ name: string; link: string; thumbnail: string }[]>([]);

  const handleModalOpen = (screenshot: string) => {
    setSelectedScreenshot(screenshot);
  };

  return (
    <section id="projects" className="py-12 lg:py-8">
      <div className="section-container">
        
        {/* Using CSS Grid with explicit gaps for guaranteed spacing */}
        <div 
          style={{
            display: 'grid',
            gridTemplateRows: '12px auto 12px auto',
            gap: '8px',
            justifyItems: 'center',
            alignItems: 'center'
          }}
        >
          
          {/* Top Spacer */}
          <div style={{ height: '12px' }}></div>

          {/* Header */}
          <motion.h2 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-4xl lg:text-5xl font-bold text-center mb-12 text-white"
          >
            Projects
          </motion.h2>

          {/* Spacer */}
          <div style={{ height: '12px' }}></div>

          {/* Content - Masonry layout */}
          <div className="flex flex-col gap-6 w-full">
            {/* Wide layout projects first */}
            {projects.filter(p => p.isWideLayout).map((project) => {
              const index = projects.indexOf(project);
              return (
              <motion.div
                key={`wide-${index}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`glass rounded-2xl relative ${(project.status === "Completed" && project.link) || project.screenshot ? 'cursor-pointer' : ''}`}
                style={{ padding: '20px' }}
                onClick={() => {
                  if (project.screenshot) {
                    handleModalOpen(project.screenshot);
                  } else if (project.status === "Completed" && project.link) {
                    window.open(project.link, '_blank', 'noopener,noreferrer');
                  }
                }}
              >
                {/* External Link Arrow */}
                {(project.status === "Completed" && (project.link || project.screenshot)) && (
                  <button
                    className="absolute top-3 right-3 w-7 h-7 bg-[#1a1a1a]/60 hover:bg-[#1a1a1a]/80 rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-110 group z-10"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (project.screenshot) {
                        handleModalOpen(project.screenshot);
                      } else if (project.link) {
                        window.open(project.link, '_blank', 'noopener,noreferrer');
                      }
                    }}
                  >
                    <ExternalLink size={14} className="text-[#a1a1aa] group-hover:text-white" />
                  </button>
                )}
                
                {/* Project Title */}
                <div style={{ marginBottom: '9px' }}>
                  <h3 className="text-2xl font-bold text-white" style={{ marginBottom: '9px' }}>
                    {project.title}
                  </h3>
                </div>

                {/* Wide Layout Content */}
                <div style={{ marginBottom: '9px' }}>
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 md:gap-12">
                    {/* Properties & Resources */}
                    <div className="flex-shrink-0">
                      <h4 className="text-base font-semibold text-white" style={{ marginBottom: '9px' }}>Properties & Resources</h4>
                      <div className="flex flex-wrap items-center gap-2">
                        {/* Completed Badge */}
                        <div className="flex items-center gap-2 bg-transparent border border-[#1a1c1d] rounded-md" style={{ padding: '4px 8px' }}>
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ff962d" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="20,6 9,17 4,12"></polyline>
                          </svg>
                          <span className="text-sm text-[#82868e] font-medium">Completed</span>
                        </div>
                        {sortResourcesForDisplay(project.technologies ?? []).map((tech, techIndex) => (
                          <div key={techIndex} className="flex items-center gap-2 bg-transparent border border-[#1a1c1d] rounded-md" style={{ padding: '4px 8px' }}>
                            <span className="text-sm text-[#82868e]">{tech}</span>
                          </div>
                        ))}
                        {/* Developer */}
                        <div className="flex items-center gap-2" style={{ padding: '4px 8px' }}>
                          <Image
                            src="/profile-new.png"
                            alt="Developer"
                            width={28}
                            height={28}
                            quality={100}
                            priority
                            className="rounded-full grayscale border-2 border-[#1a1c1d]"
                          />
                          <span className="text-sm text-[#82868e] font-medium">1 Developer</span>
                        </div>
                      </div>
                    </div>
                    {/* Results */}
                    <div className="flex-1 min-w-0">
                      <h4 className="text-base font-semibold text-white" style={{ marginBottom: '9px' }}>Results</h4>
                      <p className="text-[#82868e] text-base leading-relaxed text-left">
                        {project.description}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Screenshot */}
                {project.screenshot && (
                  <div className="relative w-full mt-4 rounded-lg overflow-hidden bg-[#1a1c1d]">
                    <Image
                      src={project.screenshot}
                      alt={project.title}
                      width={1920}
                      height={800}
                      quality={100}
                      className="w-full h-auto object-contain"
                    />
                  </div>
                )}
              </motion.div>
              );
            })}
            
            {/* Two flex columns on md+ (even index left, odd index right) */}
            {(() => {
              const leftCol = projects.filter((p, i) => !p.isWideLayout && i % 2 === 0);
              const rightCol = projects.filter((p, i) => !p.isWideLayout && i % 2 === 1);
              const nonWideProjects = projects.filter((p) => !p.isWideLayout);

              const renderCard = (project: Project) => {
                  const index = projects.indexOf(project);
                  return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`glass rounded-2xl relative flex flex-col ${(project.status === "Completed" && project.link) || project.screenshot || SITE_MARKETING_ROW_PROJECTS.has(project.title) || project.title === "Truckbays.com" ? 'cursor-pointer' : ''}`}
                style={{ padding: '20px' }}
                onClick={() => {
                  if (project.screenshot && !SITE_MARKETING_ROW_PROJECTS.has(project.title)) {
                    handleModalOpen(project.screenshot);
                  } else if ((SITE_MARKETING_ROW_PROJECTS.has(project.title) || project.title === "Truckbays.com") && project.link) {
                    window.open(project.link, '_blank', 'noopener,noreferrer');
                  } else if (project.status === "Completed" && project.link && !project.learningCenters && !project.marketingMaterials && !project.linkedinMaterials) {
                    window.open(project.link, '_blank', 'noopener,noreferrer');
                  }
                }}
              >
                {/* External Link Arrow or Screenshot Icon for Projects with links/screenshots */}
                {((project.status === "Completed" && (project.link || project.screenshot))) && !project.learningCenters && (!project.marketingMaterials || SITE_MARKETING_ROW_PROJECTS.has(project.title)) && (!project.linkedinMaterials || project.title === "Truckbays.com") && project.title !== DIFFUSE_PROJECT_TITLE && (
                  <button
                    className="absolute top-3 right-3 w-7 h-7 bg-[#1a1a1a]/60 hover:bg-[#1a1a1a]/80 rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-110 group z-10"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (project.screenshot && !SITE_MARKETING_ROW_PROJECTS.has(project.title)) {
                        handleModalOpen(project.screenshot);
                      } else if (project.link) {
                        window.open(project.link, '_blank', 'noopener,noreferrer');
                      }
                    }}
                  >
                    <ExternalLink size={14} className="text-[#a1a1aa] group-hover:text-white" />
                  </button>
                )}
                
                {/* Project Title */}
                <div style={{ marginBottom: '9px' }}>
                  <h3 className="text-2xl font-bold text-white" style={{ marginBottom: '9px' }}>
                    {project.title}
                  </h3>
                </div>

                {project.isWideLayout ? (
                  <>
                    {/* Wide Layout: Horizontal sections at top, screenshot below */}
                    {/* Top Row: Properties & Resources, Results side by side (Desktop) / Stacked (Mobile) */}
                    <div style={{ marginBottom: '9px' }}>
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 md:gap-12">
                        {/* Properties & Resources */}
                        <div className="flex-shrink-0">
                          <h4 className="text-base font-semibold text-white" style={{ marginBottom: '9px' }}>Properties & Resources</h4>
                          <div className="flex flex-wrap items-center gap-2">
                            {/* Completed Badge */}
                            <div className="flex items-center gap-2 bg-transparent border border-[#1a1c1d] rounded-md" style={{ padding: '4px 8px' }}>
                              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ff962d" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="20,6 9,17 4,12"></polyline>
                              </svg>
                              <span className="text-sm text-[#82868e] font-medium">Completed</span>
                            </div>
                            {/* Technologies */}
                            {sortResourcesForDisplay(project.technologies).map((tech, techIndex) => {
                              const isTruckbaysInstagram = project.title === 'Truckbays.com' && tech.toLowerCase() === 'instagram';
                              const isTruckbaysLinkedIn = project.title === 'Truckbays.com' && tech.toLowerCase() === 'linkedin';
                              const pillContent = (
                                <>
                                  {tech.toLowerCase() === 'n8n' ? (
                                    <Link2 size={14} className="text-[#c087f8]" />
                                  ) : tech.toLowerCase() === 'canva' ? (
                                    <Edit size={14} className="text-[#c087f8]" />
                                  ) : tech.toLowerCase() === 'linkedin' ? (
                                    <Globe size={14} className="text-[#c087f8]" />
                                  ) : tech.toLowerCase() === 'instagram' ? (
                                    <Camera size={14} className="text-[#c087f8]" />
                                  ) : tech.toLowerCase() === 'tiktok' ? (
                                    <Music size={14} className="text-[#c087f8]" />
                                  ) : (
                                    <Code size={14} className="text-[#c087f8]" />
                                  )}
                                  <span className="text-sm text-[#82868e]">{tech}</span>
                                </>
                              );
                              if (isTruckbaysInstagram) {
                                return (
                                  <a
                                    key={techIndex}
                                    href={TRUCKBAYS_INSTAGRAM_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2 bg-[#0f1011] border border-[#1a1c1d] rounded-md hover:border-[#ff962d] transition-colors"
                                    style={{ padding: '4px 8px' }}
                                    onClick={(e) => e.stopPropagation()}
                                  >
                                    {pillContent}
                                  </a>
                                );
                              }
                              if (isTruckbaysLinkedIn) {
                                return (
                                  <a
                                    key={techIndex}
                                    href={TRUCKBAYS_LINKEDIN_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2 bg-[#0f1011] border border-[#1a1c1d] rounded-md hover:border-[#2a2c2d] transition-colors"
                                    style={{ padding: '4px 8px' }}
                                    onClick={(e) => e.stopPropagation()}
                                  >
                                    {pillContent}
                                  </a>
                                );
                              }
                              return (
                                <div
                                  key={techIndex}
                                  className="flex items-center gap-2 bg-[#0f1011] border border-[#1a1c1d] rounded-md"
                                  style={{ padding: '4px 8px' }}
                                >
                                  {pillContent}
                                </div>
                              );
                            })}
                            {/* Developer - on new line on mobile */}
                            <div className="flex items-center gap-2 w-full md:w-auto">
                              <Image
                                src="/profile-new.png"
                                alt="Profile"
                                width={28}
                                height={28}
                                quality={100}
                                priority
                                className="rounded-full grayscale border-2 border-[#1a1c1d]"
                              />
                              <span className="text-sm text-[#82868e]">1 Developer</span>
                            </div>
                          </div>
                        </div>

                        {/* Results */}
                        <div>
                          <h4 className="text-base font-semibold text-white" style={{ marginBottom: '9px' }}>Results</h4>
                          <p className="text-[#82868e] text-base leading-relaxed text-left">
                            {project.description}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Bottom Row: Video/Screenshot spanning full width */}
                    <div className="w-full bg-[#1a1c1d] rounded-lg overflow-hidden relative">
                      <div className="relative">
                        {project.video && (
                          <>
                            <video
                              autoPlay
                              muted
                              playsInline
                              className="w-full h-auto object-contain transition-opacity duration-1000"
                              style={{
                                opacity: videoEnded[index] ? 0 : 1,
                                position: videoEnded[index] ? 'absolute' : 'relative',
                                top: 0,
                                left: 0,
                              }}
                              onEnded={() => setVideoEnded(prev => ({ ...prev, [index]: true }))}
                              onTimeUpdate={(e) => {
                                const video = e.currentTarget;
                                if (video.duration > 0) {
                                  setVideoProgress(prev => ({ ...prev, [index]: (video.currentTime / video.duration) * 100 }));
                                }
                              }}
                            >
                              <source src={project.video} type="video/mp4" />
                              <source src={project.video} type="video/quicktime" />
                            </video>
                            <Image
                              src={project.videoEndImage || project.screenshot || ''}
                              alt={project.title}
                              width={1200}
                              height={600}
                              quality={100}
                              className="w-full h-auto object-contain transition-opacity duration-1000"
                              style={{
                                opacity: videoEnded[index] ? 1 : 0,
                                position: videoEnded[index] ? 'relative' : 'absolute',
                                top: 0,
                                left: 0,
                              }}
                            />
                          </>
                        )}
                        {!project.video && (
                          <div 
                            className={`relative group ${project.screenshot ? 'cursor-pointer' : ''}`}
                            onClick={(e) => {
                              if (project.screenshot) {
                                e.stopPropagation();
                                handleModalOpen(project.screenshot);
                              }
                            }}
                          >
                            <div className={project.screenshot === '/itworkflow.png' ? 'intextive-hover-wrapper' : ''}>
                              <Image
                                src={project.screenshot || ''}
                                alt={project.title}
                                width={1200}
                                height={600}
                                quality={100}
                                className="w-full h-auto object-contain"
                              />
                            </div>
                            {project.screenshot === '/itworkflow.png' && (
                              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-in-out">
                                <div className="flex items-center gap-2 text-white text-lg font-semibold">
                                  <span>Learn More</span>
                                  <ArrowRight size={20} />
                                </div>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                      
                      {/* Progress Bar */}
                      {project.video && (
                        <div className="w-full h-[3px] bg-transparent">
                          <div 
                            className="h-full bg-[#ff962d] transition-all duration-200"
                            style={{
                              width: `${videoProgress[index] || 0}%`,
                              opacity: videoEnded[index] ? 0 : 1,
                              transition: videoEnded[index] ? 'opacity 1s ease-out, width 0.2s linear' : 'width 0.2s linear',
                            }}
                          />
                        </div>
                      )}
                    </div>
                  </>
                ) : (
                  <>
                    {/* Standard Layout - content height only, thumbnails stack directly under Results */}
                    <div className="flex flex-col">
                    {/* Properties Section */}
                    <h4 className="text-base font-semibold text-white" style={{ marginBottom: '9px' }}>Properties</h4>
                    <div className="flex items-center gap-4" style={{ marginBottom: '16px' }}>
                        {project.status === "Completed" ? (
                          <div className="flex items-center gap-2 bg-transparent border border-[#1a1c1d] rounded-md" style={{ padding: '4px 8px' }}>
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ff962d" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <polyline points="20,6 9,17 4,12"></polyline>
                            </svg>
                            <span className="text-sm text-[#82868e] font-medium">
                              {project.title === "Global Learning Collaborative LCs" ? "4 Completed" : SITE_MARKETING_ROW_PROJECTS.has(project.title) ? `${project.marketingMaterials?.length ?? 0} Completed` : project.title === ACRAZE_CREATIVE_TITLE ? "2 Completed" : project.title === "Truckbays.com" ? "10 Completed" : "Completed"}
                            </span>
                          </div>
                        ) : (
                          <div className="flex items-center gap-2 bg-transparent border border-[#1a1c1d] rounded-md" style={{ padding: '4px 8px' }}>
                            <Play size={14} className="text-[#fbbf24]" />
                            <span className="text-sm text-[#82868e] font-medium">In Progress</span>
                          </div>
                        )}
                        <div className="flex items-center gap-2">
                          {project.title === "Riggys.com" ? (
                            <div className="flex items-center relative" style={{ width: '52px', height: '28px' }}>
                              <Image
                                src="/profile-new.png"
                                alt="Profile"
                                width={28}
                                height={28}
                                quality={100}
                                priority
                                className="rounded-full grayscale z-20 relative border-2 border-[#1a1c1d]"
                              />
                              <Image
                                src="/marklancaster.jpeg"
                                alt="Mark Lancaster"
                                width={28}
                                height={28}
                                quality={100}
                                priority
                                className="rounded-full grayscale absolute z-10 border-2 border-[#1a1c1d]"
                                style={{ left: '24px' }}
                              />
                            </div>
                          ) : project.title === "CogNodes.com" ? (
                            <div className="flex items-center relative" style={{ width: '52px', height: '28px' }}>
                              <Image
                                src="/profile-new.png"
                                alt="Profile"
                                width={28}
                                height={28}
                                quality={100}
                                priority
                                className="rounded-full grayscale z-20 relative border-2 border-[#1a1c1d]"
                              />
                              <div className="absolute z-10 border-2 border-[#1a1c1d] rounded-full overflow-hidden" style={{ left: '24px', width: '28px', height: '28px' }}>
                                <Image
                                  src="/headshot.jpeg"
                                  alt="Co-founder"
                                  fill
                                  quality={100}
                                  priority
                                  className="grayscale object-cover"
                                />
                              </div>
                            </div>
                          ) : (
                            <Image
                              src="/profile-new.png"
                              alt="Profile"
                              width={28}
                              height={28}
                              quality={100}
                              priority
                              className="rounded-full grayscale border-2 border-[#1a1c1d]"
                            />
                          )}
                          <span className="text-sm text-[#82868e] font-medium">
                            {project.title === "Riggys.com" || project.title === "CogNodes.com" ? "2 Developers" : "1 Developer"}
                          </span>
                        </div>
                      </div>

                    {/* Resources Section */}
                    <h4 className="text-base font-semibold text-white" style={{ marginBottom: '9px' }}>
                      {project.title === 'Truckbays.com' ? 'Resources & Platforms' : 'Resources'}
                    </h4>
                    <div className="flex flex-wrap gap-2" style={{ marginBottom: '16px' }}>
                        {sortResourcesForDisplay(project.technologies).map((tech, techIndex) => {
                          const isTruckbaysInstagram = project.title === 'Truckbays.com' && tech.toLowerCase() === 'instagram';
                          const isTruckbaysLinkedIn = project.title === 'Truckbays.com' && tech.toLowerCase() === 'linkedin';
                          const pillContent = (
                            <>
                              {tech.toLowerCase() === 'n8n' ? (
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-[#c087f8]">
                                  <circle cx="6" cy="12" r="3" stroke="currentColor" strokeWidth="2" fill="none"/>
                                  <circle cx="18" cy="12" r="3" stroke="currentColor" strokeWidth="2" fill="none"/>
                                  <line x1="9" y1="12" x2="15" y2="12" stroke="currentColor" strokeWidth="2"/>
                                  <circle cx="12" cy="6" r="2" fill="currentColor"/>
                                  <circle cx="12" cy="18" r="2" fill="currentColor"/>
                                  <line x1="12" y1="8" x2="12" y2="10" stroke="currentColor" strokeWidth="1.5"/>
                                  <line x1="12" y1="14" x2="12" y2="16" stroke="currentColor" strokeWidth="1.5"/>
                                </svg>
                              ) : tech.toLowerCase() === 'canva' ? (
                                <Edit size={14} className="text-[#c087f8]" />
                              ) : tech.toLowerCase() === 'linkedin' ? (
                                <Globe size={14} className="text-[#c087f8]" />
                              ) : tech.toLowerCase() === 'instagram' ? (
                                <Camera size={14} className="text-[#c087f8]" />
                              ) : tech.toLowerCase() === 'tiktok' ? (
                                <Music size={14} className="text-[#c087f8]" />
                              ) : (
                                <Code size={14} className="text-[#c087f8]" />
                              )}
                              <span className="text-sm text-[#82868e]">{tech}</span>
                            </>
                          );
                          if (isTruckbaysInstagram) {
                            return (
                              <a
                                key={techIndex}
                                href={TRUCKBAYS_INSTAGRAM_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 bg-[#0f1011] border border-[#1a1c1d] rounded-md hover:border-[#ff962d] transition-colors"
                                style={{ padding: '4px 8px' }}
                                onClick={(e) => e.stopPropagation()}
                              >
                                {pillContent}
                              </a>
                            );
                          }
                          if (isTruckbaysLinkedIn) {
                            return (
                              <a
                                key={techIndex}
                                href={TRUCKBAYS_LINKEDIN_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 bg-[#0f1011] border border-[#1a1c1d] rounded-md hover:border-[#2a2c2d] transition-colors"
                                style={{ padding: '4px 8px' }}
                                onClick={(e) => e.stopPropagation()}
                              >
                                {pillContent}
                              </a>
                            );
                          }
                          return (
                            <div
                              key={techIndex}
                              className="flex items-center gap-2 bg-[#0f1011] border border-[#1a1c1d] rounded-md"
                              style={{ padding: '4px 8px' }}
                            >
                              {pillContent}
                            </div>
                          );
                        })}
                    </div>

                    {/* Results Section */}
                    <h4 className="text-base font-semibold text-white" style={{ marginBottom: '9px' }}>Results</h4>
                    <p className="text-[#82868e] text-base leading-relaxed text-left" style={{ marginBottom: '16px' }}>
                      {project.description}
                    </p>
                    </div>

                    {/* Screenshot for regular projects (same aspect-thumb treatment; modal if no external link) */}
                    {project.screenshot && !project.learningCenters && !project.linkedinMaterials && !project.marketingMaterials && (
                      project.link ? (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block relative w-full rounded-lg overflow-hidden bg-[#0f1011] border border-[#1a1c1d] group cursor-pointer"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <div className="relative w-full aspect-video overflow-hidden bg-[#1a1c1d]">
                            <Image
                              src={project.screenshot}
                              alt={project.title}
                              width={800}
                              height={450}
                              quality={100}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="w-full h-[2px] bg-transparent overflow-hidden">
                            <div 
                              className="h-full bg-[#ff962d] transition-all duration-[2000ms] ease-in-out"
                              style={{ width: '0%' }}
                              ref={(el) => {
                                if (el) {
                                  const parent = el.closest('a');
                                  if (parent) {
                                    parent.addEventListener('mouseenter', () => { el.style.width = '100%'; });
                                    parent.addEventListener('mouseleave', () => { el.style.width = '0%'; });
                                  }
                                }
                              }}
                            />
                          </div>
                          <div style={{ padding: '8px' }} className="text-center">
                            <h4 className="text-sm font-semibold text-white">
                              {project.title === "DirectJH.com" ? (
                                "DJH - Direct Journeyline Holdings"
                              ) : project.title === "CogNodes.com" ? (
                                "CogNodes - Build With Us"
                              ) : project.title === "Riggys.com" ? (
                                "Riggy's - Lots for Truckers"
                              ) : (
                                project.title
                              )}
                            </h4>
                          </div>
                        </a>
                      ) : (
                        <div
                          role="button"
                          tabIndex={0}
                          className="block relative w-full rounded-lg overflow-hidden bg-[#0f1011] border border-[#1a1c1d] group cursor-pointer"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleModalOpen(project.screenshot!);
                          }}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              e.stopPropagation();
                              handleModalOpen(project.screenshot!);
                            }
                          }}
                        >
                          {project.title === "Biomedical Literature Review Generator" ? (
                            <div className="relative w-full bg-[#1a1c1d] flex items-center justify-center px-1 py-2">
                              <Image
                                src={project.screenshot}
                                alt={project.title}
                                width={1200}
                                height={600}
                                quality={100}
                                className="w-full h-auto max-h-[min(320px,70vw)] object-contain"
                              />
                            </div>
                          ) : (
                            <div className="relative w-full aspect-video overflow-hidden bg-[#1a1c1d]">
                              <Image
                                src={project.screenshot}
                                alt={project.title}
                                width={800}
                                height={450}
                                quality={100}
                                className="w-full h-full object-cover"
                              />
                            </div>
                          )}
                          <div className="w-full h-[2px] bg-transparent overflow-hidden">
                            <div 
                              className="h-full bg-[#ff962d] transition-all duration-[2000ms] ease-in-out"
                              style={{ width: '0%' }}
                              ref={(el) => {
                                if (el) {
                                  const parent = el.closest('.group');
                                  if (parent) {
                                    parent.addEventListener('mouseenter', () => { el.style.width = '100%'; });
                                    parent.addEventListener('mouseleave', () => { el.style.width = '0%'; });
                                  }
                                }
                              }}
                            />
                          </div>
                          <div style={{ padding: '8px' }} className="text-center">
                            <h4 className="text-sm font-semibold text-white">
                              {project.title === "DirectJH.com" ? (
                                "DJH - Direct Journeyline Holdings"
                              ) : project.title === "CogNodes.com" ? (
                                "CogNodes - Build With Us"
                              ) : project.title === "Riggys.com" ? (
                                "Riggy's - Lots for Truckers"
                              ) : (
                                project.title
                              )}
                            </h4>
                          </div>
                        </div>
                      )
                    )}
                  </>
                )}

                {/* Learning Centers Thumbnails Section (for GLC Learning Centers) */}
                {project.learningCenters && (
                  <div>
                    <div className="grid grid-cols-2 gap-4">
                      {/* First learning center */}
                      {project.learningCenters.slice(0, 1).map((center, centerIndex) => (
                        <a
                          key={centerIndex}
                          href={center.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex flex-col bg-[#0f1011] border border-[#1a1c1d] rounded-md overflow-hidden transition-all duration-300 group relative"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <div className="w-full aspect-video bg-[#1a1c1d] flex items-center justify-center overflow-hidden">
                            <Image
                              src={center.thumbnail}
                              alt={center.name}
                              width={400}
                              height={225}
                              quality={100}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          {/* Animated orange line */}
                          <div className="w-full h-[2px] bg-transparent overflow-hidden">
                            <div 
                              className="h-full bg-[#ff962d] transition-all duration-[2000ms] ease-in-out"
                              style={{
                                width: '0%',
                                transform: 'translateX(0)',
                              }}
                              ref={(el) => {
                                if (el) {
                                  const parent = el.closest('a');
                                  if (parent) {
                                    parent.addEventListener('mouseenter', () => {
                                      el.style.width = '100%';
                                    });
                                    parent.addEventListener('mouseleave', () => {
                                      el.style.width = '0%';
                                    });
                                  }
                                }
                              }}
                            />
                          </div>
                          <div style={{ padding: '8px' }} className="text-center">
                            <h4 className="text-sm font-semibold text-white md:whitespace-nowrap">
                              {center.name}
                            </h4>
                          </div>
                        </a>
                      ))}
                      {/* 2nd slot: "View All" button with thumbnail previews */}
                      <div
                        className="flex flex-col bg-[#0f1011] border border-[#1a1c1d] rounded-md overflow-hidden transition-all duration-300 group relative cursor-pointer"
                        onClick={(e) => {
                          e.stopPropagation();
                          setLearningCentersLibraryData(project.learningCenters || []);
                          setShowLearningCentersLibrary(true);
                        }}
                      >
                        <div className="w-full aspect-video bg-[#1a1c1d] flex items-center justify-center overflow-hidden relative">
                          {/* 2x2 grid of all 4 thumbnail previews */}
                          <div className="grid grid-cols-2 grid-rows-2 gap-0.5 w-full h-full p-0.5">
                            {project.learningCenters.slice(0, 4).map((center, idx) => (
                              <div key={idx} className="w-full h-full overflow-hidden">
                                <Image
                                  src={center.thumbnail}
                                  alt={center.name}
                                  width={200}
                                  height={113}
                                  quality={80}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                            ))}
                          </div>
                          {/* Plus overlay on hover */}
                          <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <div className="w-12 h-12 rounded-full bg-[#ff962d]/30 flex items-center justify-center">
                              <Plus size={24} className="text-[#ff962d]" />
                            </div>
                          </div>
                        </div>
                        <div style={{ padding: '8px' }} className="text-center">
                          <h4 className="text-sm font-semibold text-white">
                            View All ({project.learningCenters.length})
                          </h4>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Marketing Materials Thumbnails Section (Riggys, Acraze, etc.) */}
                {project.marketingMaterials && (
                  <div>
                    {SITE_MARKETING_ROW_PROJECTS.has(project.title) && project.screenshot && project.link ? (
                      <div className="grid grid-cols-2 gap-4 mt-6 items-start">
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex min-w-0 flex-col bg-[#0f1011] border border-[#1a1c1d] rounded-md overflow-hidden transition-all duration-300 group relative cursor-pointer no-underline text-inherit"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <div className="relative w-full aspect-video overflow-hidden bg-[#1a1c1d]">
                            <Image
                              src={project.screenshot}
                              alt={project.title}
                              width={800}
                              height={450}
                              quality={100}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="w-full h-[2px] bg-transparent overflow-hidden">
                            <div
                              className="h-full bg-[#ff962d] transition-all duration-[2000ms] ease-in-out"
                              style={{ width: '0%' }}
                              ref={(el) => {
                                if (el) {
                                  const parent = el.closest('a');
                                  if (parent) {
                                    parent.addEventListener('mouseenter', () => { el.style.width = '100%'; });
                                    parent.addEventListener('mouseleave', () => { el.style.width = '0%'; });
                                  }
                                }
                              }}
                            />
                          </div>
                          <div style={{ padding: '8px' }} className="text-center">
                            <h4 className="text-sm font-semibold text-white">
                              {project.title === "Riggys.com"
                                ? "Riggy's - Lots for Truckers"
                                : project.title === "CogNodes.com"
                                  ? "CogNodes - Build With Us"
                                  : project.title === "DirectJH.com"
                                    ? "DJH - Direct Journeyline Holdings"
                                    : project.title}
                            </h4>
                          </div>
                        </a>
                        <div
                          className="flex min-w-0 flex-col bg-[#0f1011] border border-[#1a1c1d] rounded-md overflow-hidden transition-all duration-300 group relative cursor-pointer"
                          onClick={(e) => {
                            e.stopPropagation();
                            const isBrandCreative = project.title === 'CogNodes.com' || project.title === 'DirectJH.com';
                            setMarketingLibraryTitle(isBrandCreative ? 'Brand Creative' : 'Marketing Materials');
                            setIsBrandCreativeModal(isBrandCreative);
                            setMarketingLibraryData(project.marketingMaterials || []);
                            setShowMarketingLibrary(true);
                          }}
                        >
                          <div className="relative w-full aspect-video overflow-hidden bg-[#1a1c1d]">
                            <div className="absolute inset-0 grid grid-cols-2 gap-px p-px">
                              {project.marketingMaterials.slice(0, 2).map((material, idx) => (
                                <div key={idx} className="relative min-h-0 min-w-0 overflow-hidden bg-[#4d4d4f]">
                                  <Image
                                    src={material.thumbnail}
                                    alt={material.name}
                                    width={400}
                                    height={225}
                                    quality={90}
                                    className="h-full w-full object-cover object-top"
                                    style={material.zoomCrop ? {
                                      transform: 'scale(1.06)',
                                      transformOrigin: 'top center'
                                    } : undefined}
                                  />
                                </div>
                              ))}
                            </div>
                            <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                              <div className="w-12 h-12 rounded-full bg-[#ff962d]/30 flex items-center justify-center">
                                <Plus size={24} className="text-[#ff962d]" />
                              </div>
                            </div>
                          </div>
                          <div className="w-full h-[2px] bg-transparent overflow-hidden">
                            <div
                              className="h-full bg-[#ff962d] transition-all duration-[2000ms] ease-in-out"
                              style={{ width: '0%' }}
                              ref={(el) => {
                                if (el) {
                                  const parent = el.closest('.group');
                                  if (parent) {
                                    parent.addEventListener('mouseenter', () => { el.style.width = '100%'; });
                                    parent.addEventListener('mouseleave', () => { el.style.width = '0%'; });
                                  }
                                }
                              }}
                            />
                          </div>
                          <div style={{ padding: '8px' }} className="text-center">
                            <h4 className="text-sm font-semibold text-white whitespace-nowrap">
                              View All ({project.marketingMaterials.length})
                            </h4>
                          </div>
                        </div>
                      </div>
                    ) : (
                    <div
                      className={`grid gap-4 ${
                        project.marketingMaterials.length <= 2
                          ? 'grid-cols-2'
                          : 'grid-cols-2 md:grid-cols-3'
                      }`}
                    >
                      {project.marketingMaterials.slice(0, 2).map((material, materialIndex) => {
                        const thumbFullHeight = project.title === ACRAZE_CREATIVE_TITLE || project.title === DIFFUSE_PROJECT_TITLE;
                        const cardClass =
                          "flex flex-col bg-[#0f1011] border border-[#1a1c1d] rounded-md overflow-hidden transition-all duration-300 group relative cursor-pointer";
                        const imageShell = (
                          <>
                            <div
                              className={`w-full bg-[#1a1c1d] flex items-start justify-center ${thumbFullHeight ? '' : 'overflow-hidden'}`}
                              style={thumbFullHeight ? undefined : { height: '220px' }}
                            >
                              <Image
                                src={material.thumbnail}
                                alt={material.name}
                                width={400}
                                height={600}
                                quality={100}
                                className="w-full h-auto object-contain"
                                style={material.zoomCrop ? {
                                  transform: 'scale(1.08)',
                                  transformOrigin: 'top center'
                                } : {}}
                              />
                            </div>
                            <div className="w-full h-[2px] bg-transparent overflow-hidden">
                              <div 
                                className="h-full bg-[#ff962d] transition-all duration-[2000ms] ease-in-out"
                                style={{
                                  width: '0%',
                                  transform: 'translateX(0)',
                                }}
                                ref={(el) => {
                                  if (el) {
                                    const parent = el.closest('.group');
                                    if (parent) {
                                      parent.addEventListener('mouseenter', () => {
                                        el.style.width = '100%';
                                      });
                                      parent.addEventListener('mouseleave', () => {
                                        el.style.width = '0%';
                                      });
                                    }
                                  }
                                }}
                              />
                            </div>
                            <div style={{ padding: '8px' }} className="text-center">
                              <h4 className="text-sm font-semibold text-white whitespace-nowrap">
                                {material.name}
                              </h4>
                            </div>
                          </>
                        );
                        return material.link ? (
                          <a
                            key={materialIndex}
                            href={material.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className={`${cardClass} no-underline text-inherit`}
                          >
                            {imageShell}
                          </a>
                        ) : (
                          <div
                            key={materialIndex}
                            className={cardClass}
                            onClick={(e) => {
                              e.stopPropagation();
                              setIsBrandCreativeModal(false);
                              setSelectedMarketingMaterial(material.thumbnail);
                            }}
                          >
                            {imageShell}
                          </div>
                        );
                      })}
                      {project.marketingMaterials.length > 2 && (
                      <div
                        className="flex flex-col bg-[#0f1011] border border-[#1a1c1d] rounded-md overflow-hidden transition-all duration-300 group relative cursor-pointer"
                        onClick={(e) => {
                          e.stopPropagation();
                          const isBrandCreative = project.title === 'CogNodes.com' || project.title === 'DirectJH.com';
                          setMarketingLibraryTitle(isBrandCreative ? 'Brand Creative' : 'Marketing Materials');
                          setIsBrandCreativeModal(isBrandCreative);
                          setMarketingLibraryData(project.marketingMaterials || []);
                          setShowMarketingLibrary(true);
                        }}
                      >
                        <div className="w-full bg-[#1a1c1d] flex items-center justify-center overflow-hidden relative" style={{ height: '220px' }}>
                          <div className="grid grid-cols-3 grid-rows-2 gap-0.5 w-full h-full p-0.5">
                            {project.marketingMaterials.slice(0, 6).map((material, idx) => (
                              <div key={idx} className="w-full h-full overflow-hidden">
                                <Image
                                  src={material.thumbnail}
                                  alt={material.name}
                                  width={100}
                                  height={150}
                                  quality={80}
                                  className="w-full h-full object-cover object-top"
                                />
                              </div>
                            ))}
                          </div>
                          <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <div className="w-12 h-12 rounded-full bg-[#ff962d]/30 flex items-center justify-center">
                              <Plus size={24} className="text-[#ff962d]" />
                            </div>
                          </div>
                        </div>
                        <div style={{ padding: '8px' }} className="text-center">
                          <h4 className="text-sm font-semibold text-white whitespace-nowrap">
                            View All ({project.marketingMaterials.length})
                          </h4>
                        </div>
                      </div>
                      )}
                    </div>
                    )}
                  </div>
                )}

                {/* LinkedIn Materials Thumbnails Section (for Truckbays) */}
                {project.linkedinMaterials && (
                  <div>
                    <div className="grid grid-cols-2 gap-4">
                      {/* Landowners & Developers (I) only; second column is View All (10) */}
                      {project.linkedinMaterials.slice(0, 1).map((material, materialIndex) => (
                        <div
                          key={materialIndex}
                          className="flex flex-col bg-[#0f1011] border border-[#1a1c1d] rounded-md overflow-hidden transition-all duration-300 group relative cursor-pointer"
                          onClick={(e) => {
                            e.stopPropagation();
                            setIsBrandCreativeModal(false);
                            setSelectedMarketingMaterial(material.thumbnail);
                          }}
                        >
                          <div className="w-full aspect-video bg-[#1a1c1d] flex items-center justify-center overflow-hidden">
                            <Image
                              src={material.thumbnail}
                              alt={material.name}
                              width={400}
                              height={225}
                              quality={100}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          {/* Animated green line */}
                          <div className="w-full h-[2px] bg-transparent overflow-hidden">
                            <div 
                              className="h-full bg-[#ff962d] transition-all duration-[2000ms] ease-in-out"
                              style={{
                                width: '0%',
                                transform: 'translateX(0)',
                              }}
                              ref={(el) => {
                                if (el) {
                                  const parent = el.closest('div.group');
                                  if (parent) {
                                    parent.addEventListener('mouseenter', () => {
                                      el.style.width = '100%';
                                    });
                                    parent.addEventListener('mouseleave', () => {
                                      el.style.width = '0%';
                                    });
                                  }
                                }
                              }}
                            />
                          </div>
                          <div style={{ padding: '8px' }} className="text-center">
                            <h4 className="text-sm font-semibold text-white md:whitespace-nowrap">
                              {material.name}
                            </h4>
                          </div>
                        </div>
                      ))}
                      <div
                        className="flex flex-col bg-[#0f1011] border border-[#1a1c1d] rounded-md overflow-hidden transition-all duration-300 group relative cursor-pointer"
                        onClick={(e) => {
                          e.stopPropagation();
                          setLinkedinLibraryData(project.linkedinMaterials || []);
                          setShowLinkedinLibrary(true);
                        }}
                      >
                        <div className="w-full aspect-video bg-[#1a1c1d] flex items-center justify-center overflow-hidden relative">
                          <div className="grid grid-cols-5 grid-rows-2 gap-0.5 w-full h-full p-0.5">
                            {project.linkedinMaterials.slice(0, 10).map((material, idx) => (
                              <div key={idx} className="w-full h-full overflow-hidden">
                                <Image
                                  src={material.thumbnail}
                                  alt={material.name}
                                  width={100}
                                  height={56}
                                  quality={80}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                            ))}
                          </div>
                          {/* Plus overlay on hover */}
                          <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <div className="w-12 h-12 rounded-full bg-[#ff962d]/30 flex items-center justify-center">
                              <Plus size={24} className="text-[#ff962d]" />
                            </div>
                          </div>
                        </div>
                        {/* Animated green line */}
                        <div className="w-full h-[2px] bg-transparent overflow-hidden">
                          <div 
                            className="h-full bg-[#ff962d] transition-all duration-[2000ms] ease-in-out"
                            style={{
                              width: '0%',
                              transform: 'translateX(0)',
                            }}
                            ref={(el) => {
                              if (el) {
                                const parent = el.closest('div.group');
                                if (parent) {
                                  parent.addEventListener('mouseenter', () => {
                                    el.style.width = '100%';
                                  });
                                  parent.addEventListener('mouseleave', () => {
                                    el.style.width = '0%';
                                  });
                                }
                              }
                            }}
                          />
                        </div>
                        <div style={{ padding: '8px' }} className="text-center">
                          <h4 className="text-sm font-semibold text-white">
                            View All ({project.linkedinMaterials.length})
                          </h4>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
                  );
              };

              return (
                <>
                  <div className="flex flex-col gap-6 w-full md:hidden">
                    {nonWideProjects.map(renderCard)}
                  </div>
                  <div className="hidden md:flex flex-row gap-6 w-full items-start">
                    <div className="flex flex-col gap-6 flex-1 min-w-0">
                      {leftCol.map(renderCard)}
                    </div>
                    <div className="flex flex-col gap-6 flex-1 min-w-0">
                      {rightCol.map(renderCard)}
                    </div>
                  </div>
                </>
              );
            })()}
          </div>

        </div>
      </div>

      {/* Screenshot/Video Modal */}
      <AnimatePresence>
        {selectedScreenshot && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={() => {
              setSelectedScreenshot(null);
            }}
            style={{
              backgroundColor: 'rgba(0, 0, 0, 0.8)',
            }}
          >
            {/* Modal Container */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="glass rounded-2xl relative"
              onClick={(e) => e.stopPropagation()}
              style={{
                padding: '32px',
                maxWidth: '1375px',
                width: '90vw',
              }}
            >
              {/* Close Button */}
              <button
                onClick={() => {
                  setSelectedScreenshot(null);
                }}
                className="absolute top-4 right-4 w-10 h-10 bg-[#1a1a1a]/80 hover:bg-[#1a1a1a] rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-110 z-10"
              >
                <X size={20} className="text-white" />
              </button>

              {/* Video/Screenshot Content */}
              {selectedScreenshot === '/itworkflow.png' ? (
                <>
                  {/* Title */}
                  <h2 className="text-2xl font-bold text-white text-center" style={{ marginBottom: '24px' }}>Biomedical Literature Review Generator</h2>

                  {/* Screenshot */}
                  <div className="w-full bg-[#1a1c1d] rounded-lg overflow-hidden relative" style={{ marginBottom: '24px' }}>
                    <Image
                      src="/itworkflow.png"
                      alt="Biomedical Literature Review Generator Workflow"
                      width={1920}
                      height={1080}
                      className="w-full h-auto object-contain"
                    />
                  </div>

                  {/* Information Container Boxes */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* What It Does - Desktop Only */}
                    <div className="hidden md:block rounded-lg" style={{ padding: '20px', backgroundColor: '#2c2c2c' }}>
                      <h3 className="text-2xl font-bold text-white text-center" style={{ marginBottom: '16px' }}>What It Does</h3>
                      <ul className="space-y-2">
                        <li className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-[#ff962d] rounded-full flex-shrink-0" style={{ marginTop: '6px' }}></div>
                          <p className="text-sm text-[#82868e]">Automates the full journey from source document to finished, reference-ready draft</p>
                        </li>
                        <li className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-[#ff962d] rounded-full flex-shrink-0" style={{ marginTop: '6px' }}></div>
                          <p className="text-sm text-[#82868e]">Reads input and builds PubMed searches</p>
                        </li>
                        <li className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-[#ff962d] rounded-full flex-shrink-0" style={{ marginTop: '6px' }}></div>
                          <p className="text-sm text-[#82868e]">Pulls real evidence from research database</p>
                        </li>
                        <li className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-[#ff962d] rounded-full flex-shrink-0" style={{ marginTop: '6px' }}></div>
                          <p className="text-sm text-[#82868e]">Generates clean, formatted text</p>
                        </li>
                      </ul>
                    </div>

                    {/* How It Works - Always Visible */}
                    <div className="rounded-lg" style={{ padding: '20px', backgroundColor: '#2c2c2c' }}>
                      <h3 className="text-2xl font-bold text-white text-center" style={{ marginBottom: '16px' }}>How It Works</h3>
                      <ul className="space-y-2">
                        <li className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-[#ff962d] rounded-full flex-shrink-0" style={{ marginTop: '6px' }}></div>
                          <p className="text-sm text-[#82868e]"><span className="font-semibold text-white">Upload:</span> File is converted to text</p>
                        </li>
                        <li className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-[#ff962d] rounded-full flex-shrink-0" style={{ marginTop: '6px' }}></div>
                          <p className="text-sm text-[#82868e]"><span className="font-semibold text-white">Search:</span> PubMed API finds relevant studies</p>
                        </li>
                        <li className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-[#ff962d] rounded-full flex-shrink-0" style={{ marginTop: '6px' }}></div>
                          <p className="text-sm text-[#82868e]"><span className="font-semibold text-white">Retrieve:</span> Article metadata is fetched and cleaned</p>
                        </li>
                        <li className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-[#ff962d] rounded-full flex-shrink-0" style={{ marginTop: '6px' }}></div>
                          <p className="text-sm text-[#82868e]"><span className="font-semibold text-white">Merge:</span> Data combines with your guide</p>
                        </li>
                        <li className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-[#ff962d] rounded-full flex-shrink-0" style={{ marginTop: '6px' }}></div>
                          <p className="text-sm text-[#82868e]"><span className="font-semibold text-white">Generate:</span> AI writes citation-ready content</p>
                        </li>
                      </ul>
                    </div>

                    {/* Key Features - Desktop Only */}
                    <div className="hidden md:block rounded-lg" style={{ padding: '20px', backgroundColor: '#2c2c2c' }}>
                      <h3 className="text-2xl font-bold text-white text-center" style={{ marginBottom: '16px' }}>Key Features</h3>
                      <ul className="space-y-2">
                        <li className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-[#ff962d] rounded-full flex-shrink-0" style={{ marginTop: '6px' }}></div>
                          <p className="text-sm text-[#82868e]">End-to-end automation from file to export</p>
                        </li>
                        <li className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-[#ff962d] rounded-full flex-shrink-0" style={{ marginTop: '6px' }}></div>
                          <p className="text-sm text-[#82868e]">Live PubMed data, not static summaries</p>
                        </li>
                        <li className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-[#ff962d] rounded-full flex-shrink-0" style={{ marginTop: '6px' }}></div>
                          <p className="text-sm text-[#82868e]">Structured workflow with traceable data</p>
                        </li>
                        <li className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-[#ff962d] rounded-full flex-shrink-0" style={{ marginTop: '6px' }}></div>
                          <p className="text-sm text-[#82868e]">Human-ready, editable output</p>
                        </li>
                        <li className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-[#ff962d] rounded-full flex-shrink-0" style={{ marginTop: '6px' }}></div>
                          <p className="text-sm text-[#82868e]">Built-in citations and references</p>
                        </li>
                      </ul>
                    </div>
                  </div>
                </>
              ) : (
                /* Regular Screenshot Display */
                <div className="flex items-center justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={selectedScreenshot}
                    alt="Project Screenshot"
                    className="rounded-lg"
                    style={{
                      width: '100%',
                      height: 'auto',
                      maxWidth: '100%',
                      display: 'block',
                    }}
                  />
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>


      {/* Marketing Material Image Modal */}
      <AnimatePresence>
        {selectedMarketingMaterial && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4"
            onClick={() => setSelectedMarketingMaterial(null)}
            style={{
              backgroundColor: 'rgba(0, 0, 0, 0.8)',
            }}
          >
            {/* Modal Container */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className={`${isBrandCreativeModal ? '' : 'glass'} rounded-2xl relative`}
              onClick={(e) => e.stopPropagation()}
              style={{
                backgroundColor: isBrandCreativeModal ? '#4d4d4f' : undefined,
                padding: isBrandCreativeModal ? '20px' : '32px',
                maxWidth: '90vw',
                maxHeight: '90vh',
              }}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedMarketingMaterial(null)}
                className="absolute top-4 right-4 w-10 h-10 bg-[#1a1a1a]/80 hover:bg-[#1a1a1a] rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-110 z-10"
              >
                <X size={20} className="text-white" />
              </button>

              {/* Image Content */}
              <div
                className={`flex items-center justify-center rounded-lg ${isBrandCreativeModal ? 'bg-[#4d4d4f]' : 'bg-[#1a1c1d]'}`}
                style={{ maxHeight: 'calc(90vh - 64px)', padding: isBrandCreativeModal ? '12px' : '0px' }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={selectedMarketingMaterial}
                  alt="Marketing Material"
                  className="rounded-lg"
                  style={{
                    width: 'auto',
                    height: 'auto',
                    maxWidth: '100%',
                    maxHeight: 'calc(90vh - 64px)',
                    display: 'block',
                  }}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* LinkedIn Campaign Library Modal */}
      <AnimatePresence>
        {showLinkedinLibrary && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={() => setShowLinkedinLibrary(false)}
            style={{
              backgroundColor: 'rgba(0, 0, 0, 0.8)',
            }}
          >
            {/* Modal Container */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="glass rounded-2xl relative"
              onClick={(e) => e.stopPropagation()}
              style={{
                padding: '32px',
                maxWidth: '1200px',
                width: '90vw',
                maxHeight: '90vh',
                overflowY: 'auto',
              }}
            >
              {/* Close Button */}
              <button
                onClick={() => setShowLinkedinLibrary(false)}
                className="absolute top-4 right-4 w-10 h-10 bg-[#1a1a1a]/80 hover:bg-[#1a1a1a] rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-110 z-10"
              >
                <X size={20} className="text-white" />
              </button>

              {/* Title */}
              <h2 className="text-2xl font-bold text-white text-center" style={{ marginBottom: '24px' }}>
                LinkedIn Campaign Graphics
              </h2>

              {/* Grid of all materials - 5 across, 2 down */}
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {linkedinLibraryData.map((material, materialIndex) => (
                  <div
                    key={materialIndex}
                    className="flex flex-col bg-[#0f1011] border border-[#1a1c1d] rounded-md overflow-hidden transition-all duration-300 group relative cursor-pointer"
                    onClick={() => {
                      setIsBrandCreativeModal(false);
                      setSelectedMarketingMaterial(material.thumbnail);
                    }}
                  >
                    <div className="w-full aspect-video bg-[#1a1c1d] flex items-center justify-center overflow-hidden">
                      <Image
                        src={material.thumbnail}
                        alt={material.name}
                        width={400}
                        height={225}
                        quality={100}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    {/* Animated green line */}
                    <div className="w-full h-[2px] bg-transparent overflow-hidden">
                      <div 
                        className="h-full bg-[#ff962d] transition-all duration-[2000ms] ease-in-out"
                        style={{
                          width: '0%',
                          transform: 'translateX(0)',
                        }}
                        ref={(el) => {
                          if (el) {
                            const parent = el.closest('div.group');
                            if (parent) {
                              parent.addEventListener('mouseenter', () => {
                                el.style.width = '100%';
                              });
                              parent.addEventListener('mouseleave', () => {
                                el.style.width = '0%';
                              });
                            }
                          }
                        }}
                      />
                    </div>
                    <div style={{ padding: '10px' }} className="text-center">
                      <h4 className="text-sm font-semibold text-white">
                        {material.name}
                      </h4>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Marketing Materials Library Modal (for Riggy's) */}
      <AnimatePresence>
        {showMarketingLibrary && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={() => setShowMarketingLibrary(false)}
            style={{
              backgroundColor: 'rgba(0, 0, 0, 0.8)',
            }}
          >
            {/* Modal Container */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="glass rounded-2xl relative"
              onClick={(e) => e.stopPropagation()}
              style={{
                padding: '32px',
                maxWidth: '1200px',
                width: '90vw',
                maxHeight: '90vh',
                overflowY: 'auto',
              }}
            >
              {/* Close Button */}
              <button
                onClick={() => setShowMarketingLibrary(false)}
                className="absolute top-4 right-4 w-10 h-10 bg-[#1a1a1a]/80 hover:bg-[#1a1a1a] rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-110 z-10"
              >
                <X size={20} className="text-white" />
              </button>

              {/* Title */}
              <h2 className="text-2xl font-bold text-white text-center" style={{ marginBottom: '24px' }}>
                {marketingLibraryTitle}
              </h2>

              {/* Grid: four columns; images use natural full height */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {marketingLibraryData.map((material, materialIndex) => (
                  <div
                    key={materialIndex}
                    className="flex min-w-0 flex-col bg-[#0f1011] border border-[#1a1c1d] rounded-md overflow-hidden transition-all duration-300 group relative cursor-pointer"
                    onClick={() => {
                      setIsBrandCreativeModal(marketingLibraryTitle === 'Brand Creative');
                      setSelectedMarketingMaterial(material.thumbnail);
                    }}
                  >
                    <div className={`w-full flex items-start justify-center p-3 ${isBrandCreativeModal ? 'bg-[#4d4d4f]' : 'bg-[#1a1c1d]'}`}>
                      <Image
                        src={material.thumbnail}
                        alt={material.name}
                        width={400}
                        height={600}
                        quality={100}
                        className="h-auto w-full object-contain"
                        sizes="(max-width: 1024px) 45vw, 22vw"
                        style={material.zoomCrop ? {
                          transform: 'scale(1.08)',
                          transformOrigin: 'top center'
                        } : {}}
                      />
                    </div>
                    {/* Animated orange line */}
                    <div className="w-full h-[2px] bg-transparent overflow-hidden">
                      <div 
                        className="h-full bg-[#ff962d] transition-all duration-[2000ms] ease-in-out"
                        style={{
                          width: '0%',
                          transform: 'translateX(0)',
                        }}
                        ref={(el) => {
                          if (el) {
                            const parent = el.closest('div.group');
                            if (parent) {
                              parent.addEventListener('mouseenter', () => {
                                el.style.width = '100%';
                              });
                              parent.addEventListener('mouseleave', () => {
                                el.style.width = '0%';
                              });
                            }
                          }
                        }}
                      />
                    </div>
                    <div style={{ padding: '10px' }} className="text-center">
                      <h4 className="text-sm font-semibold text-white">
                        {material.name}
                      </h4>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Learning Centers Library Modal */}
      <AnimatePresence>
        {showLearningCentersLibrary && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={() => setShowLearningCentersLibrary(false)}
            style={{
              backgroundColor: 'rgba(0, 0, 0, 0.8)',
            }}
          >
            {/* Modal Container */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="glass rounded-2xl relative"
              onClick={(e) => e.stopPropagation()}
              style={{
                padding: '32px',
                maxWidth: '1200px',
                width: '90vw',
                maxHeight: '90vh',
                overflowY: 'auto',
              }}
            >
              {/* Close Button */}
              <button
                onClick={() => setShowLearningCentersLibrary(false)}
                className="absolute top-4 right-4 w-10 h-10 bg-[#1a1a1a]/80 hover:bg-[#1a1a1a] rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-110 z-10"
              >
                <X size={20} className="text-white" />
              </button>

              {/* Title */}
              <h2 className="text-2xl font-bold text-white text-center" style={{ marginBottom: '24px' }}>
                Learning Centers
              </h2>

              {/* Grid of all learning centers - centered 4 items */}
              <div className="flex flex-wrap justify-center gap-4">
                {learningCentersLibraryData.map((center, centerIndex) => (
                  <a
                    key={centerIndex}
                    href={center.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col bg-[#0f1011] border border-[#1a1c1d] rounded-md overflow-hidden transition-all duration-300 group relative w-[calc(50%-8px)] md:w-[calc(25%-12px)]"
                  >
                    <div className="w-full aspect-video bg-[#1a1c1d] flex items-center justify-center overflow-hidden">
                      <Image
                        src={center.thumbnail}
                        alt={center.name}
                        width={400}
                        height={225}
                        quality={100}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    {/* Animated orange line */}
                    <div className="w-full h-[2px] bg-transparent overflow-hidden">
                      <div 
                        className="h-full bg-[#ff962d] transition-all duration-[2000ms] ease-in-out"
                        style={{
                          width: '0%',
                          transform: 'translateX(0)',
                        }}
                        ref={(el) => {
                          if (el) {
                            const parent = el.closest('a');
                            if (parent) {
                              parent.addEventListener('mouseenter', () => {
                                el.style.width = '100%';
                              });
                              parent.addEventListener('mouseleave', () => {
                                el.style.width = '0%';
                              });
                            }
                          }
                        }}
                      />
                    </div>
                    <div style={{ padding: '10px' }} className="text-center">
                      <h4 className="text-sm font-semibold text-white">
                        {center.name}
                      </h4>
                    </div>
                  </a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default ProjectsSection;
