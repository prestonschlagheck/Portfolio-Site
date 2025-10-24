'use client';

import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Download } from 'lucide-react';
import Image from 'next/image';
import { useState, useEffect } from 'react';

const AboutSection = () => {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const checkScreenSize = () => {
      setIsDesktop(window.innerWidth >= 768);
    };

    // Check on mount
    checkScreenSize();

    // Add event listener
    window.addEventListener('resize', checkScreenSize);

    // Cleanup
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  return (
    <section id="about" className={`${isDesktop ? 'min-h-screen flex items-center justify-center' : 'py-20'}`} style={!isDesktop ? { paddingTop: '62px' } : {}}>
      <div className="w-full max-w-6xl mx-auto px-6">
        
        {/* Simplified layout for better mobile centering */}
        <div className="w-full flex flex-col items-center justify-center">
          
          {/* Mobile Top Spacer */}
          {!isDesktop && <div style={{ height: '80px' }}></div>}
          
          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: isDesktop ? 0.3 : 0.15, delay: isDesktop ? 0.1 : 0.05 }}
            viewport={{ once: true, margin: isDesktop ? '0px' : '-50px' }}
            className="text-center w-full flex justify-center"
          >
            <div className="relative w-[147px] h-[147px] md:w-[164px] md:h-[164px] flex items-center justify-center">
              {/* Static Gray Border (Track) */}
              <div 
                className="absolute w-[145px] h-[145px] md:w-[162px] md:h-[162px] rounded-full"
                style={{
                  border: '4px solid #1a1c1d',
                  background: 'transparent'
                }}
              >
              </div>
              
              {/* Animated Green Border Track - Pulse Glow */}
              <div 
                className="absolute w-[145px] h-[145px] md:w-[162px] md:h-[162px] rounded-full z-10"
                style={{
                  border: '3px solid rgba(104, 205, 88, 0.4)',
                  animation: 'pulseGlow 6s ease-in-out infinite',
                  boxShadow: '0 0 10px rgba(104, 205, 88, 0.3), inset 0 0 10px rgba(104, 205, 88, 0.1)'
                }}
              >
              </div>
              
              {/* CSS Animation Keyframes */}
              <style jsx>{`
                @keyframes pulseGlow {
                  0%, 100% {
                    border-color: rgba(104, 205, 88, 0.05);
                    box-shadow: 0 0 2px rgba(104, 205, 88, 0.05), inset 0 0 2px rgba(104, 205, 88, 0.01);
                  }
                  50% {
                    border-color: rgba(104, 205, 88, 0.95);
                    box-shadow: 0 0 8px rgba(104, 205, 88, 0.8), inset 0 0 6px rgba(104, 205, 88, 0.2);
                  }
                }
              `}</style>
              
              {/* Profile Container */}
              <div 
                className="relative w-[135px] h-[135px] md:w-[152px] md:h-[152px] rounded-full shadow-2xl flex items-center justify-center bg-[#0f1011] z-20"
                style={{ border: 'none' }}
              >
                <div className="w-[126px] h-[126px] md:w-[144px] md:h-[144px] rounded-full overflow-hidden">
                  <Image
                    src="/profile-new.png"
                    alt="Preston Schlagheck"
                    width={147}
                    height={147}
                    className="w-full h-full object-cover"
                    style={{ transform: 'scale(1.32)' }}
                    priority
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Spacer 1 - Mobile only */}
          {!isDesktop && <div style={{ height: '20px' }}></div>}

          {/* Desktop Spacer Below Profile Picture */}
          {isDesktop && <div style={{ height: '32px' }}></div>}

          {/* Main Heading */}
          <motion.h2 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-4xl lg:text-5xl font-bold text-center text-white"
          >
            Hello, I&apos;m Preston Schlagheck
          </motion.h2>

          {/* Spacer 2 - Mobile only */}
          {!isDesktop && <div style={{ height: '12px' }}></div>}

          {/* Desktop Spacer Above Paragraph */}
          {isDesktop && <div style={{ height: '24px' }}></div>}

          {/* Description */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: isDesktop ? 0.3 : 0.15, delay: isDesktop ? 0.2 : 0.1 }}
            viewport={{ once: true, margin: isDesktop ? '0px' : '-50px' }}
            className="text-center w-full font-sans flex justify-center"
          >
            {isDesktop ? (
              <p 
                className="text-[#82868e] leading-relaxed mx-auto font-sans max-w-4xl"
                style={{
                  fontSize: '1rem',
                  padding: '0',
                  width: '100%'
                }}
              >
                I am a finance and business analytics student at the University of South Carolina who helps companies grow their digital presence and revenue through AI-driven tools, custom web solutions, and data-backed strategies. My background includes multiple internships and experience in the service industry, which have strengthened my adaptability and problem-solving skills. I&apos;m passionate about investments and focused on leveraging my expertise in finance, artificial intelligence, and programming to create innovative solutions in financial technology.
              </p>
            ) : (
              <p 
                className="text-[#82868e] leading-relaxed mx-auto font-sans px-4"
                style={{
                  fontSize: '0.875rem',
                  padding: '0',
                  width: '100%',
                  maxWidth: '100%'
                }}
              >
                I&apos;m a finance and business analytics student at USC who helps companies grow their digital presence and revenue through AI-driven tools and data-backed strategies. Passionate about investments, I combine finance, AI, and programming to build innovative financial technology solutions.
              </p>
            )}
          </motion.div>

          {/* Desktop Spacer Below Paragraph */}
          {isDesktop && <div style={{ height: '24px' }}></div>}

          {/* Spacer 3 - Mobile only */}
          {!isDesktop && <div style={{ height: '12px' }}></div>}

          {/* Contact Info */}
          <motion.div 
            className="flex flex-wrap justify-center gap-3 md:gap-6 text-center font-sans w-full px-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: isDesktop ? 0.3 : 0.15, delay: isDesktop ? 0.25 : 0.12 }}
            viewport={{ once: true, margin: isDesktop ? '0px' : '-50px' }}
          >
            <a 
              href="mailto:prestonschlagheck@gmail.com"
              className={`flex items-center gap-2 bg-[#0f1011] border border-[#1a1c1d] rounded-md hover:bg-[#1a1c1d] transition-colors cursor-pointer no-underline ${!isDesktop ? 'px-2 py-1' : ''}`} 
              style={{ padding: isDesktop ? '4px 8px' : '2px 4px' }}
            >
              <Mail size={isDesktop ? 16 : 14} className="text-[#68cd58]" />
              <span className={`${isDesktop ? 'text-sm' : 'text-xs'} text-[#82868e]`}>prestonschlagheck@gmail.com</span>
            </a>
            <a 
              href="tel:+19593330277"
              className={`flex items-center gap-2 bg-[#0f1011] border border-[#1a1c1d] rounded-md hover:bg-[#1a1c1d] transition-colors cursor-pointer no-underline ${!isDesktop ? 'px-2 py-1' : ''}`} 
              style={{ padding: isDesktop ? '4px 8px' : '2px 4px' }}
            >
              <Phone size={isDesktop ? 16 : 14} className="text-[#68cd58]" />
              <span className={`${isDesktop ? 'text-sm' : 'text-xs'} text-[#82868e]`}>959-333-0277</span>
            </a>
            <div className={`flex items-center gap-2 bg-[#0f1011] border border-[#1a1c1d] rounded-md ${!isDesktop ? 'px-2 py-1' : ''}`} style={{ padding: isDesktop ? '4px 8px' : '2px 4px' }}>
              <MapPin size={isDesktop ? 16 : 14} className="text-[#68cd58]" />
              <span className={`${isDesktop ? 'text-sm' : 'text-xs'} text-[#82868e]`}>Guilford, CT & Columbia, SC</span>
            </div>
            <a 
              href="/preston_schlagheck_resume.pdf"
              download="Preston_Schlagheck_Resume.pdf"
              className={`flex items-center gap-2 bg-[#0f1011] border border-[#1a1c1d] rounded-md hover:bg-[#1a1c1d] transition-colors cursor-pointer ${!isDesktop ? 'px-2 py-1' : ''}`} 
              style={{ padding: isDesktop ? '4px 8px' : '2px 4px' }}
            >
              <Download size={isDesktop ? 16 : 14} className="text-[#68cd58]" />
              <span className={`${isDesktop ? 'text-sm' : 'text-xs'} text-[#82868e]`}>Download Resume</span>
            </a>
          </motion.div>

          {/* Mobile Bottom Spacer */}
          {!isDesktop && <div style={{ height: '80px' }}></div>}

        </div>
      </div>
    </section>
  );
};

export default AboutSection; 