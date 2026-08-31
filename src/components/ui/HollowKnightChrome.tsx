'use client';

import { useEffect, useRef, useCallback, useState } from 'react';
import { useTheme } from '@/components/providers/ThemeProvider';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';

interface NavItem {
  id: string;
  label: string;
  sectionId: string;
  mapName: string;
  npcSrc: string;
  npcAlt: string;
  color: string;
}

const NAV_ITEMS: NavItem[] = [
  {
    id: 'hero',
    label: 'The Knight',
    sectionId: 'hero',
    mapName: 'The Forgotten Crossroads',
    npcSrc: '/hollow-knight/nav-home.png',
    npcAlt: 'Nightmare Grimm',
    color: '#8ab4d4',
  },
  {
    id: 'about',
    label: 'About',
    sectionId: 'about',
    mapName: 'Dirtmouth',
    npcSrc: '/hollow-knight/nav-about.png',
    npcAlt: 'False Knight',
    color: '#c8c8d4',
  },
  {
    id: 'skills',
    label: 'Skills',
    sectionId: 'skills',
    mapName: 'Fungal Wastes',
    npcSrc: '/hollow-knight/nav-skills.png',
    npcAlt: 'Mantis Lords',
    color: '#e8632a',
  },
  {
    id: 'projects',
    label: 'Projects',
    sectionId: 'projects',
    mapName: 'City of Tears',
    npcSrc: '/hollow-knight/nav-projects.png',
    npcAlt: 'Watcher Knight',
    color: '#a8d4e8',
  },
  {
    id: 'experience',
    label: 'Experience',
    sectionId: 'experience',
    mapName: 'Deepnest',
    npcSrc: '/hollow-knight/nav-experience.png',
    npcAlt: 'Nosk',
    color: '#d4a8e8',
  },
  {
    id: 'contact',
    label: 'Contact',
    sectionId: 'contact',
    mapName: 'Resting Grounds',
    npcSrc: '/hollow-knight/nav-contact.png',
    npcAlt: 'Markoth',
    color: '#e8c8a8',
  },
];

export default function HollowKnightChrome() {
  const { theme } = useTheme();
  const isHK = theme.id === 'hollowknight';
  const [activeIndex, setActiveIndex] = useState(0);
  const [questLogOpen, setQuestLogOpen] = useState(false);
  const observerRef = useRef<IntersectionObserver | null>(null);

  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setQuestLogOpen(false);
    }
  }, []);

  useEffect(() => {
    if (!isHK) return;

    observerRef.current = new IntersectionObserver(
      (entries) => {
        let maxRatio = 0;
        let activeIdx = 0;

        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio > maxRatio) {
            maxRatio = entry.intersectionRatio;
            const idx = NAV_ITEMS.findIndex((item) => item.sectionId === entry.target.id);
            if (idx !== -1) activeIdx = idx;
          }
        });

        const heroEntry = entries.find((e) => e.target.id === 'hero');
        if (heroEntry && window.scrollY < 150) {
          setActiveIndex(0);
        } else if (maxRatio > 0.1) {
          setActiveIndex(activeIdx);
        }
      },
      {
        rootMargin: '-30% 0px -50% 0px',
        threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
      }
    );

    NAV_ITEMS.forEach((item) => {
      const el = document.getElementById(item.sectionId);
      if (el) observerRef.current?.observe(el);
    });

    return () => observerRef.current?.disconnect();
  }, [isHK]);

  if (!isHK) return null;

  const activeItem = NAV_ITEMS[activeIndex];

  return (
    <>
      {/* ── Quest Log Trigger Button ── */}
      <button
        onClick={() => setQuestLogOpen((v) => !v)}
        className="hk-quest-trigger fixed top-5 left-5 z-[200] w-12 h-12 rounded-full overflow-hidden border-2 transition-all duration-300 hover:scale-110 hover:shadow-[0_0_20px_rgba(232,99,42,0.6)]"
        style={{
          borderColor: activeItem?.color || '#8ab4d4',
          boxShadow: `0 0 12px ${activeItem?.color || '#8ab4d4'}44, inset 0 0 12px ${activeItem?.color || '#8ab4d4'}22`,
          background: '#08080c',
        }}
        aria-label="Open quest log"
      >
        <Image
          src="/hollow-knight/ui-journal.png"
          alt="Quest Log"
          width={48}
          height={48}
          className="object-contain p-1"
        />
      </button>

      {/* ── Area Name Banner (top center) ── */}
      <motion.div
        className="hk-area-banner fixed top-5 left-1/2 -translate-x-1/2 z-[190] pointer-events-none"
        key={activeItem?.sectionId}
        initial={{ opacity: 0, y: -20, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -10, scale: 0.9 }}
        transition={{ duration: 0.4, ease: [0.34, 1.56, 0.64, 1] }}
      >
        <div className="hk-area-name-inner">
          <span className="hk-area-map-name">{activeItem?.mapName}</span>
          <span className="hk-area-section-name">{activeItem?.label}</span>
        </div>
      </motion.div>

      {/* ── Quest Log Panel ── */}
      <AnimatePresence>
        {questLogOpen && (
          <motion.div
            className="hk-quest-log fixed inset-0 z-[210] flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setQuestLogOpen(false);
            }}
          >
            {/* Dark overlay */}
            <div className="hk-quest-overlay" />

            {/* Journal panel */}
            <motion.div
              className="hk-quest-panel"
              initial={{ scale: 0.8, opacity: 0, y: 40 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 40 }}
              transition={{ duration: 0.35, ease: [0.34, 1.56, 0.64, 1] }}
            >
              {/* Panel border frame */}
              <div className="hk-quest-frame">
                {/* Header */}
                <div className="hk-quest-header">
                  <h2 className="hk-quest-title">Hunter&apos;s Journal</h2>
                  <button
                    onClick={() => setQuestLogOpen(false)}
                    className="hk-quest-close"
                    aria-label="Close"
                  >
                    ✕
                  </button>
                </div>

                {/* Entries */}
                <div className="hk-quest-entries">
                  {NAV_ITEMS.map((item, index) => {
                    const isActive = activeIndex === index;
                    return (
                      <motion.button
                        key={item.sectionId}
                        className={`hk-quest-entry ${isActive ? 'hk-quest-entry-active' : ''}`}
                        onClick={() => scrollToSection(item.sectionId)}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.06 }}
                        whileHover={{ x: 6 }}
                      >
                        {/* NPC portrait */}
                        <div
                          className="hk-quest-portrait"
                          style={{ borderColor: item.color }}
                        >
                          <Image
                            src={item.npcSrc}
                            alt={item.npcAlt}
                            width={48}
                            height={48}
                            className="hk-quest-portrait-img"
                          />
                        </div>

                        {/* Entry text */}
                        <div className="hk-quest-entry-text">
                          <span
                            className="hk-quest-entry-map"
                            style={{ color: item.color }}
                          >
                            {item.mapName}
                          </span>
                          <span className="hk-quest-entry-label">{item.label}</span>
                        </div>

                        {/* Active indicator */}
                        {isActive && (
                          <motion.div
                            className="hk-quest-active-dot"
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            style={{ backgroundColor: item.color }}
                          />
                        )}
                      </motion.button>
                    );
                  })}
                </div>

                {/* Footer note */}
                <div className="hk-quest-footer">
                  <p className="hk-quest-footer-text">
                    &quot;The pale king&apos;s kingdom... long fallen.&quot;
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
