'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '@/components/providers/ThemeProvider';
import { portfolioData } from '@/data/portfolio';

import { Code2, Terminal } from 'lucide-react';

const categoryMeta: Record<string, { label: string; color: string; gradient: string }> = {
  all: {
    label: 'All',
    color: '#8AB4F8',
    gradient: 'linear-gradient(135deg, #8AB4F8 0%, #6A94E8 100%)',
  },
  frontend: {
    label: 'Frontend',
    color: '#8AB4F8',
    gradient: 'linear-gradient(135deg, #8AB4F8 0%, #4A7BF8 100%)',
  },
  backend: {
    label: 'Backend',
    color: '#F8A88A',
    gradient: 'linear-gradient(135deg, #F8A88A 0%, #F8684A 100%)',
  },
  tools: {
    label: 'Tools & DevOps',
    color: '#A8D88A',
    gradient: 'linear-gradient(135deg, #A8D88A 0%, #5AB84A 100%)',
  },
  other: {
    label: 'Other',
    color: '#D8A8F8',
    gradient: 'linear-gradient(135deg, #D8A8F8 0%, #A858F8 100%)',
  },
};

export default function Skills() {
  const { theme } = useTheme();
  const isHkTheme = theme.id === 'hollowknight';

  // Pre-compute visible skills on mount - no runtime setState in useEffect
  const [visibleSkills, setVisibleSkills] = useState<Set<string>>(() => {
    // Skills are visible by default on mount; no observer needed
    const skills = portfolioData.skills;
    const initialSet = new Set<string>();
    skills.forEach(skill => initialSet.add(skill.name));
    return initialSet;
  });

  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = ['all', 'frontend', 'backend', 'tools', 'other'];
  const filteredSkills = activeCategory === 'all'
    ? portfolioData.skills
    : portfolioData.skills.filter(s => s.category === activeCategory);

  // Helper to get category metadata
  const getCategoryMeta = (cat: string) => categoryMeta[cat] || categoryMeta.other;

  return (
    <section id="skills" className="py-24 px-4 relative overflow-hidden">
      {/* Background decoration */}
      {isHkTheme && (
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#8AB4F8]/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-[#A8D88A]/5 rounded-full blur-3xl" />
        </div>
      )}

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            {isHkTheme && <Terminal className="w-5 h-5 text-[#8AB4F8]" />}
            <span className={`font-mono text-sm uppercase tracking-[0.3em] ${isHkTheme ? 'text-[#8AB4F8]' : 'text-[var(--color-primary)]'}`}>
              {isHkTheme ? 'The Collectors Journal' : 'Technical Skills'}
            </span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-[var(--color-foreground)] mt-2 mb-4">
            {isHkTheme ? 'My Toolkit' : 'My Toolkit'}
          </h2>
          <p className="text-[var(--color-muted-foreground)] max-w-xl mx-auto text-lg">
            {isHkTheme
              ? 'Technologies and tools I wield in my craft.'
              : 'Technologies I work with daily. Hover a skill to see proficiency level.'}
          </p>
        </motion.div>

        {/* Category Filters - use Code2 icon for all */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((cat) => {
            const meta = getCategoryMeta(cat);
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-mono text-sm transition-all duration-300 ${
                  isActive ? 'text-white shadow-lg' : 'bg-[var(--color-secondary)] text-[var(--color-muted-foreground)] hover:text-[var(--color-foreground)]'
                }`}
                style={isActive ? { background: meta.gradient, boxShadow: `0 4px 20px ${meta.color}40` } : {}}
              >
                <Code2 className="w-4 h-4" />
                {meta.label}
              </button>
            );
          })}
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredSkills.map((skill, i) => (
            <div
              key={skill.name}
              className="relative p-5 rounded-xl border transition-all duration-300"
              style={{
                background: isHkTheme
                  ? 'rgba(15, 12, 20, 0.9)'
                  : 'var(--color-card)',
                borderColor: 'var(--color-border)',
                boxShadow: 'none',
                backdropFilter: 'blur(12px)',
              }}
            >
              {/* Category accent bar */}
              <div
                className="absolute top-0 left-0 right-0 h-0.5 rounded-t-xl transition-all duration-300"
                style={{
                  background: getCategoryMeta(skill.category).gradient,
                  opacity: 0.5,
                }}
              />

              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <Code2 className="w-5 h-5 text-[var(--color-primary)]" />
                  <div>
                    <h3 className="font-display font-semibold text-[var(--color-foreground)] text-sm">
                      {skill.name}
                    </h3>
                    <span
                      className="text-xs font-mono"
                      style={{ color: getCategoryMeta(skill.category).color + '99' }}
                    >
                      {getCategoryMeta(skill.category).label}
                    </span>
                  </div>
                </div>

                {/* Level badge */}
                <div
                  className="flex items-center gap-1.5 px-2.5 py-1 rounded-full font-mono text-xs font-bold transition-all duration-300"
                  style={{
                    background: 'var(--color-secondary)',
                    color: getCategoryMeta(skill.category).color,
                    border: `1px solid ${getCategoryMeta(skill.category).color}40`,
                  }}
                >
                  <span>{skill.level}%</span>
                </div>
              </div>

              {/* Progress ring + bar */}
              <div className="space-y-3">
                {/* Circular progress indicator */}
                <div className="flex items-center gap-4">
                  <div className="relative w-12 h-12 flex-shrink-0">
                    <svg className="w-12 h-12 transform -rotate-90" viewBox="0 0 48 48">
                      {/* Track */}
                      <circle
                        cx="24"
                        cy="24"
                        r="20"
                        fill="none"
                        stroke="var(--color-muted)"
                        strokeWidth="4"
                      />
                      {/* Progress arc */}
                      <motion.circle
                        cx="24"
                        cy="24"
                        r="20"
                        fill="none"
                        stroke={getCategoryMeta(skill.category).color}
                        strokeWidth="4"
                        strokeLinecap="round"
                        strokeDasharray={`${skill.level * 1.256} 125.6`}
                        initial={{ strokeDashoffset: 125.6 }}
                        animate={{ strokeDashoffset: 125.6 - skill.level * 1.256 }}
                        transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 + i * 0.03 }}
                        style={{
                          filter: `drop-shadow(0 0 4px ${getCategoryMeta(skill.category).color}80)`,
                        }}
                      />
                    </svg>
                    {/* Center text */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-xs font-bold font-mono" style={{ color: getCategoryMeta(skill.category).color }}>
                        {Math.round(skill.level / 10)}
                      </span>
                    </div>
                  </div>

                  {/* Progress bar */}
                  <div className="flex-1">
                    <div className="h-1.5 bg-[var(--color-muted)] rounded-full overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        style={{
                          background: getCategoryMeta(skill.category).gradient,
                          boxShadow: `0 0 10px ${getCategoryMeta(skill.category).color}60`,
                        }}
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.level}%` }}
                        transition={{ duration: 1, ease: 'easeOut', delay: 0.4 + i * 0.03 }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Hover glow overlay */}
              <div
                className="absolute inset-0 rounded-xl pointer-events-none transition-opacity duration-300"
                style={{
                  background: `radial-gradient(circle at 50% 50%, ${getCategoryMeta(skill.category).color}10 0%, transparent 70%)`,
                  opacity: 0,
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}