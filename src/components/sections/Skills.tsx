'use client';

import { useEffect, useRef, useState } from 'react';
import { useTheme } from '@/components/providers/ThemeProvider';
import { motion, AnimatePresence } from 'framer-motion';
import { portfolioData } from '@/data/portfolio';
import {
  Code2,
  Server,
  Wrench,
  Layers,
  Sparkles,
  Terminal,
  Database,
  Cloud,
  GitBranch,
  Container,
  TestTube,
  Cpu,
  Globe,
  Palette,
  Layout,
  Zap,
} from 'lucide-react';

const skillIcons: Record<string, typeof Sparkles> = {
  React: Code2,
  TypeScript: Code2,
  Next: Code2,
  'Tailwind CSS': Palette,
  'Framer Motion': Sparkles,
  Vue: Code2,
  'Node.js': Server,
  PostgreSQL: Database,
  MongoDB: Database,
  GraphQL: GitBranch,
  Python: Globe,
  Git: GitBranch,
  Docker: Container,
  AWS: Cloud,
  'CI/CD': Zap,
  Testing: TestTube,
};

const categoryMeta: Record<string, { label: string; icon: typeof Sparkles; color: string; gradient: string }> = {
  all: {
    label: 'All',
    icon: Sparkles,
    color: '#8AB4F8',
    gradient: 'linear-gradient(135deg, #8AB4F8 0%, #6A94E8 100%)',
  },
  frontend: {
    label: 'Frontend',
    icon: Code2,
    color: '#8AB4F8',
    gradient: 'linear-gradient(135deg, #8AB4F8 0%, #4A7BF8 100%)',
  },
  backend: {
    label: 'Backend',
    icon: Server,
    color: '#F8A88A',
    gradient: 'linear-gradient(135deg, #F8A88A 0%, #F8684A 100%)',
  },
  tools: {
    label: 'Tools & DevOps',
    icon: Wrench,
    color: '#A8D88A',
    gradient: 'linear-gradient(135deg, #A8D88A 0%, #5AB84A 100%)',
  },
  other: {
    label: 'Other',
    icon: Layers,
    color: '#D8A8F8',
    gradient: 'linear-gradient(135deg, #D8A8F8 0%, #A858F8 100%)',
  },
};

export default function Skills() {
  const { theme } = useTheme();
  const isHkTheme = theme.id === 'hollowknight';
  const [visibleSkills, setVisibleSkills] = useState<Set<string>>(new Set());
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const sectionRef = useRef<HTMLDivElement>(null);
  const animatedRef = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animatedRef.current) {
          animatedRef.current = true;
          const skills = portfolioData.skills;
          skills.forEach((skill, i) => {
            setTimeout(() => {
              setVisibleSkills(prev => new Set([...prev, skill.name]));
            }, i * 60);
          });
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const categories = ['all', 'frontend', 'backend', 'tools', 'other'];
  const filteredSkills = activeCategory === 'all'
    ? portfolioData.skills
    : portfolioData.skills.filter(s => s.category === activeCategory);

  return (
    <section id="skills" ref={sectionRef} className="py-24 px-4 relative overflow-hidden">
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
            <span className="font-mono text-sm uppercase tracking-[0.3em] text-[#8AB4F8]">
              {isHkTheme ? 'The Collector\'s Journal' : 'Technical Skills'}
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

        {/* Category Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((cat) => {
            const meta = categoryMeta[cat] || categoryMeta.other;
            const Icon = meta.icon;
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-mono text-sm transition-all duration-300 ${
                  isActive
                    ? 'text-white shadow-lg'
                    : 'bg-[var(--color-secondary)] text-[var(--color-muted-foreground)] hover:text-[var(--color-foreground)]'
                }`}
                style={isActive ? { background: meta.gradient, boxShadow: `0 4px 20px ${meta.color}40` } : {}}
              >
                <Icon className="w-4 h-4" />
                {meta.label}
              </button>
            );
          })}
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill, i) => (
              <SkillCard
                key={skill.name}
                skill={skill}
                isVisible={visibleSkills.has(skill.name)}
                index={i}
                isHkTheme={isHkTheme}
              />
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function SkillCard({
  skill,
  isVisible,
  index,
  isHkTheme,
}: {
  skill: typeof portfolioData.skills[0];
  isVisible: boolean;
  index: number;
  isHkTheme: boolean;
}) {
  const [isHovered, setIsHovered] = useState(false);
  const meta = categoryMeta[skill.category] || categoryMeta.other;
  const Icon = skillIcons[skill.name] || Sparkles;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={isVisible ? { opacity: 1, y: 0, scale: 1 } : {}}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4, delay: index * 0.03 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative group"
    >
      {/* Card background */}
      <div
        className="relative p-5 rounded-xl border transition-all duration-300"
        style={{
          background: isHkTheme
            ? 'rgba(15, 12, 20, 0.9)'
            : 'var(--color-card)',
          borderColor: isHovered ? meta.color + '80' : 'var(--color-border)',
          boxShadow: isHovered
            ? `0 0 30px ${meta.color}20, inset 0 1px 0 ${meta.color}30`
            : 'none',
          backdropFilter: 'blur(12px)',
        }}
      >
        {/* Category accent bar */}
        <div
          className="absolute top-0 left-0 right-0 h-0.5 rounded-t-xl transition-all duration-300"
          style={{
            background: meta.gradient,
            opacity: isHovered ? 1 : 0.5,
          }}
        />

        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            {/* Icon circle */}
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-300"
              style={{
                background: isHovered ? meta.gradient : 'var(--color-secondary)',
                boxShadow: isHovered ? `0 0 15px ${meta.color}60` : 'none',
              }}
            >
              <Icon
                className="w-5 h-5 transition-colors duration-300"
                style={{ color: isHovered ? '#030712' : meta.color }}
              />
            </div>
            <div>
              <h3 className="font-display font-semibold text-[var(--color-foreground)] text-sm">
                {skill.name}
              </h3>
              <span
                className="text-xs font-mono"
                style={{ color: meta.color + '99' }}
              >
                {meta.label}
              </span>
            </div>
          </div>

          {/* Level badge */}
          <div
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-full font-mono text-xs font-bold transition-all duration-300"
            style={{
              background: isHovered ? meta.color + '20' : 'var(--color-secondary)',
              color: meta.color,
              border: `1px solid ${meta.color}40`,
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
                  stroke={meta.color}
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeDasharray={`${skill.level * 1.256} 125.6`}
                  initial={{ strokeDashoffset: 125.6 }}
                  animate={isVisible ? { strokeDashoffset: 125.6 - skill.level * 1.256 } : { strokeDashoffset: 125.6 }}
                  transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 + index * 0.03 }}
                  style={{
                    filter: `drop-shadow(0 0 4px ${meta.color}80)`,
                  }}
                />
              </svg>
              {/* Center text */}
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-xs font-bold font-mono" style={{ color: meta.color }}>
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
                    background: meta.gradient,
                    boxShadow: `0 0 10px ${meta.color}60`,
                  }}
                  initial={{ width: 0 }}
                  animate={isVisible ? { width: `${skill.level}%` } : { width: 0 }}
                  transition={{ duration: 1, ease: 'easeOut', delay: 0.4 + index * 0.03 }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Hover glow overlay */}
        <div
          className="absolute inset-0 rounded-xl pointer-events-none transition-opacity duration-300"
          style={{
            background: `radial-gradient(circle at 50% 50%, ${meta.color}10 0%, transparent 70%)`,
            opacity: isHovered ? 1 : 0,
          }}
        />
      </div>
    </motion.div>
  );
}
