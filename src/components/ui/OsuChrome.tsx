'use client';

import { useEffect, useState, useCallback, useRef } from 'react';
import { useTheme } from '@/components/providers/ThemeProvider';
import { motion, AnimatePresence } from 'framer-motion';

// Map navigation items to sections
const NAV_ITEMS = [
  { id: 'play', label: 'Play', sectionId: 'hero', color: '#66CC66' },
  { id: 'edit', label: 'Edit', sectionId: 'about', color: '#FFCC00' },
  { id: 'browse', label: 'Browse', sectionId: 'projects', color: '#A8E600' },
  { id: 'exit', label: 'Exit', sectionId: 'contact', color: '#FF66AA' },
];

export default function OsuChrome() {
  const { theme } = useTheme();
  const isOsuTheme = theme.id === 'osu';
  const [activeIndex, setActiveIndex] = useState(0);
  const observerRef = useRef<IntersectionObserver | null>(null);

  const scrollToSection = useCallback((sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  useEffect(() => {
    if (!isOsuTheme) return;

    const sectionIds = NAV_ITEMS.map(t => t.sectionId);

    observerRef.current = new IntersectionObserver(
      (entries) => {
        let maxRatio = 0;
        let activeIndex = 0;

        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio > maxRatio) {
            maxRatio = entry.intersectionRatio;
            const index = sectionIds.findIndex(id => id === entry.target.id);
            if (index !== -1) {
              activeIndex = index;
            }
          }
        });

        const heroEntry = entries.find(e => e.target.id === 'hero');
        if (heroEntry && window.scrollY < 100) {
          setActiveIndex(0);
        } else if (maxRatio > 0.1) {
          setActiveIndex(activeIndex);
        }
      },
      {
        rootMargin: '-20% 0px -60% 0px',
        threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
      }
    );

    sectionIds.forEach(id => {
      const element = document.getElementById(id);
      if (element) observerRef.current?.observe(element);
    });

    return () => observerRef.current?.disconnect();
  }, [isOsuTheme]);

  if (!isOsuTheme) return null;

  return (
    <>
      {/* Top Bar — minimal */}
      <header className="osu-top-bar" role="banner">
        <div className="osu-top-bar-left">
          <h1 className="osu-top-bar-title">Doki Doki Osu Club</h1>
        </div>
        <div className="osu-top-bar-right">
          <span className="osu-version">v2026.828.0</span>
        </div>
      </header>

      {/* Floating Pill Navigation */}
      <nav className="osu-pill-nav" role="navigation" aria-label="Main navigation">
        <div className="osu-pill-nav-track">
          {NAV_ITEMS.map((item, index) => (
            <motion.button
              key={item.id}
              onClick={() => scrollToSection(item.sectionId)}
              className={`osu-pill-item ${index === activeIndex ? 'osu-pill-active' : ''}`}
              style={{ '--pill-color': item.color } as React.CSSProperties}
              whileHover={{ scale: 1.06, y: -2 }}
              whileTap={{ scale: 0.95 }}
              aria-label={item.label}
              aria-current={index === activeIndex ? 'true' : 'false'}
            >
              <span className="osu-pill-dot" />
              <span className="osu-pill-label">{item.label}</span>
              {index === activeIndex && (
                <motion.div
                  className="osu-pill-indicator"
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.2 }}
                />
              )}
            </motion.button>
          ))}
        </div>
      </nav>
    </>
  );
}
