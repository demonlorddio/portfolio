'use client';

import type { CSSProperties } from 'react';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { useTheme } from '@/components/providers/ThemeProvider';

const SECTIONS = [
  'hero', 'about', 'skills', 'projects', 'experience', 'contact'
];

interface MapConfig {
  mapSrc: string;
  areaName: string;
  npcSrc?: string;
  npcAlt?: string;
  // Sprite sheet (spritepack) animation config
  spritepackSrc?: string;
  spritepackSheetW?: number;
  spritepackSheetH?: number;
  spritepackFrameW?: number;
  spritepackFrameH?: number;
  spritepackFrameRowOffsets?: number[];
  spriteAlt?: string;
}

const SECTION_MAPS: Record<string, MapConfig> = {
  hero: {
    mapSrc: '/hollow-knight/Crossroads.png',
    areaName: 'The Forgotten Crossroads',
    npcSrc: '/hollow-knight/nav-home.png',
    npcAlt: 'Quirrel',
    spritepackSrc: '/hollow-knight/spritepack - Elderbug-clean.png',
    spritepackSheetW: 729,
    spritepackSheetH: 1525,
    // Idle animation: 6 frames at rows 22,205,387,571,754,936 (each ~162px tall)
    spritepackFrameW: 640,
    spritepackFrameH: 162,
    spritepackFrameRowOffsets: [22, 205, 387, 571, 754, 936],
    spriteAlt: 'Elderbug idle',
  },
  about: {
    mapSrc: '/hollow-knight/Dirtmouth.png',
    areaName: 'Dirtmouth',
    npcSrc: '/hollow-knight/nav-about.png',
    npcAlt: 'Iselda',
    spritepackSrc: '/hollow-knight/spritepack - Old Stag-clean.png',
    spritepackSheetW: 4359,
    spritepackSheetH: 1933,
    // 5-row grid: row0=idle, rows1-3=cursor near, row4=mouse away
    // Content band: rows 0-380 (381px), ~76px per row
    spritepackFrameW: 4359,
    spritepackFrameH: 76,
    spritepackFrameRowOffsets: [0, 76, 152, 228, 304],
    spriteAlt: 'Old Stag interactive',
  },
  skills: {
    mapSrc: '/hollow-knight/fungal.jpg',
    areaName: 'Fungal Wastes',
    npcSrc: '/hollow-knight/nav-skills.png',
    npcAlt: 'Nailmasters',
  },
  projects: {
    mapSrc: '/hollow-knight/city of tears.jpg',
    areaName: 'City of Tears',
    npcSrc: '/hollow-knight/nav-projects.png',
    npcAlt: 'The Seer',
    spritepackSrc: '/hollow-knight/spritepack - Grimmchild-clean.png',
    spritepackSheetW: 1347,
    spritepackSheetH: 738,
    // 6-col × 3-row grid; Idle row is row 0 (frames 0-5)
    spritepackFrameW: 225,
    spritepackFrameH: 246,
    spritepackFrameRowOffsets: [0],
    spriteAlt: 'Grimmchild idle',
  },
  experience: {
    mapSrc: '/hollow-knight/deepnest.jpg',
    areaName: 'Deepnest',
    npcSrc: '/hollow-knight/nav-experience.png',
    npcAlt: 'Cornifer',
  },
  contact: {
    mapSrc: '/hollow-knight/resting grounds.jpg',
    areaName: 'Resting Grounds',
    npcSrc: '/hollow-knight/nav-contact.png',
    npcAlt: 'The Pale King',
  },
};

export default function HollowKnightBackground() {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const scrollYRef = useRef(0);
  const [parallaxOffset, setParallaxOffset] = useState(0);
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Detect active section via IntersectionObserver
  useEffect(() => {
    if (theme.id !== 'hollowknight') return;

    observerRef.current = new IntersectionObserver(
      (entries) => {
        let maxRatio = 0;
        let activeIdx = 0;

        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio > maxRatio) {
            maxRatio = entry.intersectionRatio;
            const idx = SECTIONS.findIndex((s) => s === entry.target.id);
            if (idx !== -1) activeIdx = idx;
          }
        });

        // Fallback: hero when near top
        if (window.scrollY < 100) {
          setActiveSection('hero');
        } else if (maxRatio > 0.1) {
          setActiveSection(SECTIONS[activeIdx] ?? 'hero');
        }
      },
      {
        rootMargin: '-20% 0px -60% 0px',
        threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
      }
    );

    SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observerRef.current?.observe(el);
    });

    return () => observerRef.current?.disconnect();
  }, [theme.id]);

  // Parallax scroll effect
  useEffect(() => {
    if (theme.id !== 'hollowknight') return;

    const handleScroll = () => {
      scrollYRef.current = window.scrollY;
      setParallaxOffset(window.scrollY * 0.12);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [theme.id]);

  if (!mounted || theme.id !== 'hollowknight') return null;

  const currentMap = SECTION_MAPS[activeSection] ?? SECTION_MAPS.hero;

  return (
    <div className="hk-background" aria-hidden="true">
      {/* Deep void background */}
      <div className="hk-void-bg" />

      {/* Main active map — full screen, subtle parallax */}
      <div
        className="hk-map-layer hk-map-layer-active"
        style={{ transform: `translateY(${-parallaxOffset * 0.5}px)` }}
      >
        <div className="hk-map-container">
          <Image
            src={currentMap.mapSrc}
            alt=""
            fill
            priority
            sizes="100vw"
            className="hk-map-image"
            style={{ objectFit: 'cover' }}
          />
        </div>
      </div>

      {/* Secondary ambient map layer — slower parallax, more faded */}
      <div
        className="hk-map-layer hk-map-layer-ambient"
        style={{ transform: `translateY(${-parallaxOffset * 0.2}px)` }}
      >
        <div className="hk-map-container">
          <Image
            src={currentMap.mapSrc}
            alt=""
            fill
            sizes="100vw"
            className="hk-map-image hk-map-image-ambient"
            style={{ objectFit: 'cover' }}
          />
        </div>
      </div>

      {/* Map border frame */}
      <div className="hk-map-frame">
        <div className="hk-map-corner hk-map-corner-tl" />
        <div className="hk-map-corner hk-map-corner-tr" />
        <div className="hk-map-corner hk-map-corner-bl" />
        <div className="hk-map-corner hk-map-corner-br" />
        <div className="hk-map-border-top" />
        <div className="hk-map-border-bottom" />
        <div className="hk-map-border-left" />
        <div className="hk-map-border-right" />
      </div>

      {/* Immersive vignette */}
      <div className="hk-vignette" />

      {/* Subtle rain / infection particles */}
      <div className="hk-rain">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="hk-rain-drop"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 8}s`,
              animationDuration: `${4 + Math.random() * 4}s`,
            }}
          />
        ))}
      </div>

      {/* Floating dust particles */}
      <div className="hk-dust">
        {[...Array(14)].map((_, i) => (
          <div
            key={i}
            className="hk-dust-particle"
            style={{
              left: `${5 + i * 7}%`,
              top: `${8 + (i % 5) * 20}%`,
              animationDelay: `${i * 0.6}s`,
              animationDuration: `${7 + i * 1.2}s`,
            }}
          />
        ))}
      </div>

      {/* Atmospheric sprite decorations — sprite-sheet animation */}
      {currentMap.spritepackSrc && currentMap.spritepackSheetW && currentMap.spritepackSheetH && (
        <div className="hk-sprite-decorations">
          {Array.from({ length: 3 }).map((_, i) => {
            const placements = [
              { left: 8,  top: 70, size: 80, opacity: 0.88, animDelay: '0s' },
              { left: 72, top: 22, size: 48, opacity: 0.52, animDelay: '1.2s' },
              { left: 44, top: 52, size: 64, opacity: 0.65, animDelay: '2.4s' },
            ];
            const pos = placements[i] ?? {
              left: 15 + i * 25,
              top: 20 + i * 25,
              size: 32,
              opacity: 0.6,
              animDelay: `${i * 1.2}s`,
            };
            const frameW = currentMap.spritepackFrameW || 32;
            const frameH = currentMap.spritepackFrameH || 32;
            const sheetW = currentMap.spritepackSheetW!;
            const sheetH = currentMap.spritepackSheetH!;
            const frameRowOffsets = currentMap.spritepackFrameRowOffsets || [0];
            const numFrames = frameRowOffsets.length;
            // Scale so the frame width fills the element
            const scale = pos.size / frameW;
            const bgW = Math.round(sheetW * scale);
            const bgH = Math.round(sheetH * scale);
            const displayH = Math.round(frameH * scale);
            const bgpY = Math.round(frameRowOffsets[0] * scale);
            return (
              <div
                key={i}
                className="hk-sprite-idle hk-sprite-float"
                style={{
                  '--hk-sheet': `url(${currentMap.spritepackSrc})`,
                  '--hk-bg-w': `${bgW}px`,
                  '--hk-bg-h': `${bgH}px`,
                  '--hk-bgp-x': `0px`,
                  '--hk-bgp-y': `-${bgpY}px`,
                  left: `${pos.left}%`,
                  top: `${pos.top}%`,
                  width: `${pos.size}px`,
                  height: `${displayH}px`,
                  opacity: pos.opacity,
                  animation: 'hk-sprite-float 4s ease-in-out infinite',
                  animationDelay: pos.animDelay,
                  filter: 'drop-shadow(0 0 6px rgba(160,190,255,0.25))',
                } as CSSProperties}
                aria-hidden="true"
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
