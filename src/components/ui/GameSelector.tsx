'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '@/components/providers/ThemeProvider';
import { Gamepad2, X, Check, Music } from 'lucide-react';

interface GameSelectorProps {
  onMusicManagerToggle?: () => void;
}

export default function GameSelector({ onMusicManagerToggle }: GameSelectorProps) {
  const { theme, themeId, setTheme, themes } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Close on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node) &&
          buttonRef.current && !buttonRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  // Close on Escape
  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
    }
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen]);

  return (
    <div className="fixed top-3 right-3 sm:top-4 sm:right-4 z-[9600] flex items-center gap-2">
      {/* Music Manager toggle */}
      {onMusicManagerToggle && (
        <motion.button
          onClick={onMusicManagerToggle}
          className="relative w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-[var(--color-card)] border border-[var(--color-border)] flex items-center justify-center text-[var(--color-foreground)] hover:border-[var(--color-primary)] hover:bg-[var(--color-secondary)] transition-all duration-300 overflow-hidden"
          whileHover={{ scale: 1.05, rotate: -6 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Music Manager"
        >
          <Music className="w-5 h-5 transition-colors group-hover:text-[var(--color-primary)]" />
          <motion.div
            className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100"
            style={{ boxShadow: `0 0 20px ${theme.colors.primary}` }}
            transition={{ duration: 0.3 }}
          />
        </motion.button>
      )}

      <div ref={dropdownRef} className="relative">
        {/* Trigger Button */}
        <motion.button
          ref={buttonRef}
          onClick={() => setIsOpen(!isOpen)}
          className="relative group w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-[var(--color-card)] border border-[var(--color-border)] flex items-center justify-center text-[var(--color-foreground)] hover:border-[var(--color-primary)] hover:bg-[var(--color-secondary)] transition-all duration-300 overflow-hidden"
          whileHover={{ scale: 1.05, rotate: 6 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Select theme"
          aria-expanded={isOpen}
        >
          <Gamepad2 className="w-6 h-6 transition-colors group-hover:text-[var(--color-primary)]" />
          {/* Active indicator */}
          <motion.div
            className="absolute top-1.5 right-1.5 w-2.5 h-2.5 rounded-full"
            style={{ backgroundColor: theme.colors.primary }}
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          {/* Glow ring */}
          <motion.div
            className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100"
            style={{ boxShadow: `0 0 20px ${theme.colors.primary}` }}
            transition={{ duration: 0.3 }}
          />
        </motion.button>

        {/* Dropdown */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="absolute right-0 top-full mt-3 w-[min(18rem,calc(100vw-1.5rem))] bg-[var(--color-card)] border border-[var(--color-border)] rounded-2xl overflow-hidden shadow-2xl glass"
            >
              {/* Header */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--color-border)]">
                <h3 className="font-display font-semibold text-[var(--color-foreground)]">Select Theme</h3>
                <motion.button
                  onClick={() => setIsOpen(false)}
                  className="p-1 rounded-lg text-[var(--color-muted-foreground)] hover:text-[var(--color-foreground)] hover:bg-[var(--color-secondary)] transition-colors"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  aria-label="Close"
                >
                  <X className="w-5 h-5" />
                </motion.button>
              </div>

              {/* Theme Options */}
              <div className="p-3 space-y-2 max-h-[60vh] overflow-y-auto">
                {themes.map((t) => (
                  <motion.button
                    key={t.id}
                    onClick={() => {
                      setTheme(t.id);
                      setIsOpen(false);
                    }}
                    className={`w-full relative group flex items-center gap-3 p-3 rounded-xl transition-all duration-300 ${
                      themeId === t.id
                        ? 'bg-[var(--color-primary)]/10 border border-[var(--color-primary)]/50'
                        : 'bg-[var(--color-secondary)]/50 border border-transparent hover:border-[var(--color-border)] hover:bg-[var(--color-secondary)]'
                    }`}
                    whileHover={{ x: 4 }}
                    whileTap={{ scale: 0.98 }}
                    style={{
                      backgroundImage: themeId === t.id
                        ? `linear-gradient(135deg, ${t.colors.primary}15, ${t.colors.accent}15)`
                        : 'none',
                    }}
                  >
                    {/* Color preview bar */}
                    <motion.div
                      className="w-1.5 h-10 rounded-full flex-shrink-0"
                      style={{
                        background: `linear-gradient(180deg, ${t.colors.primary}, ${t.colors.accent})`,
                      }}
                      initial={{ scaleY: 0 }}
                      animate={{ scaleY: 1 }}
                      transition={{ duration: 0.3, delay: 0.05 }}
                    />

                    {/* Icon */}
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{
                        backgroundColor: t.colors.primary,
                        color: t.colors.primaryForeground,
                      }}
                    >
                      <t.icon className="w-5 h-5" />
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0 text-left">
                      <div className="font-medium text-[var(--color-foreground)] truncate">{t.name}</div>
                      <div className="text-xs text-[var(--color-muted-foreground)] truncate">{t.description}</div>
                    </div>

                    {/* Active check */}
                    <AnimatePresence>
                      {themeId === t.id && (
                        <motion.div
                          initial={{ scale: 0, rotate: -90 }}
                          animate={{ scale: 1, rotate: 0 }}
                          exit={{ scale: 0, rotate: 90 }}
                          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                          className="text-[var(--color-primary)]"
                        >
                          <Check className="w-5 h-5" />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.button>
                ))}
              </div>

              {/* Footer hint */}
              <div className="px-4 py-3 border-t border-[var(--color-border)]">
                <p className="text-xs text-[var(--color-muted-foreground)] text-center font-mono">
                  Theme persists across sessions
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}