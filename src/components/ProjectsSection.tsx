'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Play, Code, X, Link2, AlertTriangle, Edit } from 'lucide-react';
import Image from 'next/image';
import { useState, useRef } from 'react';

const projects = [
  {
    title: "Intextive Generator",
    description: "Workflow transforming research inputs into peer-reviewed articles with LLM logic.",
    technologies: ["n8n", "JavaScript"],
    timeline: "2 months",
    teamSize: "Solo project",
    status: "Completed",
    screenshot: "/intextiveworkflow.png",
    video: "/logos/workflowrecording.mov",
    videoEndImage: "/logos/workflowimage.png",
    isWideLayout: true
  },
  {
    title: "DirectJH.com",
    description: "Built a corporate website showcasing Direct Journeyline Holdings' trucking logistics divisions, improving brand visibility and client engagement.",
    technologies: ["TypeScript", "CSS", "JavaScript"],
    timeline: "3 months",
    teamSize: "Solo project",
    status: "Completed",
    link: "https://www.directjh.com/"
  },
  {
    title: "Global Learning Collaborative LCs",
    description: "Developed comprehensive healthcare education platforms featuring expert interviews, interactive case studies, and medical training modules for cardiovascular professionals.",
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
        name: "Rhythm & Remodeling",
        link: "https://hcmlc.vercel.app/",
        thumbnail: "/ryththumb.png"
      },
      {
        name: "Lipid 360",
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
    title: "Riggy's Truck Parking Portfolio",
    description: "Redesigned truck parking platform and created comprehensive marketing materials for client outreach.",
    technologies: ["HTML", "WordPress", "Canva"],
    timeline: "3 months",
    teamSize: "Solo project",
    status: "Completed",
    link: "https://riggys.com/",
    isDoubleHeight: true,
    marketingMaterials: [
      {
        name: "Flyer (I)",
        thumbnail: "/RiggysMats/Flyer1.png"
      },
      {
        name: "Flyer (II)",
        thumbnail: "/RiggysMats/Flyer2.png"
      },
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
    title: "CogNodes Website",
    description: "Developed a conversion-focused sales platform for an AI automation company with optimized pages that increased lead conversion rates.",
    technologies: ["Next.js", "React", "TypeScript"],
    timeline: "3 months",
    teamSize: "Solo project",
    status: "Completed",
    link: "https://cognodes.vercel.app/"
  },
  {
    title: "TIANS Website",
    description: "Designed a modern platform for Trinity Institute for Applied Neuroscience and Spirituality, enhancing digital presence and research accessibility.",
    technologies: ["HTML", "Wix"],
    timeline: "3 months",
    teamSize: "Solo project",
    status: "Completed",
    link: "https://www.centerintegrativeresearch.net/"
  },
  {
    title: "G.AI.NS Investment Advisor",
    description: "Developing an AI-powered financial dashboard with real-time investment recommendations using OpenAI integration for enhanced decision-making.",
    technologies: ["Next.js", "React", "OpenAI API", "Anthropic API"],
    timeline: "4 months",
    teamSize: "Solo project",
    status: "In Progress",
    link: "https://gainsinvest.com"
  },
];

const ProjectsSection = () => {
  const [selectedScreenshot, setSelectedScreenshot] = useState<string | null>(null);
  const [videoEnded, setVideoEnded] = useState<{ [key: number]: boolean }>({});
  const [videoProgress, setVideoProgress] = useState<{ [key: number]: number }>({});
  const [modalVideoEnded, setModalVideoEnded] = useState(false);
  const [modalVideoProgress, setModalVideoProgress] = useState(0);
  const [showGainsWarning, setShowGainsWarning] = useState(false);
  const [selectedMarketingMaterial, setSelectedMarketingMaterial] = useState<string | null>(null);
  const modalVideoRef = useRef<HTMLVideoElement>(null);

  const handleModalOpen = (screenshot: string) => {
    setSelectedScreenshot(screenshot);
    setModalVideoEnded(false);
    setModalVideoProgress(0);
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

          {/* Content */}
          <div className="grid gap-6 md:grid-cols-2 w-full" style={{ gridAutoRows: 'auto' }}>
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`glass rounded-2xl relative ${(project.status === "Completed" && project.link) || project.screenshot || project.title === "G.AI.NS Investment Advisor" ? 'cursor-pointer' : ''} ${project.isDoubleHeight ? 'md:row-span-2' : ''} ${project.isWideLayout ? 'md:col-span-2' : ''}`}
                style={{ padding: '20px' }}
                onClick={() => {
                  if (project.screenshot) {
                    handleModalOpen(project.screenshot);
                  } else if (project.title === "G.AI.NS Investment Advisor") {
                    setShowGainsWarning(true);
                  } else if (project.status === "Completed" && project.link && !project.learningCenters && !project.marketingMaterials) {
                    window.open(project.link, '_blank', 'noopener,noreferrer');
                  }
                }}
              >
                {/* External Link Arrow or Screenshot Icon for Projects with links/screenshots */}
                {((project.status === "Completed" && (project.link || project.screenshot)) || project.title === "G.AI.NS Investment Advisor") && !project.learningCenters && (!project.marketingMaterials || project.title === "Riggy's Truck Parking Portfolio") && (
                  <button
                    className="absolute top-3 right-3 w-7 h-7 bg-[#1a1a1a]/60 hover:bg-[#1a1a1a]/80 rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-110 group z-10"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (project.screenshot) {
                        handleModalOpen(project.screenshot);
                      } else if (project.title === "G.AI.NS Investment Advisor") {
                        setShowGainsWarning(true);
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
                    {project.title === "Riggy's Truck Parking Portfolio" ? (
                      <>
                        Riggy's Truck Parking <span className="md:inline block">Portfolio</span>
                      </>
                    ) : (
                      project.title
                    )}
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
                              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#68cd58" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="20,6 9,17 4,12"></polyline>
                              </svg>
                              <span className="text-sm text-[#82868e] font-medium">Completed</span>
                            </div>
                            {/* Technologies */}
                            {project.technologies.map((tech, techIndex) => (
                              <div
                                key={techIndex}
                                className="flex items-center gap-2 bg-[#0f1011] border border-[#1a1c1d] rounded-md"
                                style={{ padding: '4px 8px' }}
                              >
                                {tech.toLowerCase() === 'n8n' ? (
                                  <Link2 size={14} className="text-[#68cd58]" />
                                ) : (
                                  <Code size={14} className="text-[#68cd58]" />
                                )}
                                <span className="text-sm text-[#82868e]">{tech}</span>
                              </div>
                            ))}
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
                          <div className="flex items-start md:items-center gap-3">
                            <div className="w-1.5 h-1.5 bg-[#68cd58] rounded-full flex-shrink-0" style={{ marginTop: '6px' }}></div>
                            <p className="text-sm text-[#82868e] leading-relaxed">
                              {project.description}
                            </p>
                          </div>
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
                              src={project.videoEndImage || project.screenshot}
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
                          <Image
                            src={project.screenshot}
                            alt={project.title}
                            width={1200}
                            height={600}
                            quality={100}
                            className="w-full h-auto object-contain"
                          />
                        )}
                      </div>
                      
                      {/* Progress Bar */}
                      {project.video && (
                        <div className="w-full h-[3px] bg-transparent">
                          <div 
                            className="h-full bg-[#68cd58] transition-all duration-200"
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
                    {/* Standard Layout */}
                    {/* Properties Section */}
                    <div style={{ marginBottom: '9px' }}>
                      <h4 className="text-base font-semibold text-white" style={{ marginBottom: '9px' }}>Properties</h4>
                      <div className="flex items-center gap-4">
                        {project.status === "Completed" ? (
                          <div className="flex items-center gap-2 bg-transparent border border-[#1a1c1d] rounded-md" style={{ padding: '4px 8px' }}>
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#68cd58" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <polyline points="20,6 9,17 4,12"></polyline>
                            </svg>
                            <span className="text-sm text-[#82868e] font-medium">
                              {project.title === "Global Learning Collaborative LCs" ? "4 Completed" : project.title === "Riggy's Truck Parking Portfolio" ? "7 Completed" : "Completed"}
                            </span>
                          </div>
                        ) : (
                          <div className="flex items-center gap-2 bg-transparent border border-[#1a1c1d] rounded-md" style={{ padding: '4px 8px' }}>
                            <Play size={14} className="text-[#fbbf24]" />
                            <span className="text-sm text-[#82868e] font-medium">In Progress</span>
                          </div>
                        )}
                        <div className="flex items-center gap-2">
                          {project.title === "Riggy's Truck Parking Portfolio" ? (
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
                          <span className="text-sm text-[#82868e]">
                            {project.title === "Riggy's Truck Parking Portfolio" ? "2 Developers" : "1 Developer"}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Resources Section */}
                    <div style={{ marginBottom: '9px' }}>
                      <h4 className="text-base font-semibold text-white" style={{ marginBottom: '9px' }}>Resources</h4>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech, techIndex) => (
                          <div
                            key={techIndex}
                            className="flex items-center gap-2 bg-[#0f1011] border border-[#1a1c1d] rounded-md"
                            style={{ padding: '4px 8px' }}
                          >
                            {tech.toLowerCase() === 'n8n' ? (
                              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-[#68cd58]">
                                <circle cx="6" cy="12" r="3" stroke="currentColor" strokeWidth="2" fill="none"/>
                                <circle cx="18" cy="12" r="3" stroke="currentColor" strokeWidth="2" fill="none"/>
                                <line x1="9" y1="12" x2="15" y2="12" stroke="currentColor" strokeWidth="2"/>
                                <circle cx="12" cy="6" r="2" fill="currentColor"/>
                                <circle cx="12" cy="18" r="2" fill="currentColor"/>
                                <line x1="12" y1="8" x2="12" y2="10" stroke="currentColor" strokeWidth="1.5"/>
                                <line x1="12" y1="14" x2="12" y2="16" stroke="currentColor" strokeWidth="1.5"/>
                              </svg>
                            ) : tech.toLowerCase() === 'canva' ? (
                              <Edit size={14} className="text-[#68cd58]" />
                            ) : (
                              <Code size={14} className="text-[#68cd58]" />
                            )}
                            <span className="text-sm text-[#82868e]">{tech}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Results Section */}
                    <div style={{ marginBottom: '9px' }}>
                      <h4 className="text-base font-semibold text-white" style={{ marginBottom: '9px' }}>Results</h4>
                      <div className="flex items-start gap-3">
                        <div className="w-1.5 h-1.5 bg-[#68cd58] rounded-full flex-shrink-0" style={{ marginTop: '8px' }}></div>
                        <p className="text-sm text-[#82868e] leading-relaxed">
                          {project.description}
                        </p>
                      </div>
                    </div>
                  </>
                )}

                {/* Learning Centers Thumbnails Section (for GLC Learning Centers) */}
                {project.learningCenters && (
                  <div style={{ marginTop: '20px' }}>
                    <div className="grid grid-cols-2 gap-4">
                      {project.learningCenters.map((center, centerIndex) => (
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
                          {/* Animated green line */}
                          <div className="w-full h-[2px] bg-transparent overflow-hidden">
                            <div 
                              className="h-full bg-[#68cd58] transition-all duration-[2000ms] ease-in-out"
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
                          <div style={{ padding: '12px' }} className="text-center">
                            <h4 className="text-base font-semibold text-white md:whitespace-nowrap">
                              {center.name === "Lipid 360" ? (
                                <>
                                  Lipid<br className="md:hidden" /> 360
                                </>
                              ) : (
                                center.name
                              )}
                            </h4>
                          </div>
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                {/* Marketing Materials Thumbnails Section (for Riggy's) */}
                {project.marketingMaterials && (
                  <div style={{ marginTop: '20px' }}>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {project.marketingMaterials.map((material, materialIndex) => (
                        <div
                          key={materialIndex}
                          className="flex flex-col bg-[#0f1011] border border-[#1a1c1d] rounded-md overflow-hidden transition-all duration-300 group relative cursor-pointer"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedMarketingMaterial(material.thumbnail);
                          }}
                        >
                          <div className="w-full bg-[#1a1c1d] flex items-start justify-center overflow-hidden" style={{ height: '220px' }}>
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
                          {/* Animated green line */}
                          <div className="w-full h-[2px] bg-transparent overflow-hidden">
                            <div 
                              className="h-full bg-[#68cd58] transition-all duration-[2000ms] ease-in-out"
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
                            <h4 className="text-sm font-semibold text-white whitespace-nowrap">
                              {material.name}
                            </h4>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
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
              setModalVideoEnded(false);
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
                  setModalVideoEnded(false);
                }}
                className="absolute top-4 right-4 w-10 h-10 bg-[#1a1a1a]/80 hover:bg-[#1a1a1a] rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-110 z-10"
              >
                <X size={20} className="text-white" />
              </button>

              {/* Video/Screenshot Content */}
              {selectedScreenshot === '/intextiveworkflow.png' ? (
                <>
                  {/* Title */}
                  <h2 className="text-2xl font-bold text-white text-center" style={{ marginBottom: '24px' }}>Intextive Generator</h2>

                  {/* Video with fade to image */}
                  <div className="w-full bg-[#1a1c1d] rounded-lg overflow-hidden relative" style={{ marginBottom: '24px' }}>
                    <div className="relative group/video">
                      <video
                        ref={modalVideoRef}
                        autoPlay
                        muted
                        playsInline
                        className="w-full h-auto object-contain transition-opacity duration-1000"
                        style={{
                          opacity: modalVideoEnded ? 0 : 1,
                          position: modalVideoEnded ? 'absolute' : 'relative',
                          top: 0,
                          left: 0,
                        }}
                        onEnded={() => setModalVideoEnded(true)}
                        onTimeUpdate={(e) => {
                          const video = e.currentTarget;
                          if (video.duration > 0) {
                            setModalVideoProgress((video.currentTime / video.duration) * 100);
                          }
                        }}
                      >
                        <source src="/logos/workflowrecording.mov" type="video/quicktime" />
                        <source src="/logos/workflowrecording.mov" type="video/mp4" />
                      </video>
                      <div
                        className="relative cursor-pointer"
                        style={{
                          opacity: modalVideoEnded ? 1 : 0,
                          position: modalVideoEnded ? 'relative' : 'absolute',
                          top: 0,
                          left: 0,
                          width: '100%',
                        }}
                      >
                        <img
                          src="/logos/workflowimage.png"
                          alt="Workflow"
                          className="w-full h-auto object-contain transition-all duration-300 group-hover/video:brightness-50"
                        />
                        {/* Replay Overlay */}
                        {modalVideoEnded && (
                          <div 
                            className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/video:opacity-100 transition-opacity duration-300"
                            onClick={(e) => {
                              e.stopPropagation();
                              setModalVideoEnded(false);
                              setModalVideoProgress(0);
                              if (modalVideoRef.current) {
                                modalVideoRef.current.currentTime = 0;
                                modalVideoRef.current.play();
                              }
                            }}
                          >
                            <div className="relative flex items-center gap-2 text-white group-hover/video:text-[#68cd58] transition-colors duration-300">
                              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"></path>
                                <path d="M21 3v5h-5"></path>
                                <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"></path>
                                <path d="M3 21v-5h5"></path>
                              </svg>
                              <span className="text-lg font-semibold">Replay</span>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                    
                    {/* Progress Bar */}
                    <div className="w-full h-[3px] bg-transparent">
                      <div 
                        className="h-full bg-[#68cd58] transition-all duration-200"
                        style={{
                          width: `${modalVideoProgress}%`,
                          opacity: modalVideoEnded ? 0 : 1,
                          transition: modalVideoEnded ? 'opacity 1s ease-out, width 0.2s linear' : 'width 0.2s linear',
                        }}
                      />
                    </div>
                  </div>

                  {/* Information Container Boxes */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* What It Does - Desktop Only */}
                    <div className="hidden md:block rounded-lg" style={{ padding: '20px', backgroundColor: '#2c2c2c' }}>
                      <h3 className="text-2xl font-bold text-white text-center" style={{ marginBottom: '16px' }}>What It Does</h3>
                      <ul className="space-y-2">
                        <li className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-[#68cd58] rounded-full flex-shrink-0" style={{ marginTop: '6px' }}></div>
                          <p className="text-sm text-[#82868e]">Automates the full journey from source document to finished, reference-ready draft</p>
                        </li>
                        <li className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-[#68cd58] rounded-full flex-shrink-0" style={{ marginTop: '6px' }}></div>
                          <p className="text-sm text-[#82868e]">Reads input and builds PubMed searches</p>
                        </li>
                        <li className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-[#68cd58] rounded-full flex-shrink-0" style={{ marginTop: '6px' }}></div>
                          <p className="text-sm text-[#82868e]">Pulls real evidence from research database</p>
                        </li>
                        <li className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-[#68cd58] rounded-full flex-shrink-0" style={{ marginTop: '6px' }}></div>
                          <p className="text-sm text-[#82868e]">Generates clean, formatted text</p>
                        </li>
                      </ul>
                    </div>

                    {/* How It Works - Always Visible */}
                    <div className="rounded-lg" style={{ padding: '20px', backgroundColor: '#2c2c2c' }}>
                      <h3 className="text-2xl font-bold text-white text-center" style={{ marginBottom: '16px' }}>How It Works</h3>
                      <ul className="space-y-2">
                        <li className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-[#68cd58] rounded-full flex-shrink-0" style={{ marginTop: '6px' }}></div>
                          <p className="text-sm text-[#82868e]"><span className="font-semibold text-white">Upload:</span> File is converted to text</p>
                        </li>
                        <li className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-[#68cd58] rounded-full flex-shrink-0" style={{ marginTop: '6px' }}></div>
                          <p className="text-sm text-[#82868e]"><span className="font-semibold text-white">Search:</span> PubMed API finds relevant studies</p>
                        </li>
                        <li className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-[#68cd58] rounded-full flex-shrink-0" style={{ marginTop: '6px' }}></div>
                          <p className="text-sm text-[#82868e]"><span className="font-semibold text-white">Retrieve:</span> Article metadata is fetched and cleaned</p>
                        </li>
                        <li className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-[#68cd58] rounded-full flex-shrink-0" style={{ marginTop: '6px' }}></div>
                          <p className="text-sm text-[#82868e]"><span className="font-semibold text-white">Merge:</span> Data combines with your guide</p>
                        </li>
                        <li className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-[#68cd58] rounded-full flex-shrink-0" style={{ marginTop: '6px' }}></div>
                          <p className="text-sm text-[#82868e]"><span className="font-semibold text-white">Generate:</span> AI writes citation-ready content</p>
                        </li>
                      </ul>
                    </div>

                    {/* Key Features - Desktop Only */}
                    <div className="hidden md:block rounded-lg" style={{ padding: '20px', backgroundColor: '#2c2c2c' }}>
                      <h3 className="text-2xl font-bold text-white text-center" style={{ marginBottom: '16px' }}>Key Features</h3>
                      <ul className="space-y-2">
                        <li className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-[#68cd58] rounded-full flex-shrink-0" style={{ marginTop: '6px' }}></div>
                          <p className="text-sm text-[#82868e]">End-to-end automation from file to export</p>
                        </li>
                        <li className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-[#68cd58] rounded-full flex-shrink-0" style={{ marginTop: '6px' }}></div>
                          <p className="text-sm text-[#82868e]">Live PubMed data, not static summaries</p>
                        </li>
                        <li className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-[#68cd58] rounded-full flex-shrink-0" style={{ marginTop: '6px' }}></div>
                          <p className="text-sm text-[#82868e]">Structured workflow with traceable data</p>
                        </li>
                        <li className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-[#68cd58] rounded-full flex-shrink-0" style={{ marginTop: '6px' }}></div>
                          <p className="text-sm text-[#82868e]">Human-ready, editable output</p>
                        </li>
                        <li className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-[#68cd58] rounded-full flex-shrink-0" style={{ marginTop: '6px' }}></div>
                          <p className="text-sm text-[#82868e]">Built-in citations and references</p>
                        </li>
                      </ul>
                    </div>
                  </div>
                </>
              ) : (
                /* Regular Screenshot Display */
                <div className="flex items-center justify-center">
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

      {/* G.AI.NS Warning Modal */}
      <AnimatePresence>
        {showGainsWarning && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={() => setShowGainsWarning(false)}
            style={{
              backgroundColor: 'rgba(0, 0, 0, 0.8)',
            }}
          >
            {/* Warning Modal Container */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="rounded-2xl relative border border-[#fbbf24]/30"
              onClick={(e) => e.stopPropagation()}
              style={{
                padding: '32px',
                maxWidth: '500px',
                width: '90vw',
                backgroundColor: 'rgba(251, 191, 36, 0.15)',
                backdropFilter: 'blur(12px)',
              }}
            >
              {/* Close Button */}
              <button
                onClick={() => setShowGainsWarning(false)}
                className="absolute top-4 right-4 w-8 h-8 bg-[#1a1a1a]/80 hover:bg-[#1a1a1a] rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-110 z-10"
              >
                <X size={16} className="text-white" />
              </button>

              {/* Warning Content */}
              <div className="text-center">
                {/* Caution Icon */}
                <div className="flex justify-center" style={{ marginBottom: '20px' }}>
                  <AlertTriangle size={52} className="text-[#fbbf24]" />
                </div>
                
                <h3 className="text-xl font-bold text-white" style={{ marginBottom: '20px' }}>Project In Progress</h3>
                <p className="text-sm text-[#e5e5e5] leading-relaxed" style={{ marginBottom: '28px' }}>
                  This project is still in development and may not provide full functionality. Are you sure you want to proceed?
                </p>
                
                {/* Action Buttons */}
                <div className="flex gap-4 justify-center">
                  <button
                    onClick={() => setShowGainsWarning(false)}
                    className="bg-[#1a1a1a]/80 hover:bg-[#1a1a1a] rounded-lg transition-all duration-200 hover:scale-105"
                    style={{ padding: '10px 20px' }}
                  >
                    <span className="text-sm text-white font-medium">Cancel</span>
                  </button>
                  <button
                    onClick={() => {
                      setShowGainsWarning(false);
                      window.open('https://gainsinvest.com', '_blank', 'noopener,noreferrer');
                    }}
                    className="bg-[#1a1a1a]/80 hover:bg-[#1a1a1a] rounded-lg transition-all duration-200 hover:scale-105 flex items-center gap-2"
                    style={{ padding: '10px 20px' }}
                  >
                    <ExternalLink size={14} className="text-white" />
                    <span className="text-sm text-white font-medium">Continue Anyway</span>
                  </button>
                </div>
              </div>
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
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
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
              className="glass rounded-2xl relative"
              onClick={(e) => e.stopPropagation()}
              style={{
                padding: '32px',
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
              <div className="flex items-center justify-center" style={{ maxHeight: 'calc(90vh - 64px)' }}>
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
    </section>
  );
};

export default ProjectsSection;
