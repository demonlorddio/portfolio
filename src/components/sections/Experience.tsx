'use client';

import { motion } from 'framer-motion';
import { portfolioData } from '@/data/portfolio';
import { Briefcase, Building2, Calendar, Map as MapIcon, CheckCircle, Terminal } from 'lucide-react';
import { useTheme } from '@/components/providers/ThemeProvider';

export default function Experience() {
  const { theme } = useTheme();
  const isHkTheme = theme.id === 'hollowknight';

  return (
    <section id="experience" className="py-24 px-4 relative overflow-hidden">
      {/* HK atmospheric bg */}
      {isHkTheme && (
        <>
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'radial-gradient(ellipse at 50% 20%, rgba(138,180,212,0.06) 0%, transparent 50%), radial-gradient(ellipse at 30% 80%, rgba(232,99,42,0.03) 0%, transparent 40%)',
            }}
          />
          <div className="absolute top-12 left-12 w-20 h-20 border-t-2 border-l-2 border-[rgba(138,180,212,0.15)] pointer-events-none" />
          <div className="absolute top-12 right-12 w-20 h-20 border-t-2 border-r-2 border-[rgba(138,180,212,0.15)] pointer-events-none" />
        </>
      )}

      {/* Non-HK bg */}
      {!isHkTheme && (
        <div className="absolute inset-0 bg-[var(--color-muted)]/50 border-y border-[var(--color-border)] pointer-events-none" />
      )}

      <div className="max-w-4xl mx-auto relative z-10">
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
              {isHkTheme ? 'The Waybill' : 'Experience'}
            </span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-[var(--color-foreground)] mt-2 mb-6">
            {isHkTheme ? 'My Journey' : 'My Journey'}
          </h2>
          {isHkTheme && <div className="w-24 h-px bg-gradient-to-r from-transparent via-[rgba(138,180,212,0.4)] to-transparent mx-auto" />}
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div
            className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px"
            style={{
              background: isHkTheme
                ? 'linear-gradient(to bottom, transparent, rgba(138,180,212,0.4) 10%, rgba(138,180,212,0.4) 90%, transparent)'
                : 'var(--color-border)',
            }}
          />

          {portfolioData.experience.map((exp, i) => (
            <motion.div
              key={exp.role}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: i * 0.2 }}
              className={`relative mb-12 pl-12 md:pl-0 md:w-1/2 ${
                i % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:ml-auto md:pl-12'
              }`}
            >
              {/* Timeline dot */}
              <div
                className={`absolute top-8 w-4 h-4 rounded-full border-4 transition-all duration-300 ${
                  i % 2 === 0 ? 'md:-right-2' : 'md:-left-2'
                }`}
                style={{
                  background: isHkTheme ? 'rgba(138,180,212,0.8)' : 'var(--color-primary)',
                  borderColor: isHkTheme ? 'rgba(8,8,12,0.9)' : 'var(--color-background)',
                  boxShadow: isHkTheme ? '0 0 15px rgba(138,180,212,0.5)' : 'none',
                }}
              />

              <div
                className={`group p-6 transition-all duration-300 ${
                  isHkTheme
                    ? 'border border-[rgba(42,42,58,0.6)] bg-[rgba(12,12,20,0.85)] backdrop-blur-sm hover:border-[rgba(138,180,212,0.4)] hover:shadow-[0_0_30px_rgba(138,180,212,0.15)]'
                    : 'card group hover:border-[var(--color-primary)]/50'
                }`}
                style={isHkTheme ? { boxShadow: '0 0 20px rgba(0,0,0,0.5), inset 0 0 30px rgba(8,8,12,0.3)' } : undefined}
              >
                {/* Company & Period */}
                <div className={`flex items-center gap-2 text-sm mb-2 ${i % 2 === 0 ? 'md:justify-end' : ''}`}>
                  {i % 2 !== 0 && <Building2 className="w-4 h-4 flex-shrink-0" />}
                  <span className={isHkTheme ? 'text-[rgba(138,180,212,0.5)] font-mono' : 'text-[var(--color-muted-foreground)]'}>
                    {exp.company}
                  </span>
                  <span className={isHkTheme ? 'text-[rgba(138,180,212,0.3)]' : 'text-[var(--color-muted-foreground)]'}>•</span>
                  <Calendar className="w-4 h-4 flex-shrink-0" />
                  <span className={isHkTheme ? 'text-[rgba(138,180,212,0.5)] font-mono' : 'text-[var(--color-muted-foreground)]'}>
                    {exp.period}
                  </span>
                  {i % 2 === 0 && <Building2 className="w-4 h-4 flex-shrink-0" />}
                </div>

                {/* Role */}
                <h3 className={`font-display text-xl font-bold mb-3 ${isHkTheme ? 'text-[var(--color-foreground)]' : 'text-[var(--color-foreground)]'}`}>
                  {exp.role}
                </h3>

                {/* Description */}
                <p className={`mb-6 leading-relaxed ${isHkTheme ? 'text-[rgba(200,200,212,0.6)]' : 'text-[var(--color-muted-foreground)]'}`}>
                  {exp.description}
                </p>

                {/* Technologies */}
                <div className={`flex flex-wrap gap-2 ${i % 2 === 0 ? 'md:justify-end' : ''}`}>
                  {exp.technologies.map((tech, ti) => (
                    <motion.span
                      key={tech}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: 0.3 + ti * 0.05 }}
                      className={`px-3 py-1.5 text-xs font-mono transition-all duration-300 ${
                        isHkTheme
                          ? 'border border-[rgba(138,180,212,0.15)] text-[rgba(138,180,212,0.6)] hover:border-[rgba(138,180,212,0.4)] hover:text-[#8AB4F8] hover:shadow-[0_0_8px_rgba(138,180,212,0.15)]'
                          : 'badge hover:border-[var(--color-primary)]/50 hover:text-[var(--color-primary)] transition-colors'
                      }`}
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
