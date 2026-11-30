'use client';

import { motion } from 'framer-motion';
import { portfolioData } from '@/data/portfolio';
import { Code, Zap, Coffee, Heart, Terminal } from 'lucide-react';
import { useTheme } from '@/components/providers/ThemeProvider';

const statIcons = {
  'Years Experience': Code,
  'Projects Completed': Zap,
  'Technologies': Coffee,
  'Coffee Consumed': Heart,
};

export default function About() {
  const { theme } = useTheme();
  const isHkTheme = theme.id === 'hollowknight';

  return (
    <section id="about" className="py-20 px-4 relative overflow-hidden">
      {/* HK atmospheric background */}
      {isHkTheme && (
        <>
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'radial-gradient(ellipse at 20% 50%, rgba(138,180,212,0.05) 0%, transparent 50%), radial-gradient(ellipse at 80% 30%, rgba(232,99,42,0.03) 0%, transparent 40%)',
            }}
          />
          <div className="absolute top-12 left-12 w-24 h-24 border-t-2 border-l-2 border-[rgba(138,180,212,0.2)] pointer-events-none" />
          <div className="absolute top-12 right-12 w-24 h-24 border-t-2 border-r-2 border-[rgba(138,180,212,0.2)] pointer-events-none" />
          <div className="absolute bottom-12 left-12 w-24 h-24 border-b-2 border-l-2 border-[rgba(138,180,212,0.2)] pointer-events-none" />
          <div className="absolute bottom-12 right-12 w-24 h-24 border-b-2 border-r-2 border-[rgba(138,180,212,0.2)] pointer-events-none" />
        </>
      )}

      {/* Non-HK subtle bg */}
      {!isHkTheme && (
        <div className="absolute inset-0 bg-[var(--color-muted)]/50 border-y border-[var(--color-border)] pointer-events-none" />
      )}

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            {isHkTheme && <Terminal className="w-5 h-5 text-[#8AB4F8]" />}
            <span className={`font-mono text-sm uppercase tracking-[0.3em] ${isHkTheme ? 'text-[#8AB4F8]' : 'text-[var(--color-primary)]'}`}>
              {isHkTheme ? 'The Traveler' : portfolioData.about.title}
            </span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-[var(--color-foreground)] mt-2 mb-6">
            {isHkTheme ? 'About the Vessel' : 'Get to know me'}
          </h2>
          {isHkTheme && (
            <div className="w-32 h-px bg-gradient-to-r from-transparent via-[rgba(138,180,212,0.4)] to-transparent mx-auto mb-6" />
          )}
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Description */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            {/* HK quest log card */}
            {isHkTheme ? (
              <div
                className="p-6 border border-[rgba(138,180,212,0.2)] bg-[rgba(12,12,20,0.85)] backdrop-blur-sm"
                style={{ boxShadow: '0 0 30px rgba(0,0,0,0.5), inset 0 0 30px rgba(8,8,12,0.3)' }}
              >
                <div className="flex items-center gap-2 mb-4 pb-3 border-b border-[rgba(138,180,212,0.15)]">
                  <Terminal className="w-4 h-4 text-[#8AB4F8]" />
                  <span className="font-display text-xs tracking-[0.2em] uppercase text-[rgba(138,180,212,0.6)]">Journal Entry</span>
                </div>
                {portfolioData.about.description.map((text, i) => (
                  <p key={i} className="text-[rgba(200,200,212,0.75)] text-base leading-relaxed mb-3 last:mb-0">
                    {text}
                  </p>
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {portfolioData.about.description.map((text, i) => (
                  <p key={i} className="text-[var(--color-muted-foreground)] text-lg leading-relaxed">
                    {text}
                  </p>
                ))}
              </div>
            )}

            {/* Tech Tags */}
            <div className="flex flex-wrap gap-2">
              {['React', 'TypeScript', 'Next.js', 'Tailwind', 'Node.js', 'PostgreSQL', 'Docker', 'AWS', 'GraphQL', 'Git'].map((tech) => (
                <span
                  key={tech}
                  className={`px-3 py-1.5 text-xs font-mono transition-all duration-300 hover:scale-105 ${
                    isHkTheme
                      ? 'border border-[rgba(138,180,212,0.2)] text-[rgba(138,180,212,0.7)] bg-[rgba(138,180,212,0.05)] hover:border-[rgba(138,180,212,0.5)] hover:text-[#8AB4F8] hover:shadow-[0_0_10px_rgba(138,180,212,0.2)]'
                      : 'badge hover:border-[var(--color-primary)]/50 hover:text-[var(--color-primary)]'
                  }`}
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4">
            {portfolioData.about.stats.map((stat, i) => {
              const Icon = statIcons[stat.label as keyof typeof statIcons];
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                  className={`group text-center p-6 transition-all duration-300 ${
                    isHkTheme
                      ? 'border border-[rgba(138,180,212,0.15)] bg-[rgba(12,12,20,0.8)] backdrop-blur-sm hover:border-[rgba(138,180,212,0.4)] hover:shadow-[0_0_20px_rgba(138,180,212,0.15)]'
                      : 'card group hover:border-[var(--color-primary)]/50'
                  }`}
                  style={isHkTheme ? { boxShadow: '0 0 20px rgba(0,0,0,0.5), inset 0 0 20px rgba(8,8,12,0.3)' } : undefined}
                >
                  {Icon && (
                    <div className={`w-10 h-10 mx-auto mb-3 rounded-lg flex items-center justify-center transition-all duration-300 ${
                      isHkTheme ? 'bg-[rgba(138,180,212,0.1)] border border-[rgba(138,180,212,0.2)]' : 'bg-[var(--color-secondary)]'
                    }`}>
                      <Icon className={`w-5 h-5 transition-all duration-300 ${
                        isHkTheme ? 'text-[#8AB4F8] group-hover:scale-110' : 'text-[var(--color-primary)] group-hover:scale-110'
                      }`} />
                    </div>
                  )}
                  <div className={`text-3xl font-bold mb-1 ${isHkTheme ? 'text-[var(--color-primary)]' : 'text-[var(--color-foreground)]'}`}>
                    {stat.value}
                  </div>
                  <div className={`text-xs uppercase tracking-widest ${isHkTheme ? 'text-[rgba(138,180,212,0.5)]' : 'text-[var(--color-muted-foreground)]'}`}>
                    {stat.label}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
