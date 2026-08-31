'use client';

import { motion } from 'framer-motion';
import { portfolioData } from '@/data/portfolio';
import { ArrowDown, MousePointerClick, Code2 } from 'lucide-react';
import { useTheme } from '@/components/providers/ThemeProvider';
import { useYakuzaStyle } from '@/components/ui/YakuzaHUD';
import { YakuzaStyles } from '@/data/yakuza-styles';
import { useCallback, useEffect, useState } from 'react';

export default function Hero() {
  const { theme } = useTheme();
  const isOsuTheme = theme.id === 'osu';
  const isHkTheme = theme.id === 'hollowknight';
  const isYakuzaTheme = theme.id === 'yakuza';
  const { yakuzaStyle } = useYakuzaStyle();
  const styleConfig = YakuzaStyles.find((s) => s.id === yakuzaStyle) ?? YakuzaStyles[0];

  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  // Apply Yakuza body class for CSS
  useEffect(() => {
    if (isYakuzaTheme) {
      document.body.classList.add('yakuza-theme');
      document.body.classList.add(`yakuza-${yakuzaStyle}`);
    } else {
      document.body.classList.remove('yakuza-theme');
      for (const s of ['prowler', 'rush', 'dragon', 'beast'] as const) {
        document.body.classList.remove(`yakuza-${s}`);
      }
    }
    return () => {
      document.body.classList.remove('yakuza-theme');
      for (const s of ['prowler', 'rush', 'dragon', 'beast'] as const) {
        document.body.classList.remove(`yakuza-${s}`);
      }
    };
  }, [isYakuzaTheme, yakuzaStyle]);

  // Hero entrance animation based on style
  const getHeroDelay = useCallback(() => {
    if (isOsuTheme) return 0.4;
    if (isYakuzaTheme) return 0.1;
    return 0;
  }, [isOsuTheme, isYakuzaTheme]);

  const getHeroAnimation = useCallback(() => {
    if (!isYakuzaTheme) return {};
    if (styleConfig.entrance === 'slideLeft') {
      return {
        initial: { opacity: 0, x: -60 },
        animate: { opacity: 1, x: 0 },
        transition: { duration: 0.4, ease: [0.34, 1.56, 0.64, 1] as any },
      };
    }
    if (styleConfig.entrance === 'zoomBounce') {
      return {
        initial: { opacity: 0, scale: 0.7, filter: 'blur(8px)' },
        animate: { opacity: 1, scale: 1, filter: 'blur(0px)' },
        transition: { duration: 0.6, ease: [0.34, 1.56, 0.64, 1] as any },
      };
    }
    if (styleConfig.entrance === 'fade') {
      return {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.8, ease: 'easeOut' },
      };
    }
    return {};
  }, [isYakuzaTheme, styleConfig.entrance]);

  const heroAnim = getHeroAnimation();

  return (
    <section
      id="hero"
      className={`relative flex flex-col items-center justify-center px-4 pt-8 pb-16 overflow-hidden ${
        isOsuTheme ? 'min-h-screen' : 'min-h-[calc(100vh-400px)]'
      } ${isYakuzaTheme ? 'yakuza-hero' : ''}`}
    >
      {/* Yakuza hero kanji background */}
      {isYakuzaTheme && (
        <div className="yakuza-hero-kanji" aria-hidden="true">
          <span
            className="yakuza-hero-kanji-text"
            style={{
              color:
                yakuzaStyle === 'prowler' ? '#c84bf5' :
                yakuzaStyle === 'rush' ? '#ff2d2d' :
                yakuzaStyle === 'dragon' ? '#ffd700' : '#ff0000',
              opacity: yakuzaStyle === 'beast' ? 0.12 : 0.06,
              animation: yakuzaStyle === 'beast' ? 'yakuza-beast-jitter 0.15s linear infinite' : 'none',
            }}
          >
            {styleConfig.heroKanji}
          </span>
        </div>
      )}

      {/* Hollow Knight atmospheric layers */}
      {isHkTheme && (
        <>
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'radial-gradient(ellipse at 30% 40%, rgba(138,180,212,0.08) 0%, transparent 60%), radial-gradient(ellipse at 70% 60%, rgba(232,99,42,0.04) 0%, transparent 50%), linear-gradient(180deg, #05050a 0%, #08080c 40%, #0a0a14 100%)',
            }}
          />
          <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
            {Array.from({ length: 12 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 rounded-full bg-[#8AB4F8]"
                style={{
                  left: `${8 + i * 8}%`,
                  top: `${20 + (i % 4) * 18}%`,
                  opacity: 0.3,
                  boxShadow: '0 0 6px rgba(138,180,212,0.6)',
                }}
                animate={{
                  y: [0, -20, 0],
                  x: [0, 8, 0],
                  opacity: [0.2, 0.6, 0.2],
                }}
                transition={{
                  duration: 4 + (i % 3) * 1.5,
                  repeat: Infinity,
                  delay: i * 0.4,
                  ease: 'easeInOut',
                }}
              />
            ))}
          </div>
          <div className="absolute top-8 left-8 w-16 h-16 border-t-2 border-l-2 border-[rgba(138,180,212,0.25)] pointer-events-none" />
          <div className="absolute top-8 right-8 w-16 h-16 border-t-2 border-r-2 border-[rgba(138,180,212,0.25)] pointer-events-none" />
          <div className="absolute bottom-8 left-8 w-16 h-16 border-b-2 border-l-2 border-[rgba(138,180,212,0.25)] pointer-events-none" />
          <div className="absolute bottom-8 right-8 w-16 h-16 border-b-2 border-r-2 border-[rgba(138,180,212,0.25)] pointer-events-none" />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: 'radial-gradient(ellipse at center, transparent 40%, rgba(4,4,8,0.6) 100%)' }}
          />
        </>
      )}

      {/* Main hero content */}
      <motion.div
        initial={mounted ? heroAnim.initial ?? { opacity: 0, y: isOsuTheme ? 20 : 30 } : { opacity: 1, y: 0 }}
        animate={mounted ? heroAnim.animate ?? { opacity: 1, y: 0 } : {}}
        transition={(heroAnim.transition ?? { duration: 0.8, ease: 'easeOut' }) as any}
        className={`text-center max-w-3xl relative z-10 ${isOsuTheme ? 'hero-content z-5 relative' : ''} ${isYakuzaTheme ? 'yakuza-hero-content' : ''}`}
      >
        {/* Name */}
        <motion.h1
          className={`mb-4 tracking-tight font-bold ${
            isOsuTheme
              ? 'font-display text-[clamp(3rem,8vw,6rem)] text-[var(--color-foreground)] drop-shadow-[0_0_40px_rgba(242,24,57,0.7)]'
              : isHkTheme
              ? 'font-display text-5xl md:text-7xl lg:text-8xl text-[var(--color-foreground)]'
              : isYakuzaTheme
              ? 'font-display text-5xl md:text-7xl lg:text-8xl uppercase tracking-[0.05em]'
              : 'font-mono text-5xl md:text-7xl lg:text-8xl text-[var(--color-foreground)]'
          }`}
          style={
            isHkTheme
              ? { textShadow: '0 0 30px rgba(138,180,212,0.5), 0 0 60px rgba(138,180,212,0.2)', fontFamily: 'var(--font-display)', letterSpacing: '0.05em' }
              : isYakuzaTheme
              ? {
                  fontFamily: 'var(--font-orbitron, monospace)',
                  textShadow:
                    yakuzaStyle === 'prowler' ? '0 0 20px rgba(200,75,245,0.5), 0 0 40px rgba(200,75,245,0.2)' :
                    yakuzaStyle === 'rush' ? '0 0 20px rgba(255,45,45,0.6), 0 0 40px rgba(255,45,45,0.3)' :
                    yakuzaStyle === 'dragon' ? '0 0 20px rgba(255,215,0,0.6), 0 0 40px rgba(255,215,0,0.3)' :
                    '0 0 20px rgba(255,0,0,0.6), 0 0 40px rgba(255,0,0,0.3)',
                  letterSpacing: yakuzaStyle === 'rush' ? '0.05em' : '0.02em',
                }
              : undefined
          }
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: getHeroDelay() + 0.2 }}
        >
          {portfolioData.hero.name}
        </motion.h1>

        {/* Title */}
        <motion.p
          className={`mb-6 font-light ${
            isOsuTheme
              ? 'text-[clamp(1.125rem,2.5vw,1.5rem)] text-[var(--color-muted-foreground)] max-w-2xl mx-auto'
              : isHkTheme
              ? 'font-display text-2xl md:text-3xl lg:text-4xl text-[rgba(138,180,212,0.8)] tracking-[0.2em] uppercase'
              : isYakuzaTheme
              ? `font-display text-2xl md:text-3xl lg:text-4xl uppercase tracking-[0.15em] ${
                  yakuzaStyle === 'rush' ? 'text-[var(--color-accent)]' : 'text-[var(--color-muted-foreground)]'
                }`
              : 'text-2xl md:text-3xl lg:text-4xl text-[var(--color-muted-foreground)]'
          }`}
          style={
            isHkTheme
              ? { fontFamily: 'var(--font-display)', letterSpacing: '0.2em' }
              : isYakuzaTheme
              ? {
                  fontFamily: 'var(--font-orbitron, monospace)',
                  letterSpacing: '0.15em',
                  textShadow:
                    yakuzaStyle === 'prowler' ? '0 0 10px rgba(200,75,245,0.4)' :
                    yakuzaStyle === 'rush' ? '0 0 10px rgba(255,45,45,0.5)' :
                    yakuzaStyle === 'dragon' ? '0 0 10px rgba(255,215,0,0.5)' :
                    '0 0 10px rgba(255,0,0,0.5)',
                }
              : undefined
          }
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: getHeroDelay() + 0.4 }}
        >
          {isYakuzaTheme ? styleConfig.heroTitle : portfolioData.hero.title}
        </motion.p>

        {/* HK Area Banner */}
        {isHkTheme && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="inline-flex flex-col items-center gap-1 px-6 py-3 mb-6 border border-[rgba(138,180,212,0.25)] bg-[rgba(8,8,12,0.85)] backdrop-blur-sm"
            style={{ boxShadow: '0 0 20px rgba(138,180,212,0.1), inset 0 0 20px rgba(138,180,212,0.05)' }}
          >
            <span className="font-display text-xs tracking-[0.3em] uppercase text-[rgba(138,180,212,0.6)]">The City of Threads</span>
            <span className="font-display text-sm tracking-[0.15em] uppercase text-[var(--color-primary)]" style={{ textShadow: '0 0 10px rgba(138,180,212,0.6)' }}>
              {portfolioData.hero.subtitle}
            </span>
          </motion.div>
        )}

        {/* Yakuza tagline */}
        {isYakuzaTheme && (
          <motion.p
            className="mb-8 text-base md:text-lg max-w-xl mx-auto font-mono"
            style={{
              color: 'var(--color-muted-foreground)',
              opacity: 0.7,
              fontStyle: 'italic',
            }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: getHeroDelay() + 0.5 }}
          >
            &ldquo;{styleConfig.heroTagline}&rdquo;
          </motion.p>
        )}

        {/* Tagline (non-Yakuza) */}
        {!isYakuzaTheme && (
          <motion.p
            className={`mb-10 leading-relaxed ${
              isOsuTheme
                ? 'text-[clamp(1rem,2vw,1.25rem)] text-[var(--color-muted-foreground)] max-w-2xl mx-auto'
                : isHkTheme
                ? 'font-sans text-lg text-[rgba(200,200,212,0.7)] max-w-2xl mx-auto'
                : 'text-lg md:text-xl text-[var(--color-muted-foreground)] max-w-2xl mx-auto'
            }`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: isOsuTheme ? 1.0 : 0.6 }}
          >
            {portfolioData.hero.tagline}
          </motion.p>
        )}

        {/* CTA Button */}
        <motion.a
          href={portfolioData.hero.ctaLink}
          className={`inline-flex items-center gap-2 px-8 py-4 font-medium text-lg transition-all duration-300 hover:scale-105 ${
            isOsuTheme
              ? 'rounded-full font-display font-semibold bg-[var(--color-primary)] text-[var(--color-primary-foreground)] hover:shadow-[0_0_50px_rgba(242,24,57,0.8)] border-none cta-button'
              : isHkTheme
              ? 'font-display uppercase tracking-[0.15em] bg-[rgba(138,180,212,0.12)] text-[var(--color-primary)] border border-[rgba(138,180,212,0.4)] hover:bg-[rgba(138,180,212,0.22)] hover:shadow-[0_0_30px_rgba(138,180,212,0.3)] rounded-none'
              : isYakuzaTheme
              ? `font-display uppercase tracking-[0.15em] ${
                  yakuzaStyle === 'rush'
                    ? 'bg-[var(--color-primary)] text-[var(--color-primary-foreground)] border-none rounded-none skew-x-[-2deg]'
                    : yakuzaStyle === 'dragon'
                    ? 'bg-transparent text-[var(--color-primary)] border-2 border-[var(--color-primary)] hover:bg-[rgba(255,215,0,0.1)]'
                    : yakuzaStyle === 'beast'
                    ? 'bg-[var(--color-accent)] text-[var(--color-background)] border-none rounded-none font-bold'
                    : 'bg-transparent text-[var(--color-primary)] border border-[var(--color-primary)] hover:bg-[rgba(200,75,245,0.1)]'
                }`
              : 'font-mono bg-[var(--color-primary)] text-[var(--color-primary-foreground)] hover:bg-[var(--color-primary)]/90 hover:shadow-[0_0_30px_var(--color-primary)] border border-[var(--color-primary)]/30'
          }`}
          style={
            isYakuzaTheme && yakuzaStyle === 'rush'
              ? { transform: 'skewX(-2deg)', boxShadow: '6px 0 0 var(--color-primary)' }
              : isYakuzaTheme && yakuzaStyle === 'dragon'
              ? { textShadow: '0 0 10px rgba(255,215,0,0.5)' }
              : undefined
          }
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: getHeroDelay() + 0.8 }}
          whileHover={{ scale: isOsuTheme ? 1.05 : 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          {portfolioData.hero.ctaText}
          <ArrowDown className="w-5 h-5" />
        </motion.a>

        {/* HK Quest trigger hint */}
        {isHkTheme && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 1.4 }}
            className="mt-6 flex items-center gap-2 text-[rgba(138,180,212,0.4)] font-mono text-xs tracking-widest uppercase"
          >
            <Code2 className="w-3 h-3" />
            <span>Scroll to explore the kingdom</span>
          </motion.div>
        )}

        {/* Yakuza style hint */}
        {isYakuzaTheme && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 1.2 }}
            className="mt-6 flex items-center gap-3 text-xs font-mono tracking-widest uppercase"
            style={{ color: 'var(--color-muted-foreground)', opacity: 0.5 }}
          >
            <span>P</span><span className="opacity-30">/</span>
            <span>R</span><span className="opacity-30">/</span>
            <span>D</span><span className="opacity-30">/</span>
            <span>B</span>
            <span className="mx-1">—</span>
            <span>Switch Style</span>
          </motion.div>
        )}
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className={`absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 ${
          isOsuTheme ? 'text-[var(--color-muted-foreground)]/60' : isHkTheme ? 'text-[rgba(138,180,212,0.5)]' : isYakuzaTheme ? 'text-[var(--color-muted-foreground)]/40' : 'text-[var(--color-muted-foreground)]'
        }`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: getHeroDelay() + 1.2 }}
      >
        <MousePointerClick className={`w-6 h-6 ${isHkTheme ? 'text-[#8AB4F8]' : isYakuzaTheme ? 'text-[var(--color-primary)]' : ''} animate-bounce`} />
        <span className="font-mono text-sm uppercase tracking-widest" style={isHkTheme ? { color: '#8AB4F8', textShadow: '0 0 8px rgba(138,180,212,0.5)' } : isYakuzaTheme ? { color: 'var(--color-primary)', textShadow: '0 0 8px var(--color-primary)' } : {}}>
          Scroll
        </span>
      </motion.div>

      {/* Floating code snippets (only for non-osu, non-yakuza themes) */}
      {!isOsuTheme && !isYakuzaTheme && !isHkTheme && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
          {[
            'const portfolio = () => <Hero />;',
            'console.log("Welcome!");',
            'git commit -m "feat: add magic"',
            'npm run deploy -- --prod',
            'docker build -t portfolio .',
            'SELECT * FROM projects;',
          ].map((snippet, i) => (
            <motion.div
              key={i}
              className="absolute font-mono text-xs whitespace-nowrap select-none"
              style={{
                left: `${10 + Math.random() * 80}%`,
                top: `${15 + Math.random() * 70}%`,
                color: 'var(--color-primary)',
                opacity: 0.2,
              }}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: [0, 0.3, 0], scale: [0.5, 1, 0.5] }}
              transition={{ duration: 8 + Math.random() * 4, repeat: Infinity, delay: Math.random() * 3 }}
            >
              {snippet}
            </motion.div>
          ))}
        </div>
      )}
    </section>
  );
}
