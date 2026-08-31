'use client';

import { motion } from 'framer-motion';
import { portfolioData } from '@/data/portfolio';
import { Heart, Code, Terminal, Map as MapIcon } from 'lucide-react';
import { useTheme } from '@/components/providers/ThemeProvider';

export default function Footer() {
  const { theme } = useTheme();
  const isHkTheme = theme.id === 'hollowknight';
  const currentYear = new Date().getFullYear();

  return (
    <footer className={`py-16 px-4 border-t relative overflow-hidden ${
      isHkTheme
        ? 'border-[rgba(42,42,58,0.4)] bg-[rgba(6,6,10,0.95)]'
        : 'border-[var(--color-border)] bg-[var(--color-muted)]/30'
    }`}>
      {/* HK atmospheric bg */}
      {isHkTheme && (
        <>
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'radial-gradient(ellipse at 50% 50%, rgba(138,180,212,0.04) 0%, transparent 60%)',
            }}
          />
          <div className="absolute top-4 left-8 w-12 h-12 border-t-2 border-l-2 border-[rgba(138,180,212,0.12)] pointer-events-none" />
          <div className="absolute top-4 right-8 w-12 h-12 border-t-2 border-r-2 border-[rgba(138,180,212,0.12)] pointer-events-none" />
          <div className="absolute bottom-4 left-8 w-12 h-12 border-b-2 border-l-2 border-[rgba(138,180,212,0.12)] pointer-events-none" />
          <div className="absolute bottom-4 right-8 w-12 h-12 border-b-2 border-r-2 border-[rgba(138,180,212,0.12)] pointer-events-none" />
        </>
      )}

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Top Section */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8">
          {/* Logo / Name */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center md:text-left"
          >
            <h3 className={`text-xl font-bold ${isHkTheme ? 'font-display text-[var(--color-foreground)]' : 'font-mono text-[var(--color-foreground)]'}`}>
              {portfolioData.hero.name}
            </h3>
            <p className={`text-sm mt-1 ${isHkTheme ? 'text-[rgba(138,180,212,0.4)] font-mono text-xs tracking-widest uppercase' : 'text-[var(--color-muted-foreground)] text-sm'}`}>
              {portfolioData.hero.title}
            </p>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex items-center gap-3"
          >
            {portfolioData.socialLinks.slice(0, 4).map((link) => (
              <motion.a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-10 h-10 flex items-center justify-center transition-all duration-300 ${
                  isHkTheme
                    ? 'border border-[rgba(42,42,58,0.5)] text-[rgba(138,180,212,0.4)] hover:border-[rgba(138,180,212,0.5)] hover:text-[#8AB4F8] hover:shadow-[0_0_12px_rgba(138,180,212,0.2)] rounded-none'
                    : 'rounded-lg bg-[var(--color-card)] border border-[var(--color-border)] text-[var(--color-muted-foreground)] hover:text-[var(--color-primary)] hover:border-[var(--color-primary)]/50'
                }`}
                whileHover={{ y: -2, scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                aria-label={link.label}
              >
                <span className="text-sm font-mono">{link.label[0]}</span>
              </motion.a>
            ))}
          </motion.div>
        </div>

        {/* Divider */}
        <div
          className={`h-px mb-8 ${
            isHkTheme
              ? 'bg-gradient-to-r from-transparent via-[rgba(138,180,212,0.2)] to-transparent'
              : 'bg-gradient-to-r from-transparent via-[var(--color-border)] to-transparent'
          }`}
        />

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm"
        >
          <p className={`flex items-center gap-1 ${isHkTheme ? 'text-[rgba(138,180,212,0.3)] font-mono text-xs' : 'text-[var(--color-muted-foreground)]'}`}>
            <span className="text-xs tracking-widest uppercase">
              {isHkTheme ? `© ${currentYear} — The City of Threads` : `© ${currentYear} ${portfolioData.hero.name}. All rights reserved.`}
            </span>
          </p>
          <p className={`font-mono text-xs ${isHkTheme ? 'text-[rgba(138,180,212,0.25)]' : 'text-[var(--color-muted-foreground)]'}`}>
            {portfolioData.footer.madeWith}
          </p>
        </motion.div>

        {/* Back to top */}
        <motion.button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className={`mt-8 mx-auto flex items-center gap-2 px-6 py-3 text-sm transition-all duration-300 ${
            isHkTheme
              ? 'font-display uppercase tracking-[0.15em] border border-[rgba(138,180,212,0.3)] text-[rgba(138,180,212,0.5)] bg-transparent hover:border-[rgba(138,180,212,0.6)] hover:text-[#8AB4F8] hover:shadow-[0_0_20px_rgba(138,180,212,0.2)] rounded-none'
              : 'btn-secondary'
          }`}
          style={isHkTheme ? { letterSpacing: '0.15em' } : undefined}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          ↑ {isHkTheme ? 'Ascend' : 'Back to Top'}
        </motion.button>
      </div>
    </footer>
  );
}
