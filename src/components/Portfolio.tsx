import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, Play, ArrowUpRight } from 'lucide-react';
import { projects, type Project } from '../data/projects';

const ProjectModal: React.FC<{ project: Project; onClose: () => void }> = ({
  project,
  onClose,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeItem = project.gallery[activeIndex];

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev + 1) % project.gallery.length);
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev - 1 + project.gallery.length) % project.gallery.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = 'unset';
    };
  }, [onClose, project.gallery.length]);

  const next = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveIndex((prev) => (prev + 1) % project.gallery.length);
  };

  const prev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveIndex((prev) => (prev - 1 + project.gallery.length) % project.gallery.length);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[200] bg-black/90 backdrop-blur-md flex flex-col items-center justify-center p-16 md:p-32 select-none"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} gallery`}
    >
      <div
        className="w-full max-w-5xl flex items-center justify-between pb-16 mb-16 border-b border-white/15 text-white"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <span className="text-xs uppercase tracking-[0.2em] text-[var(--primary)]">
            {project.category}
          </span>
          <h3 className="text-lg md:text-xl font-display font-semibold mt-1">{project.title}</h3>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="w-40 h-40 rounded-full border border-white/20 hover:border-[var(--primary)] hover:text-[var(--primary)] flex items-center justify-center text-white transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X size={18} />
        </button>
      </div>

      <div
        className="relative w-full max-w-5xl flex-1 flex items-center justify-center min-h-0"
        onClick={(e) => e.stopPropagation()}
      >
        {activeItem.type === 'video' ? (
          <video
            key={activeItem.src}
            controls
            autoPlay
            playsInline
            className="max-h-[68vh] max-w-full rounded-[16px] shadow-2xl object-contain bg-black"
            src={activeItem.src}
          />
        ) : (
          <img
            key={activeItem.src}
            src={activeItem.src}
            alt={`${project.title} view ${activeIndex + 1}`}
            className="max-h-[68vh] max-w-full rounded-[16px] shadow-2xl object-contain"
          />
        )}

        {project.gallery.length > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              className="absolute left-8 sm:left-16 w-40 h-40 rounded-full bg-black/60 border border-white/20 text-white hover:border-[var(--primary)] flex items-center justify-center cursor-pointer transition-colors"
              aria-label="Previous media"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              onClick={next}
              className="absolute right-8 sm:right-16 w-40 h-40 rounded-full bg-black/60 border border-white/20 text-white hover:border-[var(--primary)] flex items-center justify-center cursor-pointer transition-colors"
              aria-label="Next media"
            >
              <ChevronRight size={20} />
            </button>
          </>
        )}
      </div>

      {project.gallery.length > 1 && (
        <div
          className="mt-16 flex items-center gap-8 text-xs text-white/70"
          onClick={(e) => e.stopPropagation()}
        >
          <span>
            {activeIndex + 1} / {project.gallery.length}
          </span>
        </div>
      )}
    </motion.div>
  );
};

interface PortfolioProps {
  limit?: number;
  showHeaderAction?: boolean;
  isStandalonePage?: boolean;
}

const Portfolio: React.FC<PortfolioProps> = ({
  limit,
  showHeaderAction = true,
  isStandalonePage = false,
}) => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const visibleProjects = limit ? projects.slice(0, limit) : projects;

  return (
    <section
      id="portfolio"
      className={`bg-[var(--background)] ${
        isStandalonePage ? 'pt-[112px] md:pt-[128px] pb-56 md:pb-72' : 'py-56 md:py-72'
      }`}
      aria-label="Selected Work"
    >
      <div className="max-w-7xl mx-auto px-16 md:px-24">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-24 mb-40">
          <div className="max-w-xl">
            <div className="flex items-center gap-8 mb-16">
              <span className="w-2 h-2 rounded-full bg-[var(--primary)]" aria-hidden="true" />
              <span className="text-xs font-medium tracking-[0.2em] uppercase text-[var(--foreground-muted)]">
                Selected Work
              </span>
            </div>

            {isStandalonePage ? (
              <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-medium tracking-tight leading-[1.08] text-[var(--foreground)]">
                Spaces That Tell
                <br />
                Their Own Stories.
              </h1>
            ) : (
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight leading-[1.1] text-[var(--foreground)] mb-16">
                Spaces That Tell
                <br />
                Their Own Stories.
              </h2>
            )}

            {!isStandalonePage && (
              <p className="text-sm md:text-base text-[var(--foreground-muted)] leading-relaxed">
                Explore a collection of our recent projects, where thoughtful design meets
                practical living and structural precision.
              </p>
            )}
          </div>

          {isStandalonePage ? (
            <p className="text-sm md:text-base text-[var(--foreground-muted)] leading-relaxed max-w-sm">
              A collection of homes, commercial spaces, and structural builds shaped by thoughtful
              architecture, honest materials, and the people who live in them.
            </p>
          ) : (
            showHeaderAction && (
              <Link
                to="/projects"
                className="inline-flex items-center gap-8 rounded-full border border-[var(--border-subtle)] bg-[var(--surface-warm)] px-24 py-[10px] text-sm font-medium text-[var(--foreground)] hover:border-[var(--primary)] transition-colors self-start md:self-end shrink-0"
              >
                <span>View All Projects</span>
                <ArrowUpRight size={16} />
              </Link>
            )
          )}
        </div>

        {/* 2-Column Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-24 lg:gap-32">
          {visibleProjects.map((project) => {
            const hasVideo = project.gallery.some((item) => item.type === 'video');
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: shouldReduceMotion ? 0.1 : 0.5 }}
                className="group cursor-pointer"
                onClick={() => setSelectedProject(project)}
              >
                <div className="relative rounded-[16px] overflow-hidden aspect-[4/3] bg-[var(--surface-warm)] mb-16">
                  <img
                    src={project.cover}
                    alt={`${project.title} — ${project.category}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    loading="lazy"
                  />

                  {/* Top-Left Category Pill */}
                  <div className="absolute top-16 left-16 inline-flex items-center gap-8 rounded-full bg-white/90 backdrop-blur-md px-16 py-8 text-xs font-medium text-[var(--foreground)] shadow-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--primary)]" aria-hidden="true" />
                    <span>{project.category}</span>
                  </div>

                  {hasVideo && (
                    <div className="absolute top-16 right-16 w-32 h-32 rounded-full bg-black/60 backdrop-blur-md text-white flex items-center justify-center">
                      <Play size={14} className="ml-0.5" />
                    </div>
                  )}
                </div>

                <div className="px-4">
                  <span className="text-[11px] uppercase tracking-[0.16em] text-[var(--foreground-muted)] font-medium">
                    {project.location}
                  </span>
                  <h3 className="font-display text-xl font-semibold text-[var(--foreground)] mt-4 mb-8 group-hover:text-[var(--primary)] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-[var(--foreground-muted)] leading-relaxed line-clamp-2">
                    {project.summary}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        )}
      </AnimatePresence>
    </section>
  );
};

export default Portfolio;
