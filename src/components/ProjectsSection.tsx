'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Play, Code } from 'lucide-react';
import Image from 'next/image';

const projects = [
  {
    title: "CogNodes Website",
    description: "Built a comprehensive website and sales platform for CogNodes, an AI automation company specializing in business scaling solutions. Developed conversion-focused landing pages showcasing AI receptionist services and automated quote generation.",
    technologies: ["Next.js", "React", "TypeScript"],
    timeline: "3 months",
    teamSize: "Solo project",
    status: "Completed",
    link: "https://cognodes.vercel.app/"
  },
  {
    title: "Lipid 360 Learning Center",
    description: "Created a comprehensive healthcare education platform featuring interactive modules and clinical resources for cardiovascular medicine professionals. Developed user-friendly interface with seamless navigation and responsive design.",
    technologies: ["Next.js", "React", "TypeScript"],
    timeline: "4 months",
    teamSize: "Solo project",
    status: "Completed",
    link: "https://lipid360-lc.vercel.app/"
  },
  {
    title: "Riggy's Truck Parking Website",
    description: "Modernized user interface and payment processing system for a truck parking company, enabling streamlined booking experiences. Implemented optimized payment flows to reduce transaction steps and improve user satisfaction.",
    technologies: ["HTML", "PHP", "WordPress"],
    timeline: "3 months",
    teamSize: "Solo project",
    status: "Completed",
    link: "https://riggys.com/"
  },
  {
    title: "Customizable Personal Portfolio",
    description: "A design-focused, user-friendly portfolio built with modern web technologies showcasing user progress in a visually engaging way. Features accessible design patterns and customizable components for personal branding.",
    technologies: ["Next.js", "React", "TypeScript"],
    timeline: "2 months",
    teamSize: "Solo project",
    status: "Completed",
    link: "https://portfolio-template-mu-ten.vercel.app/"
  },
  {
    title: "TIANS Website",
    description: "Designed and developed the website for Trinity Institute for Applied Neuroscience and Spirituality. Created a modern, accessible interface focusing on user experience and content presentation.",
    technologies: ["HTML", "Wix"],
    timeline: "3 months",
    teamSize: "Solo project",
    status: "Completed",
    link: "https://www.centerintegrativeresearch.net/"
  },
  {
    title: "G.AI.NS Investment Advisor",
    description: "A financial dashboard powered by OpenAI providing short-term investment recommendations based on real-time market analysis. Features AI-driven insights and personalized trading suggestions tailored to user preferences.",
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
                        <div className="flex items-center">
                          <Image
                            src="/profile-new.png"
                            alt="Profile"
                            width={24}
                            height={24}
                            className="rounded-full grayscale z-10 relative"
                          />
                          <div className="w-6 h-6 bg-gray-400 rounded-full -ml-6 flex items-center justify-center border-2 border-[#0a0b0c]">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-gray-300">
                              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" fill="currentColor"/>
                            </svg>
                          </div>
                        </div>
                      ) : (
                        <Image
                          src="/profile-new.png"
                          alt="Profile"
                          width={24}
                          height={24}
                          className="rounded-full grayscale"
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

                {/* Objectives Section */}
                <div style={{ marginBottom: '9px' }}>
                  <h4 className="text-base font-semibold text-white" style={{ marginBottom: '9px' }}>Objectives</h4>
                  <div className="space-y-4">
                    {project.description.split('. ').slice(0, 2).map((point, pointIndex) => (
                      <div key={pointIndex} className="flex items-start gap-3">
                        <div className="w-1.5 h-1.5 bg-[#68cd58] rounded-full flex-shrink-0" style={{ marginTop: '8px' }}></div>
                        <p className="text-sm text-[#82868e] leading-relaxed">
                          {point.endsWith('.') ? point : point + '.'}
                        </p>
                      </div>
                    ))}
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
