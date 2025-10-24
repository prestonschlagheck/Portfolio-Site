'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Play, Code, X } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';

const projects = [
  {
    title: "DJH Website",
    description: "Built a corporate website showcasing Direct Journeyline Holdings' trucking logistics divisions, improving brand visibility and client engagement.",
    technologies: ["Next.js", "React", "TypeScript", "Node.js"],
    timeline: "3 months",
    teamSize: "Solo project",
    status: "Completed",
    link: "https://www.directjh.com/"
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
    title: "Lipid 360 Learning Center",
    description: "Built a healthcare education platform with interactive modules for cardiovascular professionals, improving medical training accessibility.",
    technologies: ["Next.js", "React", "TypeScript"],
    timeline: "4 months",
    teamSize: "Solo project",
    status: "Completed",
    link: "https://lipid360-lc.vercel.app/"
  },
  {
    title: "HCM Learning Center",
    description: "Built a comprehensive HCM education platform featuring expert interviews, case studies, and interactive learning modules for healthcare professionals.",
    technologies: ["Next.js", "React", "TypeScript"],
    timeline: "4 months",
    teamSize: "Solo project",
    status: "Completed",
    link: "https://hcmlc.vercel.app/"
  },
  {
    title: "Riggy's Truck Parking Website",
    description: "Redesigned a truck parking booking platform, reducing payment transaction steps by 40% and improving user satisfaction through streamlined UI/UX.",
    technologies: ["HTML", "PHP", "WordPress"],
    timeline: "3 months",
    teamSize: "Solo project",
    status: "Completed",
    link: "https://riggys.com/"
  },
  {
    title: "Customizable Personal Portfolio",
    description: "Created a modern portfolio template with customizable components and engaging design patterns for effective professional showcasing.",
    technologies: ["Next.js", "React", "TypeScript"],
    timeline: "2 months",
    teamSize: "Solo project",
    status: "Completed",
    link: "https://portfolio-template-mu-ten.vercel.app/"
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
    technologies: ["Next.js", "React", "OpenAI API"],
    timeline: "4 months",
    teamSize: "Solo project",
    status: "In Progress",
    link: "https://gainsinvest.com"
  },
  {
    title: "Intextive Generator",
    description: "Created an automated workflow that transforms basic research inputs into comprehensive peer-reviewed articles using PubMed API integration with LLM logic and reasoning.",
    technologies: ["n8n", "JavaScript"],
    timeline: "2 months",
    teamSize: "Solo project",
    status: "Completed",
    screenshot: "/intextiveworkflow.png",
    hasScreenshotOnly: true
  },
];

const ProjectsSection = () => {
  const [selectedScreenshot, setSelectedScreenshot] = useState<string | null>(null);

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
          <div className="grid gap-6 md:grid-cols-2 w-full">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className={`glass rounded-2xl relative ${(project.status === "Completed" && project.link) || project.screenshot ? 'cursor-pointer' : ''}`}
                style={{ padding: '20px' }}
                onClick={() => {
                  if (project.screenshot) {
                    setSelectedScreenshot(project.screenshot);
                  } else if (project.status === "Completed" && project.link) {
                    window.open(project.link, '_blank', 'noopener,noreferrer');
                  }
                }}
              >
                {/* External Link Arrow or Screenshot Icon for Completed Projects */}
                {project.status === "Completed" && (project.link || project.screenshot) && (
                  <button
                    className="absolute top-3 right-3 w-7 h-7 bg-[#1a1a1a]/60 hover:bg-[#1a1a1a]/80 rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-110 group z-10"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (project.screenshot) {
                        setSelectedScreenshot(project.screenshot);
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
                  <h3 className="text-2xl font-bold text-white" style={{ marginBottom: '9px' }}>{project.title}</h3>
                </div>

                {/* Properties Section */}
                <div style={{ marginBottom: '9px' }}>
                  <h4 className="text-base font-semibold text-white" style={{ marginBottom: '9px' }}>Properties</h4>
                  <div className="flex items-center gap-4">
                    {project.status === "Completed" ? (
                      <div className="flex items-center gap-2 bg-transparent border border-[#1a1c1d] rounded-md" style={{ padding: '4px 8px' }}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#68cd58" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20,6 9,17 4,12"></polyline>
                        </svg>
                        <span className="text-sm text-[#82868e] font-medium">Completed</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2 bg-transparent border border-[#1a1c1d] rounded-md" style={{ padding: '4px 8px' }}>
                        <Play size={14} className="text-[#fbbf24]" />
                        <span className="text-sm text-[#82868e] font-medium">In Progress</span>
                      </div>
                    )}
                    <div className="flex items-center gap-2">
                      {project.title === "Riggy's Truck Parking Website" ? (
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
                        {project.title === "Riggy's Truck Parking Website" ? "2 Developers" : "1 Developer"}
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
                        <Code size={14} className="text-[#68cd58]" />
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
              </motion.div>
            ))}
          </div>

        </div>
      </div>

      {/* Screenshot Modal */}
      <AnimatePresence>
        {selectedScreenshot && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedScreenshot(null)}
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
                padding: '20px',
                maxWidth: '95vw',
                maxHeight: '95vh',
                overflow: 'auto',
              }}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedScreenshot(null)}
                className="absolute top-4 right-4 w-10 h-10 bg-[#1a1a1a]/80 hover:bg-[#1a1a1a] rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-110 z-10"
              >
                <X size={20} className="text-white" />
              </button>

              {/* Screenshot Image */}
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
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default ProjectsSection;
