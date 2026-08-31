'use client';

import { useEffect, useRef } from 'react';
import { useTheme } from '@/components/providers/ThemeProvider';
import { usePathname } from 'next/navigation';

export default function OsuSoundEffects() {
  const { theme } = useTheme();
  const pathname = usePathname();
  const audioContextRef = useRef<AudioContext | null>(null);
  const previousPathRef = useRef(pathname);

  useEffect(() => {
    if (theme.id !== 'osu') return;

    // Initialize Web Audio API
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }

    return () => {
      if (audioContextRef.current) {
        audioContextRef.current.close();
        audioContextRef.current = null;
      }
    };
  }, [theme.id]);

  // Play osu! UI click sound
  const playClickSound = () => {
    if (theme.id !== 'osu' || !audioContextRef.current) return;

    const ctx = audioContextRef.current;
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    // osu! click sound characteristics: short, bright, percussive
    oscillator.frequency.setValueAtTime(1200, ctx.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(800, ctx.currentTime + 0.05);

    gainNode.gain.setValueAtTime(0.3, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);

    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + 0.1);
  };

  // Play page transition sound
  const playPageTransitionSound = () => {
    if (theme.id !== 'osu' || !audioContextRef.current) return;

    const ctx = audioContextRef.current;
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    // Swoosh sound for page transitions
    oscillator.frequency.setValueAtTime(400, ctx.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(1600, ctx.currentTime + 0.15);

    gainNode.gain.setValueAtTime(0.2, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.2);

    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + 0.2);
  };

  // Detect section changes
  useEffect(() => {
    if (theme.id !== 'osu') return;

    if (pathname !== previousPathRef.current) {
      playPageTransitionSound();
      previousPathRef.current = pathname;
    }
  }, [pathname, theme.id]);

  // Add click sound to all interactive elements
  useEffect(() => {
    if (theme.id !== 'osu') return;

    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.getAttribute('role') === 'button' ||
        target.closest('a, button, [role="button"]')
      ) {
        playClickSound();
      }
    };

    document.addEventListener('click', handleClick);

    return () => {
      document.removeEventListener('click', handleClick);
    };
  }, [theme.id]);

  // Add section scroll sound
  useEffect(() => {
    if (theme.id !== 'osu') return;

    let lastScrollY = window.scrollY;
    let scrollTimeout: NodeJS.Timeout;
    const sections = document.querySelectorAll('section[id]');
    const sectionPositions = Array.from(sections).map(section => ({
      id: section.id,
      top: (section as HTMLElement).offsetTop,
    }));

    const handleScroll = () => {
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        const currentScrollY = window.scrollY;
        const scrollDelta = Math.abs(currentScrollY - lastScrollY);

        // Play sound if scrolled significantly and crossed a section boundary
        if (scrollDelta > 100) {
          const currentSection = sectionPositions.find((section, index) => {
            const nextSection = sectionPositions[index + 1];
            return (
              currentScrollY >= section.top &&
              (!nextSection || currentScrollY < nextSection.top)
            );
          });

          const lastSection = sectionPositions.find((section, index) => {
            const nextSection = sectionPositions[index + 1];
            return (
              lastScrollY >= section.top &&
              (!nextSection || lastScrollY < nextSection.top)
            );
          });

          if (currentSection && lastSection && currentSection.id !== lastSection.id) {
            playPageTransitionSound();
          }
        }

        lastScrollY = currentScrollY;
      }, 150);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(scrollTimeout);
    };
  }, [theme.id]);

  return null; // This component only manages sounds, no visual output
}
