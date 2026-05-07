'use client';

import { motion } from 'framer-motion';
import { Calendar, MapPin, User, Plus } from 'lucide-react';
import { useState } from 'react';

interface Experience {
  title: string;
  company: string;
  location: string;
  period: string;
  description: string;
  technologies: string[];
  current: boolean;
  type?: 'previous' | 'internship';
  category: 'web-development' | 'internships' | 'service' | 'leadership';
}

interface TagConfig {
  text: string;
  textColor: string;
  bgColor: string;
  borderColor: string;
}

const experiences: Experience[] = [
  {
    title: "AI Strategy & Automations Intern",
    company: "Direct Journeyline Holdings, LLC",
    location: "Knoxville, Tennessee",
    period: "May 2026 - Aug 2026",
    description:
      "Building LLM agent architectures and automation pipelines for KPI reporting, construction budget management, and executive workflow tooling across a multi-company holding portfolio. Reporting to the CFO.",
    technologies: [],
    current: true,
    type: "internship",
    category: "web-development",
  },
  {
    title: "Co-Founder & Lead Engineer",
    company: "DPJ Media, LLC (Diffuse)",
    location: "Columbia, South Carolina",
    period: "Dec 2025 - Present",
    description:
      "Built Diffuse, a multi-model LLM pipeline converting audio, documents, and public records into publication-ready journalism in under 5 minutes. Architected the system across transcription, structured generation with three-tier JSON fallback, an editor pass, and image generation, with intentional cost-quality tradeoffs at each stage. 25,000+ monthly readers. Operationally profitable within 4 months.",
    technologies: [],
    current: true,
    category: "web-development",
  },
  {
    title: "Co-Founder & AI Strategy Consultant",
    company: "CogNodes, LLC",
    location: "Freehold, New Jersey",
    period: "Oct 2025 - Present",
    description:
      "Boutique AI consultancy delivering production builds and strategy engagements for paying clients. Engagements span discovery, technical roadmap, custom LLM and automation systems, and go-to-market.",
    technologies: [],
    current: true,
    category: "web-development",
  },
  {
    title: "Generative & Agentic AI Integrations Intern",
    company: "US HealthConnect, Inc.",
    location: "Fort Washington, Pennsylvania",
    period: "Sep 2025 - Apr 2026",
    description:
      "Designed and shipped LLM agent workflows in n8n and OpenAI APIs across finance, compliance, and operations. Cut document drafting time 20% and operational turnaround 35%.",
    technologies: [],
    current: false,
    type: "internship",
    category: "web-development",
  },
  {
    title: "Web Developer",
    company: "Direct Journeyline Holdings, LLC",
    location: "Knoxville, Tennessee",
    period: "Jul 2025 - May 2026",
    description:
      "Built and redesigned production websites across DJH portfolio companies. Cut average click-path length 50% and shipped analytics tracking that informed marketing campaign budgets.",
    technologies: [],
    current: false,
    category: "web-development",
  },
  {
    title: "President",
    company: "Sigma Phi Epsilon, SC Alpha Chapter",
    location: "Columbia, South Carolina",
    period: "Nov 2025 - Present",
    description:
      "Lead executive board operations and chapter programming for USC's largest fraternity. #1 GPA ranking out of 23 IFC fraternities.",
    technologies: [],
    current: true,
    category: "leadership",
  },
  {
    title: "Alpha Fund Manager",
    company: "Alpha Kappa Psi, Beta Upsilon Chapter",
    location: "Columbia, South Carolina",
    period: "Mar 2025 - Dec 2025",
    description:
      "Managed a $23K student investment portfolio returning 18% over 12 months through DCF modeling, sector research, and analyst-led pitch reviews.",
    technologies: [],
    current: false,
    category: "leadership",
  },
];

const ExperienceSection = () => {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  const categories = [
    { id: 'web-development', label: 'Software & AI' },
    { id: 'internships', label: 'Internships' },
    { id: 'service', label: 'Service' },
    { id: 'leadership', label: 'Leadership' }
  ];

  const categoryDotColors: Record<string, string> = {
    'web-development': 'bg-[#ff962d]',   // orange (brand)
    'internships': 'bg-[#06b6d4]',       // cyan
    'service': 'bg-[#a78bfa]',           // violet
    'leadership': 'bg-[#34d399]'         // emerald
  };

  const toggleCategory = (categoryId: string) => {
    setSelectedCategories(prev => 
      prev.includes(categoryId) 
        ? prev.filter(id => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  const clearFilters = () => {
    setSelectedCategories([]);
  };

  const filteredExperiences = selectedCategories.length > 0 
    ? experiences.filter(exp => {
        // Check if this experience matches ANY of the selected categories
        return selectedCategories.some(categoryId => {
          // Special handling for internships - check type
          if (categoryId === 'internships') {
            return exp.type === 'internship';
          }
          // For other categories, check the category field
          return exp.category === categoryId;
        });
      })
    : experiences;

  const getTagConfig = (exp: Experience): TagConfig | null => {
    // Remove tags for specific positions and all current positions
    if (exp.title === "Bar Back" || exp.current) {
      return null;
    }
    
    if (exp.type === "previous") {
      return {
        text: "Previous",
        textColor: "text-[#ff962d]",
        bgColor: "bg-[#0f1011]",
        borderColor: "border-[#1a1c1d]"
      };
    } else if (exp.type === "internship") {
      return {
        text: "Internship",
        textColor: "text-[#ff962d]",
        bgColor: "bg-[#0f1011]",
        borderColor: "border-[#1a1c1d]"
      };
    }
    return null;
  };

  const handleExperienceClick = (company: string) => {
    if (company === "CogNodes, LLC") {
      window.open('https://cognodes.com', '_blank');
    } else {
      window.open('https://www.linkedin.com/in/preston-schlagheck/', '_blank');
    }
  };

  return (
    <section id="experience" className="py-12 lg:py-8">
      <div className="section-container">
        
        {/* Using CSS Grid with explicit gaps for guaranteed spacing */}
        <div 
          style={{
            display: 'grid',
            gridTemplateRows: '12px auto 12px auto 12px auto',
            gap: '8px',
            justifyItems: 'center',
            alignItems: 'center'
          }}
        >
          
          {/* Top Spacer */}
          <div style={{ height: '12px' }}></div>

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-white">
              Experience
            </h2>
          </motion.div>

          {/* Spacer */}
          <div style={{ height: '12px' }}></div>

          {/* Filter Bar */}
          <div className="w-full">
            <div className="flex flex-col md:flex-row gap-6 bg-[#0f1011] rounded-2xl" style={{ margin: '0', padding: '16px 32px', minHeight: '40px', position: 'relative' }}>
              <div className="flex items-center gap-3" style={{ marginLeft: '-14px' }}>
                <button
                  onClick={() => setIsFilterOpen(!isFilterOpen)}
                  className="flex items-center gap-2 bg-[#0f1011] border border-[#1a1c1d] rounded-md hover:border-[#ff962d] transition-colors"
                  style={{ padding: '6px 12px' }}
                >
                  <span className="text-xs text-[#82868e] font-sans">Filter</span>
                  <Plus size={14} className={`transition-transform text-[#ff962d] ${isFilterOpen ? 'rotate-45' : ''}`} />
                </button>
                
                {isFilterOpen && (
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="flex items-center gap-2"
                  >
                    <button
                      onClick={() => toggleCategory('web-development')}
                      className={`flex items-center gap-2 rounded-md border transition-all ${
                        selectedCategories.includes('web-development')
                          ? 'bg-[#0f1011] border-[#ff962d]'
                          : 'bg-transparent border-[#1a1c1d] hover:border-[#ff962d]'
                      }`}
                      style={{ padding: '6px 12px' }}
                    >
                      <div className={`w-1.5 h-1.5 rounded-full ${categoryDotColors['web-development']}`}></div>
                      <span className={`text-xs font-medium font-sans whitespace-nowrap ${
                        selectedCategories.includes('web-development') ? 'text-[#ff962d]' : 'text-[#82868e]'
                      }`}>
                        {categories.find(cat => cat.id === 'web-development')?.label}
                      </span>
                    </button>
                  </motion.div>
                )}
              </div>
              
              {isFilterOpen && (
                <>
                  {/* Mobile version with negative margin */}
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex items-center gap-2 md:hidden flex-wrap"
                    style={{ marginLeft: '-14px', marginTop: '-10px' }}
                  >
                    {categories.filter(cat => cat.id !== 'web-development').map(category => (
                        <button
                          key={category.id}
                          onClick={() => toggleCategory(category.id)}
                          className={`flex items-center gap-2 rounded-md border transition-all ${
                            selectedCategories.includes(category.id)
                              ? 'bg-[#0f1011] border-[#ff962d]'
                              : 'bg-transparent border-[#1a1c1d] hover:border-[#ff962d]'
                          }`}
                          style={{ padding: '6px 12px' }}
                        >
                          <div className={`w-1.5 h-1.5 rounded-full ${categoryDotColors[category.id]}`}></div>
                          <span className={`text-xs font-medium font-sans whitespace-nowrap ${
                            selectedCategories.includes(category.id) ? 'text-[#ff962d]' : 'text-[#82868e]'
                          }`}>
                            {category.label}
                          </span>
                        </button>
                      ))}
                  </motion.div>
                  
                  {/* Desktop version without negative margin */}
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="hidden md:flex items-center gap-3"
                    style={{ marginLeft: '-14px' }}
                  >
                    {categories.filter(cat => cat.id !== 'web-development').map(category => (
                        <button
                          key={category.id}
                          onClick={() => toggleCategory(category.id)}
                          className={`flex items-center gap-2 rounded-md border transition-all ${
                            selectedCategories.includes(category.id)
                              ? 'bg-[#0f1011] border-[#ff962d]'
                              : 'bg-transparent border-[#1a1c1d] hover:border-[#ff962d]'
                          }`}
                          style={{ padding: '6px 12px' }}
                        >
                          <div className={`w-1.5 h-1.5 rounded-full ${categoryDotColors[category.id]}`}></div>
                          <span className={`text-xs font-medium font-sans ${
                            selectedCategories.includes(category.id) ? 'text-[#ff962d]' : 'text-[#82868e]'
                          }`}>
                            {category.label}
                          </span>
                        </button>
                      ))}
                  </motion.div>
                </>
              )}
              
              <div className="flex items-center gap-3 ml-auto absolute right-6 top-4 md:top-1/2 md:-translate-y-1/2">
                {selectedCategories.length > 0 && (
                  <button
                    onClick={clearFilters}
                    className="text-sm text-[#82868e] hover:text-white transition-colors font-sans"
                  >
                    Clear all
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Spacer */}
          <div style={{ height: '12px' }}></div>

          {/* Content */}
          <div className="grid gap-6 md:grid-cols-2 w-full" style={{ marginTop: '-4px' }}>
            {filteredExperiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="glass rounded-2xl relative cursor-pointer"
                style={{ padding: '20px' }}
                onClick={() => handleExperienceClick(exp.company)}
              >
                {/* Experience Title */}
                <div style={{ marginBottom: '9px' }}>
                  <h3 className="text-2xl font-bold text-white" style={{ marginBottom: '9px' }}>{exp.title}</h3>
                </div>

                {/* Company Name Section */}
                <div style={{ marginBottom: '9px' }}>
                  <h4 className="text-base font-semibold text-white" style={{ marginBottom: '9px' }}>{exp.company}</h4>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <div className="flex items-center gap-2 bg-[#0f1011] border border-[#1a1c1d] rounded-md" style={{ padding: '4px 8px' }}>
                      <MapPin size={14} className="text-[#c087f8]" />
                      <span className="text-sm text-[#82868e]">{exp.location}</span>
                    </div>
                    <div className="flex items-center gap-2 bg-[#0f1011] border border-[#1a1c1d] rounded-md" style={{ padding: '4px 8px' }}>
                      <Calendar size={14} className="text-[#c087f8]" />
                      <span className="text-sm text-[#82868e]">{exp.period}</span>
                    </div>
                    {(() => {
                      const tagConfig = getTagConfig(exp);
                      // Only show Previous tag, not Internship tag
                      return tagConfig && tagConfig.text === 'Previous' && (
                        <div className="flex items-center gap-2 bg-[#0f1011] border border-[#1a1c1d] rounded-md" style={{ padding: '4px 8px' }}>
                          <User size={14} className="text-[#ff962d]" />
                          <span className="text-sm text-[#82868e]">{tagConfig.text}</span>
                        </div>
                      );
                    })()}
                  </div>
                </div>

                {/* Focus / Outcomes */}
                <h4 className="text-base font-semibold text-white" style={{ marginBottom: '9px' }}>
                  {exp.current ? 'Focus' : 'Outcomes'}
                </h4>
                <p className="text-[#82868e] text-base leading-relaxed text-left [overflow-wrap:anywhere]">
                  {exp.description}
                </p>

                {/* Resources Section */}
                {exp.technologies.length > 0 && (
                  <div className="mb-6">
                    <h4 className="text-base font-semibold text-white" style={{ marginBottom: '9px' }}>Resources</h4>
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, techIndex) => (
                        <div
                          key={techIndex}
                          className="flex items-center gap-2 bg-[#0f1011] border border-[#1a1c1d] rounded-md"
                          style={{ padding: '4px 8px' }}
                        >
                          <span className="text-sm text-[#82868e]">{tech}</span>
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
    </section>
  );
};

export default ExperienceSection; 