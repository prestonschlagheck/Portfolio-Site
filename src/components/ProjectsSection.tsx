'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Play, Code } from 'lucide-react';
import Image from 'next/image';

const projects = [
  {
    title: "DJH Website",
    description: "Built a corporate website showcasing Direct Journeyline Holdings' trucking logistics divisions, improving brand visibility and client engagement.",
    technologies: ["Next.js", "React", "TypeScript", "Node.js"],
    timeline: "3 months",
    teamSize: "Solo project",
    status: "Completed",
    link: "https://djh.vercel.app/"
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
];

const ProjectsSection = () => {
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
                className={`glass rounded-2xl relative ${project.status === "Completed" && project.link ? 'cursor-pointer' : ''}`}
                style={{ padding: '20px' }}
                onClick={() => {
                  if (project.status === "Completed" && project.link) {
                    window.open(project.link, '_blank', 'noopener,noreferrer');
                  }
                }}
              >
                {/* External Link Arrow for Completed Projects */}
                {project.status === "Completed" && project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute top-3 right-3 w-7 h-7 bg-[#1a1a1a]/60 hover:bg-[#1a1a1a]/80 rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-110 group z-10"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <ExternalLink size={14} className="text-[#a1a1aa] group-hover:text-white" />
                  </a>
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
    </section>
  );
};

export default ProjectsSection;
