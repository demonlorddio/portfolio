'use client';

import { useState } from 'react';
import { useTheme } from '@/components/providers/ThemeProvider';
import { motion, AnimatePresence } from 'framer-motion';
import { portfolioData } from '@/data/portfolio';
import { ExternalLink, Star, Code2, Link, Map } from 'lucide-react';

export default function Projects() {
  const { theme } = useTheme();
  const isHkTheme = theme.id === 'hollowknight';
  const [filter, setFilter] = useState<'all' | 'featured'>('all');
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  const filteredProjects = filter === 'featured'
    ? portfolioData.projects.filter(p => p.featured)
    : portfolioData.projects;

  return (
    <section id="projects" className="py-24 px-4 relative overflow-hidden">
      {/* HK atmospheric bg */}
      {isHkTheme && (
        <>
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'radial-gradient(ellipse at 70% 30%, rgba(138,180,212,0.06) 0%, transparent 50%), radial-gradient(ellipse at 20% 70%, rgba(232,99,42,0.03) 0%, transparent 40%)',
            }}
          />
          <div className="absolute top-8 left-8 w-20 h-20 border-t-2 border-l-2 border-[rgba(138,180,212,0.15)] pointer-events-none" />
          <div className="absolute top-8 right-8 w-20 h-20 border-t-2 border-r-2 border-[rgba(138,180,212,0.15)] pointer-events-none" />
        </>
      )}

      {/* Non-HK bg */}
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
          className="mb-12"
        >
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-2">
                {isHkTheme && <Map className="w-4 h-4 text-[#8AB4F8]" />}
                <span className={`font-mono text-sm uppercase tracking-[0.3em] ${isHkTheme ? 'text-[#8AB4F8]' : 'text-[var(--color-primary)]'}`}>
                  {isHkTheme ? 'The Map' : 'Projects'}
                </span>
              </div>
              <h2 className={`font-display text-4xl md:text-5xl font-bold mt-2 ${isHkTheme ? 'text-[var(--color-foreground)]' : 'text-[var(--color-foreground)]'}`}>
                {isHkTheme ? 'Explored Territories' : 'Selected Work'}
              </h2>
              {isHkTheme && <div className="w-24 h-px bg-gradient-to-r from-[rgba(138,180,212,0.5)] to-transparent mt-3" />}
            </div>
            <div className="flex gap-2">
              {['All', 'Featured'].map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f.toLowerCase() as 'all' | 'featured')}
                  className={`px-4 py-2 text-sm font-mono transition-all duration-300 ${
                    isHkTheme
                      ? filter === f.toLowerCase()
                        ? 'border border-[rgba(138,180,212,0.6)] text-[#8AB4F8] bg-[rgba(138,180,212,0.1)] shadow-[0_0_15px_rgba(138,180,212,0.2)]'
                        : 'border border-[rgba(42,42,58,0.5)] text-[rgba(200,200,212,0.5)] hover:border-[rgba(138,180,212,0.3)] hover:text-[rgba(138,180,212,0.8)]'
                      : filter === f.toLowerCase()
                      ? 'bg-[var(--color-primary)] text-[var(--color-primary-foreground)]'
                      : 'bg-[var(--color-secondary)] text-[var(--color-muted-foreground)] hover:text-[var(--color-foreground)]'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <p className={`max-w-2xl ${isHkTheme ? 'text-[rgba(200,200,212,0.6)]' : 'text-[var(--color-muted-foreground)]'}`}>
            {isHkTheme
              ? 'A cartography of my journey through the depths of code.'
              : 'A collection of projects I\'ve built. Click to explore the code or live demo.'}
          </p>
        </motion.div>

        {/* Projects Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.title}
                project={project}
                index={index}
                isHovered={hoveredCard === project.title}
                onHover={(hovered) => setHoveredCard(hovered ? project.title : null)}
                isHkTheme={isHkTheme}
              />
            ))}

            {filteredProjects.length === 0 && (
              <motion.div
                className="col-span-full text-center py-12"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <Code2 className={`w-12 h-12 mx-auto mb-4 ${isHkTheme ? 'text-[#8AB4F8]/40' : 'text-[var(--color-muted-foreground)]/50'}`} />
                <p className={isHkTheme ? 'text-[rgba(200,200,212,0.5)] font-mono text-sm' : 'text-[var(--color-muted-foreground)]'}>No projects found for this filter.</p>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
  isHovered,
  onHover,
  isHkTheme,
}: {
  project: typeof portfolioData.projects[0];
  index: number;
  isHovered: boolean;
  onHover: (hovered: boolean) => void;
  isHkTheme: boolean;
}) {
  const [imageError, setImageError] = useState(false);

  return (
    <motion.article
      onMouseEnter={() => onHover(true)}
      onMouseLeave={() => onHover(false)}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8, scale: 1.01 }}
      className={`group relative overflow-hidden transition-all duration-300 ${
        isHkTheme
          ? 'border border-[rgba(42,42,58,0.6)] bg-[rgba(12,12,20,0.85)] backdrop-blur-sm'
          : 'card'
      }`}
      style={{
        boxShadow: isHovered
          ? isHkTheme
            ? '0 0 40px rgba(138,180,212,0.15), inset 0 0 30px rgba(8,8,12,0.3)'
            : '0 25px 50px -12px var(--color-primary)/15, 0 0 0 1px var(--color-primary)/20'
          : isHkTheme
          ? '0 0 20px rgba(0,0,0,0.5), inset 0 0 30px rgba(8,8,12,0.3)'
          : 'none',
      }}
    >
      {/* Project Image/Placeholder */}
      <div className="relative aspect-video overflow-hidden">
        {!imageError && project.image ? (
          <motion.img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            onError={() => setImageError(true)}
          />
        ) : (
          <div
            className="w-full h-full flex items-center justify-center"
            style={isHkTheme
              ? { background: 'linear-gradient(135deg, rgba(12,12,20,0.95) 0%, rgba(8,8,12,0.95) 100%)' }
              : { background: 'linear-gradient(135deg, var(--color-muted) 0%, var(--color-background) 100%)' }
            }
          >
            <Code2 className={`w-16 h-16 ${isHkTheme ? 'text-[#8AB4F8]/30' : 'text-[var(--color-muted-foreground)]/50'}`} />
          </div>
        )}

        {/* Featured badge */}
        {project.featured && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute top-4 right-4"
            transition={{ delay: 0.3, type: 'spring' }}
          >
            <Star className={`w-5 h-5 ${isHkTheme ? 'text-[#F8D88A] drop-shadow-[0_0_8px_rgba(248,216,138,0.5)]' : 'text-[var(--color-warning)] drop-shadow-[0_0_8px_var(--color-warning)/50]'}`} />
          </motion.div>
        )}

        {/* HK corner accents */}
        {isHkTheme && (
          <>
            <div className="absolute top-0 left-0 w-6 h-6 border-t border-l border-[rgba(138,180,212,0.3)] group-hover:border-[rgba(138,180,212,0.6)] transition-colors" />
            <div className="absolute top-0 right-0 w-6 h-6 border-t border-r border-[rgba(138,180,212,0.3)] group-hover:border-[rgba(138,180,212,0.6)] transition-colors" />
            <div className="absolute bottom-0 left-0 w-6 h-6 border-b border-l border-[rgba(138,180,212,0.3)] group-hover:border-[rgba(138,180,212,0.6)] transition-colors" />
            <div className="absolute bottom-0 right-0 w-6 h-6 border-b border-r border-[rgba(138,180,212,0.3)] group-hover:border-[rgba(138,180,212,0.6)] transition-colors" />
          </>
        )}

        {/* Overlay */}
        <motion.div
          className="absolute inset-0 flex items-end p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          style={{
            background: isHkTheme
              ? 'linear-gradient(to top, rgba(4,4,8,0.95) 0%, rgba(4,4,8,0.6) 50%, transparent 100%)'
              : 'linear-gradient(to top, var(--color-background)/95 0%, transparent 100%)',
          }}
        >
          <div className="w-full">
            <h3 className={`font-mono text-xl font-bold mb-2 ${isHkTheme ? 'text-[var(--color-foreground)]' : 'text-[var(--color-foreground)]'}`}>
              {project.title}
            </h3>
            <p className={`text-sm mb-4 line-clamp-2 ${isHkTheme ? 'text-[rgba(200,200,212,0.6)]' : 'text-[var(--color-muted-foreground)]'}`}>
              {project.description}
            </p>

            {/* Tech Stack */}
            <div className="flex flex-wrap gap-1.5 mb-4">
              {project.techStack.slice(0, 5).map((tech) => (
                <span
                  key={tech}
                  className={`px-2.5 py-1 text-xs font-mono transition-all duration-200 ${
                    isHkTheme
                      ? 'border border-[rgba(138,180,212,0.15)] text-[rgba(138,180,212,0.6)] group-hover:border-[rgba(138,180,212,0.4)] group-hover:text-[#8AB4F8]'
                      : 'badge hover:border-[var(--color-primary)]/50 hover:text-[var(--color-primary)] transition-colors'
                  }`}
                >
                  {tech}
                </span>
              ))}
              {project.techStack.length > 5 && (
                <span className={`px-2.5 py-1 text-xs font-mono ${isHkTheme ? 'text-[rgba(138,180,212,0.3)]' : 'badge text-[var(--color-muted-foreground)]/50'}`}>
                  +{project.techStack.length - 5}
                </span>
              )}
            </div>

            {/* Links */}
            <div className="flex gap-3">
              {project.githubUrl && (
                <motion.a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center gap-1.5 px-4 py-2 text-sm transition-all duration-300 ${
                    isHkTheme
                      ? 'border border-[rgba(138,180,212,0.3)] text-[rgba(138,180,212,0.7)] hover:border-[rgba(138,180,212,0.6)] hover:text-[#8AB4F8] hover:shadow-[0_0_15px_rgba(138,180,212,0.2)]'
                      : 'btn-secondary'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link className="w-4 h-4" />
                  Code
                </motion.a>
              )}
              {project.liveUrl && (
                <motion.a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center gap-1.5 px-4 py-2 text-sm transition-all duration-300 ${
                    isHkTheme
                      ? 'border border-[rgba(138,180,212,0.5)] text-[#8AB4F8] bg-[rgba(138,180,212,0.1)] hover:bg-[rgba(138,180,212,0.2)] hover:shadow-[0_0_20px_rgba(138,180,212,0.3)]'
                      : 'btn-primary'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <ExternalLink className="w-4 h-4" />
                  Live
                </motion.a>
              )}
            </div>
          </div>
        </motion.div>

        {/* Top accent bar */}
        <motion.div
          className="absolute top-0 left-0 right-0 h-0.5"
          style={{
            background: isHkTheme
              ? 'linear-gradient(90deg, transparent, rgba(138,180,212,0.5), transparent)'
              : 'linear-gradient(90deg, var(--color-primary), var(--color-accent))',
            transformOrigin: 'left',
          }}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 + index * 0.1, ease: 'easeOut' }}
        />
      </div>
    </motion.article>
  );
}
