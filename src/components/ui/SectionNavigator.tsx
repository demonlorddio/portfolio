'use client';

import { useEffect, useState, useCallback, useRef, type CSSProperties } from 'react';
import { motion } from 'framer-motion';
import { ChevronUp, ChevronDown, Dot, Minus } from 'lucide-react';
import { useTheme } from '@/components/providers/ThemeProvider';

const SECTIONS = [
  { id: 'hero', label: 'Home', icon: Dot },
  { id: 'about', label: 'About', icon: Dot },
  { id: 'skills', label: 'Skills', icon: Dot },
  { id: 'projects', label: 'Projects', icon: Dot },
  { id: 'experience', label: 'Experience', icon: Dot },
  { id: 'contact', label: 'Contact', icon: Dot },
];

const HK_SECTION_NAMES: Record<string, string> = {
  hero: 'The Crossroads',
  about: 'Dirtmouth',
  skills: 'Fungal Wastes',
  projects: 'City of Tears',
  experience: 'Deepnest',
  contact: 'Resting Grounds',
};
// HK bestiary nav icons
const HK_NAV_ICONS: Record<string, string> = {
  hero: '/hollow-knight/nav-home.png',
  about: '/hollow-knight/nav-about.png',
  skills: '/hollow-knight/nav-skills.png',
  projects: '/hollow-knight/nav-projects.png',
  experience: '/hollow-knight/nav-experience.png',
  contact: '/hollow-knight/nav-contact.png',
};



export default function SectionNavigator() {
  const { theme } = useTheme();
  const isOsuTheme = theme.id === 'osu';
  const isHkTheme = theme.id === 'hollowknight';

  const [activeIndex, setActiveIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const observerRef = useRef<IntersectionObserver | null>(null);

  // Scroll to section
  const scrollToSection = useCallback((index: number) => {
    const section = SECTIONS[index];
    if (!section) return;

    const element = document.getElementById(section.id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveIndex(index);
    }
  }, []);

  // Navigate up/down
  const navigate = useCallback((direction: 'up' | 'down') => {
    const newIndex = direction === 'up'
      ? Math.max(0, activeIndex - 1)
      : Math.min(SECTIONS.length - 1, activeIndex + 1);
    scrollToSection(newIndex);
  }, [activeIndex, scrollToSection]);

  // Keyboard navigation
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const target = event.target as HTMLElement;
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable) {
        return;
      }

      if (event.key === 'ArrowUp') {
        event.preventDefault();
        navigate('up');
      } else if (event.key === 'ArrowDown') {
        event.preventDefault();
        navigate('down');
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [navigate]);

  // IntersectionObserver to detect active section
  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        let maxRatio = 0;
        let activeSectionIndex = 0;

        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio > maxRatio) {
            maxRatio = entry.intersectionRatio;
            const index = SECTIONS.findIndex(s => s.id === entry.target.id);
            if (index !== -1) {
              activeSectionIndex = index;
            }
          }
        });

        const heroEntry = entries.find(e => e.target.id === 'hero');
        if (heroEntry && window.scrollY < 100) {
          setActiveIndex(0);
        } else if (maxRatio > 0.1) {
          setActiveIndex(activeSectionIndex);
        }

        setIsVisible(window.scrollY > 100);
      },
      {
        rootMargin: '-20% 0px -60% 0px',
        threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
      }
    );

    SECTIONS.forEach(section => {
      const element = document.getElementById(section.id);
      if (element) observerRef.current?.observe(element);
    });

    const hero = document.getElementById('hero');
    if (hero) observerRef.current?.observe(hero);

    return () => observerRef.current?.disconnect();
  }, []);

  // Show on hover/focus for accessibility
  const [isHovered, setIsHovered] = useState(false);

  if (!isVisible && !isHovered) return null;

  // ---- Hollow Knight themed navigator ----
  if (isHkTheme) {
    return (
      <motion.div
        className="fixed right-4 top-1/2 z-40 hidden sm:block"
        style={{ y: '-50%' }}
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: isVisible || isHovered ? 1 : 0, x: 0 }}
        transition={{ duration: 0.3 }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        role="navigation"
        aria-label="Section navigation"
      >
        <div className="flex flex-col gap-2">
          {SECTIONS.map((section, index) => {
            return (
              <motion.button
                key={section.id}
                onClick={() => scrollToSection(index)}
                className={`hk-section-nav-item ${index === activeIndex ? 'hk-section-nav-active' : ''}`}
                whileHover={{ x: 4 }}
                aria-label={`Go to ${section.label}`}
                aria-current={index === activeIndex ? 'true' : 'false'}
              >
                <img src={HK_NAV_ICONS[section.id]} alt="" className="w-10 h-10 rounded-full object-cover border border-[rgba(180,160,130,0.3)]" style={{ imageRendering: 'pixelated' }} />
                <div className="hk-section-nav-text">
                  <span className="hk-section-nav-label">{section.label}</span>
                  <span className="hk-section-nav-area">{HK_SECTION_NAMES[section.id] || ''}</span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </motion.div>
    );
  }

  // ---- osu!lazer themed navigator ----
  if (isOsuTheme) {
    return (
      <motion.div
        className="osu-section-nav"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: isVisible || isHovered ? 1 : 0, x: 0 }}
        transition={{ duration: 0.3 }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        role="navigation"
        aria-label="Section navigation"
      >
        {SECTIONS.map((section, index) => (
          <motion.button
            key={section.id}
            onClick={() => scrollToSection(index)}
            className={`osu-section-nav-item ${index === activeIndex ? 'osu-active' : ''}`}
            whileHover={{ scale: 1.3 }}
            whileTap={{ scale: 0.9 }}
            aria-label={`Go to ${section.label}`}
            aria-current={index === activeIndex ? 'true' : 'false'}
            title={section.label}
          />
        ))}
      </motion.div>
    );
  }

  // ---- Default navigator (existing design) ----
  return (
    <motion.div
      className="fixed right-4 top-1/2 z-40 hidden sm:block"
      style={{ y: '-50%' }}
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: isVisible || isHovered ? 1 : 0, x: 0 }}
      transition={{ duration: 0.3 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative flex flex-col items-center gap-1 bg-[var(--color-card)]/80 backdrop-blur-xl border border-[var(--color-border)]/50 rounded-2xl p-2 glass-dark">
        {/* Up Button */}
        <motion.button
          onClick={() => navigate('up')}
          disabled={activeIndex === 0}
          className={`relative p-2 rounded-xl transition-all duration-200 ${
            activeIndex === 0
              ? 'opacity-30 cursor-not-allowed text-[var(--color-muted-foreground)]'
              : 'text-[var(--color-foreground)] hover:text-[var(--color-primary)] hover:bg-[var(--color-secondary)]'
          }`}
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.9 }}
          aria-label="Previous section"
          aria-disabled={activeIndex === 0}
        >
          <ChevronUp className="w-5 h-5" />
        </motion.button>

        {/* Section Indicators */}
        <div className="relative flex flex-col items-center gap-1.5 px-1 py-1">
          {SECTIONS.map((section, index) => (
            <motion.button
              key={section.id}
              onClick={() => scrollToSection(index)}
              className={`relative w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                index === activeIndex
                  ? 'w-3 h-3 bg-[var(--color-primary)] shadow-[0_0_10px_var(--color-primary)]'
                  : 'bg-[var(--color-muted-foreground)]/30 hover:bg-[var(--color-muted-foreground)]/60'
              }`}
              whileHover={{ scale: 1.3 }}
              whileTap={{ scale: 0.9 }}
              aria-label={`Go to ${section.label}`}
              aria-current={index === activeIndex ? 'true' : 'false'}
              title={section.label}
            >
              <motion.span
                className="absolute left-full ml-3 w-0 h-auto overflow-hidden whitespace-nowrap text-xs font-mono text-[var(--color-muted-foreground)] opacity-0 pointer-events-none"
                animate={{ opacity: index === activeIndex ? 1 : 0, width: index === activeIndex ? 'auto' : 0 }}
                transition={{ duration: 0.2 }}
              >
                {section.label}
              </motion.span>
            </motion.button>
          ))}

          {/* Active line connector */}
          <motion.div
            className="absolute left-1/2 -translate-x-1/2 w-0.5 bg-[var(--color-primary)]/50"
            style={{
              top: activeIndex * 28 + 12,
              height: 28,
            }}
            animate={{ top: activeIndex * 28 + 12 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          />
        </div>

        {/* Down Button */}
        <motion.button
          onClick={() => navigate('down')}
          disabled={activeIndex === SECTIONS.length - 1}
          className={`relative p-2 rounded-xl transition-all duration-200 ${
            activeIndex === SECTIONS.length - 1
              ? 'opacity-30 cursor-not-allowed text-[var(--color-muted-foreground)]'
              : 'text-[var(--color-foreground)] hover:text-[var(--color-primary)] hover:bg-[var(--color-secondary)]'
          }`}
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.9 }}
          aria-label="Next section"
          aria-disabled={activeIndex === SECTIONS.length - 1}
        >
          <ChevronDown className="w-5 h-5" />
        </motion.button>
      </div>

      {/* Scroll progress indicator */}
      <motion.div
        className="absolute left-1/2 -translate-x-1/2 -right-16 top-1/2 w-1 h-24 bg-[var(--color-border)]/30 rounded-full overflow-hidden"
        style={{ transform: 'translate(-50%, -50%)' }}
      >
        <motion.div
          className="w-full bg-[var(--color-primary)]"
          animate={{ height: `${((activeIndex + 1) / SECTIONS.length) * 100}%` }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
        />
      </motion.div>
    </motion.div>
  );
}