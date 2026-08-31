'use client';

import { motion } from 'framer-motion';
import { useTheme } from '@/components/providers/ThemeProvider';
import { useState, useCallback } from 'react';
import { portfolioData } from '@/data/portfolio';
import { Mail, MessageCircle, Copy, Check, ExternalLink, Link, Send, AtSign, User, Terminal, Map } from 'lucide-react';

const iconMap = {
  github: Link,
  linkedin: User,
  twitter: Send,
  mail: Mail,
  'message-circle': MessageCircle,
};

export default function Contact() {
  const { theme } = useTheme();
  const isHkTheme = theme.id === 'hollowknight';
  const [copied, setCopied] = useState<string | null>(null);

  const handleCopy = useCallback((text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(null), 2000);
  }, []);

  return (
    <section id="contact" className="py-24 px-4 relative overflow-hidden">
      {/* HK atmospheric bg */}
      {isHkTheme && (
        <>
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'radial-gradient(ellipse at 60% 40%, rgba(138,180,212,0.06) 0%, transparent 50%), radial-gradient(ellipse at 20% 70%, rgba(232,99,42,0.03) 0%, transparent 40%)',
            }}
          />
          <div className="absolute top-12 left-12 w-20 h-20 border-t-2 border-l-2 border-[rgba(138,180,212,0.15)] pointer-events-none" />
          <div className="absolute top-12 right-12 w-20 h-20 border-t-2 border-r-2 border-[rgba(138,180,212,0.15)] pointer-events-none" />
          <div className="absolute bottom-12 left-12 w-20 h-20 border-b-2 border-l-2 border-[rgba(138,180,212,0.15)] pointer-events-none" />
          <div className="absolute bottom-12 right-12 w-20 h-20 border-b-2 border-r-2 border-[rgba(138,180,212,0.15)] pointer-events-none" />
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
              {isHkTheme ? 'Send a Signal' : 'Contact'}
            </span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-[var(--color-foreground)] mt-2 mb-6">
            {isHkTheme ? 'Connect Across the Void' : "Let's Connect"}
          </h2>
          {isHkTheme && <div className="w-24 h-px bg-gradient-to-r from-transparent via-[rgba(138,180,212,0.4)] to-transparent mx-auto mb-6" />}
          <p className={`max-w-2xl mx-auto ${isHkTheme ? 'text-[rgba(200,200,212,0.6)]' : 'text-[var(--color-muted-foreground)]'}`}>
            {isHkTheme
              ? 'The void whispers between us. Send a signal and I will hear it.'
              : 'Always open to discussing new projects, creative ideas, or opportunities to be part of something amazing.'}
          </p>
        </motion.div>

        {/* Social Links Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {portfolioData.socialLinks.map((link, index) => {
            const Icon = iconMap[link.icon as keyof typeof iconMap] || ExternalLink;
            return (
              <SocialCard
                key={link.label}
                link={link}
                icon={Icon}
                index={index}
                copied={copied === link.label}
                onCopy={() => handleCopy(link.url, link.label)}
                isHkTheme={isHkTheme}
              />
            );
          })}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 text-center"
        >
          <p className={`mb-6 ${isHkTheme ? 'text-[rgba(200,200,212,0.5)] font-mono text-sm' : 'text-[var(--color-muted-foreground)]'}`}>
            {isHkTheme ? 'A signal through the dark… or simply send me an email.' : 'Prefer email? Copy my address or click to open your mail client.'}
          </p>
          <motion.a
            href="mailto:you@email.com"
            className={`inline-flex items-center gap-2 px-8 py-4 text-lg transition-all duration-300 ${
              isHkTheme
                ? 'font-display uppercase tracking-[0.15em] border border-[rgba(138,180,212,0.4)] text-[#8AB4F8] bg-[rgba(138,180,212,0.08)] hover:bg-[rgba(138,180,212,0.18)] hover:shadow-[0_0_30px_rgba(138,180,212,0.3)] rounded-none'
                : 'btn-secondary'
            }`}
            style={isHkTheme ? { letterSpacing: '0.15em' } : undefined}
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            <Mail className="w-5 h-5" />
            Say Hello
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}

function SocialCard({
  link,
  icon: Icon,
  index,
  copied,
  onCopy,
  isHkTheme,
}: {
  link: typeof portfolioData.socialLinks[0];
  icon: React.ComponentType<{ className?: string }>;
  index: number;
  copied: boolean;
  onCopy: () => void;
  isHkTheme: boolean;
}) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`group relative overflow-hidden transition-all duration-300 ${
        isHkTheme
          ? 'border border-[rgba(42,42,58,0.6)] bg-[rgba(12,12,20,0.85)] backdrop-blur-sm hover:border-[rgba(138,180,212,0.4)]'
          : 'card'
      } p-6 flex items-center gap-4`}
      whileHover={{ y: -4, scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
      style={{
        boxShadow: isHovered
          ? isHkTheme
            ? '0 0 30px rgba(138,180,212,0.15), inset 0 0 20px rgba(8,8,12,0.3)'
            : '0 20px 40px -12px var(--color-primary)/15, 0 0 0 1px var(--color-primary)/10'
          : isHkTheme
          ? '0 0 20px rgba(0,0,0,0.5), inset 0 0 20px rgba(8,8,12,0.3)'
          : 'none',
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Corner accents for HK */}
      {isHkTheme && (
        <>
          <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-[rgba(138,180,212,0.2)] group-hover:border-[rgba(138,180,212,0.5)] transition-colors" />
          <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-[rgba(138,180,212,0.2)] group-hover:border-[rgba(138,180,212,0.5)] transition-colors" />
          <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-[rgba(138,180,212,0.2)] group-hover:border-[rgba(138,180,212,0.5)] transition-colors" />
          <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-[rgba(138,180,212,0.2)] group-hover:border-[rgba(138,180,212,0.5)] transition-colors" />
        </>
      )}

      {/* Icon Background */}
      <motion.div
        className={`relative w-14 h-14 rounded-lg flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
          isHkTheme
            ? 'border border-[rgba(42,42,58,0.5)] group-hover:border-[rgba(138,180,212,0.4)] bg-[rgba(138,180,212,0.05)]'
            : 'bg-[var(--color-secondary)] border border-[var(--color-border)] group-hover:border-[var(--color-primary)]/50 group-hover:bg-[var(--color-muted)]'
        }`}
        whileHover={{ rotate: 12, scale: 1.1 }}
        transition={{ type: 'spring', stiffness: 300 }}
      >
        <Icon
          className={`w-7 h-7 transition-all duration-300 ${
            isHkTheme
              ? 'text-[rgba(138,180,212,0.6)] group-hover:text-[#8AB4F8]'
              : 'text-[var(--color-muted-foreground)] group-hover:text-[var(--color-primary)]'
          }`}
        />
        {/* Glow */}
        <motion.div
          className="absolute inset-0 rounded-lg blur-xl opacity-0 group-hover:opacity-100 transition-opacity"
          style={{ background: isHkTheme ? 'rgba(138,180,212,0.15)' : 'var(--color-primary)/20' }}
        />
      </motion.div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <h3 className={`font-semibold group-hover:text-[var(--color-primary)] transition-colors ${isHkTheme ? 'text-[var(--color-foreground)] font-display' : 'text-[var(--color-foreground)]'}`}>
          {link.label}
        </h3>
        <p className={`text-sm truncate ${isHkTheme ? 'text-[rgba(138,180,212,0.5)] font-mono' : 'text-[var(--color-muted-foreground)]'}`}>
          {link.description || link.url}
        </p>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onCopy();
          }}
          className={`p-2 rounded-lg transition-all duration-200 ${
            isHkTheme
              ? 'border border-[rgba(42,42,58,0.5)] text-[rgba(138,180,212,0.5)] hover:border-[rgba(138,180,212,0.4)] hover:text-[#8AB4F8]'
              : 'bg-[var(--color-secondary)] border border-[var(--color-border)] text-[var(--color-muted-foreground)] hover:border-[var(--color-primary)]/50 hover:text-[var(--color-primary)]'
          }`}
          aria-label={copied ? 'Copied!' : `Copy ${link.label} link`}
        >
          {copied ? (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="flex items-center justify-center"
              style={{ color: '#8AB4F8' }}
            >
              <Check className="w-4 h-4" />
            </motion.div>
          ) : (
            <Copy className="w-4 h-4" />
          )}
        </button>

        <Icon
          className={`p-2 rounded-lg transition-all duration-200 ${
            isHkTheme
              ? 'border border-[rgba(42,42,58,0.5)] text-[rgba(138,180,212,0.5)] hover:border-[rgba(138,180,212,0.4)] hover:text-[#8AB4F8]'
              : 'bg-[var(--color-secondary)] border border-[var(--color-border)] text-[var(--color-muted-foreground)] hover:border-[var(--color-primary)]/50 hover:text-[var(--color-primary)]'
          }`}
          aria-label={`Open ${link.label}`}
        />
      </div>

      {/* Accent line */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-0.5"
        style={{
          background: isHkTheme
            ? 'linear-gradient(90deg, transparent, rgba(138,180,212,0.5), transparent)'
            : 'linear-gradient(90deg, var(--color-primary), var(--color-accent))',
          transformOrigin: 'left',
        }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.6, delay: 0.2 + index * 0.1, ease: 'easeOut' }}
      />
    </motion.a>
  );
}
