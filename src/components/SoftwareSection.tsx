'use client';

import React, { useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import NextImage from 'next/image';

type SoftwareItem = { name: string; slug: string };
const SOFTWARES: SoftwareItem[] = [
  { name: 'TypeScript', slug: 'typescript' },
  { name: 'OpenAI', slug: 'openai' },
  { name: 'XAI', slug: 'xai' },
  { name: 'Perplexity', slug: 'perplexity' },
  { name: 'OpenRouter', slug: 'openrouter' },
  { name: 'AssemblyAI', slug: 'assemblyai' },
  { name: 'n8n', slug: 'n8n' },
  { name: 'Supabase', slug: 'supabase' },
  { name: 'Firebase', slug: 'firebase' },
  { name: 'Vercel', slug: 'vercel' },
  { name: 'Cloudflare', slug: 'cloudflare' },
  { name: 'Railway', slug: 'railway' },
  { name: 'GitHub', slug: 'github' },
  { name: 'Cursor', slug: 'cursor' },
  { name: 'Replit', slug: 'replit' },
  { name: 'Google Cloud Console', slug: 'google-cloud-console' },
  { name: 'Notion', slug: 'notion' }
];

const SoftwareSection = () => {
  const prefersReducedMotion = useReducedMotion();

  // Preload problematic logos
  React.useEffect(() => {
    const problematicLogos = ['railway', 'openai', 'xai'];
    problematicLogos.forEach(slug => {
      const img = new Image();
      img.src = `/logos/${slug}.svg`;
      // Preload backup PNG as well
      const imgPng = new Image();
      imgPng.src = `/logos/${slug}.png`;
    });
  }, []);

  const Logo = ({ item }: { item: SoftwareItem }) => {
    const [currentSrc, setCurrentSrc] = useState<string>('');
    const [imageError, setImageError] = useState(false);
    const [isLoaded, setIsLoaded] = useState(false);
    
    // Define the best source for each logo based on what actually works
    const getLogoSource = (slug: string): string => {
      const logoMap: Record<string, string> = {
        'railway': '/logos/railway.svg',
        'cursor': '/logos/cursor.svg', 
        'openai': '/logos/openai.svg',
        'xai': '/logos/xai.svg',
        'perplexity': '/logos/perplexity.png',
        'vercel': '/logos/vercel.png',
        'ramp': '/logos/ramp.png',
        'wordpress': '/logos/wordpress.png',
        'elementor': '/logos/elementor.png',
        'wix': '/logos/wix.png',
        'cloudflare': '/logos/cloudflare.png',
        'notion': '/logos/notion.png',
        'n8n': '/logos/n8n.png',
        'replit': '/logos/replit.png',
        'github': '/logos/github.webp',
        'firebase': '/logos/firebase.png',
        'google-cloud-console': '/logos/google-cloud-console.png',
        'yahoo-finance': '/logos/yahoo-finance.png'
      };
      return logoMap[slug] || `/logos/${slug}.png`;
    };

    React.useEffect(() => {
      setCurrentSrc(getLogoSource(item.slug));
      setImageError(false);
      setIsLoaded(false);
    }, [item.slug]);
    
    // Define sizes for content-centered logos - focused on visual center alignment
    const getLogoSize = (slug: string) => {
      // Target visual text size - all logos scaled so text appears roughly this height
      const targetTextSize = 40;
      
      switch (slug) {
        // Decreased size logos
        case 'xai':
          return { maxWidth: '100px', maxHeight: `${targetTextSize + 4}px`, marginLeft: '-4px', marginTop: '1px' }; // 44px - decreased, moved left 4px, down 1px
        case 'wix':
          return { maxWidth: '68px', maxHeight: `${targetTextSize - 2}px`, marginTop: '1px' }; // 38px - decreased by 20% from 85px, down 1px
        case 'yahoo-finance':
          return { maxWidth: '145px', maxHeight: `${targetTextSize + 6}px`, marginTop: '1px' }; // 46px - decreased, down 1px
        case 'vercel':
        case 'ramp':
          return { maxWidth: '110px', maxHeight: `${targetTextSize + 4}px`, marginTop: '4px' }; // 44px - decreased, down 4px (was 3px, now +1px)
        
        // Increased size logos
        case 'google-cloud-console':
          return { maxWidth: '864px', maxHeight: `${targetTextSize + 72}px`, marginTop: '5px' }; // 112px - increased by 20%, moved down 5px (was 3px, now +2px)
        case 'openai':
          return { maxWidth: '399px', maxHeight: `${targetTextSize + 39}px`, marginTop: '14px' }; // 79px - increased by 15% + 14px down shift (was 12px, now +2px)
        case 'railway':
          return { maxWidth: '168px', maxHeight: `${targetTextSize + 15}px`, marginTop: '5px' }; // 55px - increased by 5%, moved down 5px (was 3px, now +2px)
        case 'wordpress':
          return { maxWidth: '351px', maxHeight: `${targetTextSize + 35}px`, marginTop: '4px' }; // 75px - increased by 30%, down 4px (was 3px, now +1px)
        case 'elementor':
          return { maxWidth: '170px', maxHeight: `${targetTextSize + 16}px`, marginTop: '4px' }; // 56px - unchanged, down 4px
        case 'notion':
          return { maxWidth: '87px', maxHeight: `${targetTextSize + 7}px`, marginTop: '1px' }; // 47px - decreased by 20% from 109px, down 1px
        case 'n8n':
          return { maxWidth: '132px', maxHeight: `${targetTextSize + 14}px`, marginTop: '3px' }; // 54px - increased by 20%, moved down 3px
        
        // Standard unchanged logos
        case 'cursor': 
        case 'firebase':
          return { maxWidth: '135px', maxHeight: `${targetTextSize + 10}px`, marginTop: '5px' }; // 50px, down 5px (was 4px, now +1px)
        case 'cloudflare':
          return { maxWidth: '122px', maxHeight: `${targetTextSize + 9}px`, marginTop: '-7px' }; // 45px - decreased by 10%, moved up 7px total
        case 'github':
          return { maxWidth: '244px', maxHeight: `${targetTextSize + 18}px`, marginTop: '3px' }; // 58px - increased by 20%, down 3px
        case 'replit':
          return { maxWidth: '156px', maxHeight: `${targetTextSize + 12}px`, marginTop: '4px' }; // 52px - increased by 20%, moved down 4px (was 3px, now +1px)
        case 'perplexity':
          return { maxWidth: '150px', maxHeight: `${targetTextSize + 12}px`, marginTop: '4px' }; // 52px, down 4px (was 3px, now +1px)
        
        default:
          return { maxWidth: '135px', maxHeight: `${targetTextSize + 10}px` }; // 50px
      }
    };
    
    const logoSize = getLogoSize(item.slug);
    
    // Define custom spacing for text-normalized logos
    const getLogoSpacing = (slug: string) => {
      switch (slug) {
        case 'xai':
          return '23px'; // Compact spacing for XAI + 3px
        case 'wix':
        case 'n8n':
          return '31px'; // Slightly less for smaller text logos + 3px
        case 'google-cloud-console':
        case 'yahoo-finance':
          return '38px'; // More space for longer text logos + 3px
        default:
          return '35px'; // Standard spacing for normalized text + 3px
      }
    };
    
    const logoSpacing = getLogoSpacing(item.slug);
    
    const handleImageError = () => {
      setImageError(true);
      setIsLoaded(false);
    };

    const handleImageLoad = () => {
      setIsLoaded(true);
      setImageError(false);
    };
    
    return (
      <div 
        className="flex-shrink-0 flex items-center justify-center relative" 
        style={{ 
          marginRight: logoSpacing, 
          minWidth: '100px', 
          height: '60px' // Consistent container height for center alignment
        }}
      >
        {!imageError && currentSrc ? (
          <>
            <NextImage
              key={`${item.slug}-${currentSrc}`}
              src={currentSrc}
              alt={`${item.name} logo`}
              width={100}
              height={60}
              className={`object-contain brightness-0 transition-opacity duration-300 ${isLoaded ? 'opacity-70 hover:opacity-100' : 'opacity-0'}`}
              style={{ 
                maxWidth: logoSize.maxWidth, 
                maxHeight: logoSize.maxHeight,
                width: 'auto',
                height: 'auto',
                display: 'block',
                marginTop: logoSize.marginTop || '0px',
                marginLeft: logoSize.marginLeft || '0px'
              }}
              onError={handleImageError}
              onLoad={handleImageLoad}
              loading="eager"
              draggable={false}
            />
            {!isLoaded && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-3 h-3 border border-slate-600 border-t-transparent rounded-full animate-spin"></div>
              </div>
            )}
          </>
        ) : (
          <span className="text-ink-2 text-sm font-medium whitespace-nowrap">
            {item.name}
          </span>
        )}
      </div>
    );
  };

  return (
    <section id="software" className="hidden md:block scroll-mt-24" style={{ background: 'var(--paper-2)' }}>
      <div className="mx-auto px-6 md:px-8 py-12 md:py-16" style={{ maxWidth: 'var(--maxw)' }}>
        <div data-reveal className="text-center">
          <div className="flex items-center justify-center gap-3" style={{ marginBottom: '0.9rem' }}>
            <span className="label">01 - Tools &amp; Platforms</span>
          </div>
          <h2 className="display text-ink" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.4rem)' }}>
            The Stack I Build With
          </h2>
        </div>

        <div className="relative overflow-hidden" style={{ marginTop: '2.5rem', paddingTop: '1.5rem', paddingBottom: '1.5rem' }}>
          {/* Left fade */}
          <div className="absolute left-0 top-0 w-32 h-full z-10 pointer-events-none" style={{ background: 'linear-gradient(to right, var(--paper-2), transparent)' }} />

          {/* Right fade */}
          <div className="absolute right-0 top-0 w-32 h-full z-10 pointer-events-none" style={{ background: 'linear-gradient(to left, var(--paper-2), transparent)' }} />
          
          {/* Marquee: single track with duplicated content, CSS animation for cross-platform support */}
          <div className="flex">
            <div
              className={`flex ${prefersReducedMotion ? '' : 'tools-marquee-track'}`}
              style={{ width: 'max-content' }}
            >
              {SOFTWARES.map((item) => (
                <Logo key={`first-${item.slug}`} item={item} />
              ))}
              {SOFTWARES.map((item) => (
                <Logo key={`second-${item.slug}`} item={item} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SoftwareSection;


