'use client';

import { useEffect, useRef, useState } from 'react';
import { portfolioData } from '@/data/portfolio';
import { useTheme } from '@/components/providers/ThemeProvider';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  opacity: number;
  color: string;
}

export default function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const [reducedMotion, setReducedMotion] = useState(false);
  const { theme } = useTheme();

  useEffect(() => {
    if (!portfolioData.effects.particlesEnabled) return;

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handleChange);

    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    if (!portfolioData.effects.particlesEnabled || reducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const particlesLocalRef = particlesRef;

    const createParticles = (width: number, height: number) => {
      const count = Math.min(100, Math.floor((width * height) / 15000));
      const colors = theme.effects.particleColors;

      return Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        radius: Math.random() * 2 + 0.5,
        opacity: Math.random() * 0.5 + 0.1,
        color: colors[Math.floor(Math.random() * colors.length)],
      }));
    };

    particlesLocalRef.current = createParticles(window.innerWidth, window.innerHeight);

    const connectParticles = (ctx: CanvasRenderingContext2D, particles: Particle[], width: number, height: number) => {
      const maxDistance = 120;
      const mouseX = width / 2;
      const mouseY = height / 2;

      const primaryColor = theme.colors.primary;

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < maxDistance) {
            const opacity = (1 - distance / maxDistance) * 0.15 * theme.effects.glowIntensity;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = hexToRgba(primaryColor, opacity);
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }

        const mouseDx = particles[i].x - mouseX;
        const mouseDy = particles[i].y - mouseY;
        const mouseDistance = Math.sqrt(mouseDx * mouseDx + mouseDy * mouseY);

        if (mouseDistance < 200) {
          const opacity = (1 - mouseDistance / 200) * 0.2 * theme.effects.glowIntensity;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(mouseX, mouseY);
          ctx.strokeStyle = hexToRgba(primaryColor, opacity);
          ctx.lineWidth = 0.3;
          ctx.stroke();
        }
      }
    };

    const hexToRgba = (hex: string, alpha: number): string => {
      const r = parseInt(hex.slice(1, 3), 16);
      const g = parseInt(hex.slice(3, 5), 16);
      const b = parseInt(hex.slice(5, 7), 16);
      return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    };

    const animate = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const width = canvas.width;
      const height = canvas.height;

      ctx.clearRect(0, 0, width, height);

      particlesLocalRef.current.forEach((particle) => {
        particle.x += particle.vx;
        particle.y += particle.vy;

        if (particle.x < 0) particle.x = width;
        if (particle.x > width) particle.x = 0;
        if (particle.y < 0) particle.y = height;
        if (particle.y > height) particle.y = 0;

        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        const particleRgba = hexToRgba(particle.color, particle.opacity);
        ctx.fillStyle = particleRgba;
        ctx.fill();

        ctx.shadowColor = particle.color;
        ctx.shadowBlur = 10 * theme.effects.glowIntensity;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.radius * 2, 0, Math.PI * 2);
        const glowRgba = hexToRgba(particle.color, particle.opacity * 0.3);
        ctx.fillStyle = glowRgba;
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      connectParticles(ctx, particlesLocalRef.current, width, height);

      animationRef.current = requestAnimationFrame(animate);
    };

    const resize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
      }
    };

    resize();
    animate();

    window.addEventListener('resize', resize);

    return () => {
      window.removeEventListener('resize', resize);
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [reducedMotion, theme]);

  if (!portfolioData.effects.particlesEnabled) return null;

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 -z-10 pointer-events-none"
      style={{ background: 'transparent' }}
      aria-hidden="true"
    />
  );
}