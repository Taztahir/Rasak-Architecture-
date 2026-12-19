import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, Play, ArrowUpRight } from 'lucide-react';

import PortfolioImage from '../assets/Image1.jpeg';
import PortfolioImage2 from '../assets/Image2.jpeg';
import PortfolioImage3 from '../assets/Image3.jpeg';
import PortfolioImage4 from '../assets/Image4.jpeg';
import PortfolioImage5 from '../assets/Image5.jpeg';
import PortfolioImage6 from '../assets/Image6.jpeg';
import PortfolioImage7 from '../assets/Image7.jpeg';
import PortfolioImage8 from '../assets/Image8.jpeg';
import DocumentationImage from '../assets/Documentation1.jpeg';
import DocumentationImage2 from '../assets/Documentation2.jpeg';
import DocumentationImage3 from '../assets/Documentation3.jpeg';
import ExteriorImage from '../assets/RENDER1.jpeg';
import ExteriorImage2 from '../assets/RENDER2.jpeg';
import ExteriorImage3 from '../assets/RENDER3.jpeg';
import P4Image2 from '../assets/Site.jpeg';
import P4Image3 from '../assets/Site2.jpeg';
import ProjectVideo4 from '../assets/Videoatsite.mp4';
import ProjectVideo6 from '../assets/Videoatwork.mp4';
import Video4Thumbnail from '../assets/VideoThumbnail.jpeg';
import Video6Thumbnail from '../assets/VideoThumbnail2.jpeg';

interface GalleryItem {
  src: string;
  type: 'image' | 'video';
}

interface Project {
  id: number;
  title: string;
  category: string;
  location: string;
  summary: string;
  cover: string;
  gallery: GalleryItem[];
}

const projects: Project[] = [
  {
    id: 1,
    title: 'Contemporary Residence',
    category: 'Interior Architecture',
    location: 'Lagos, Nigeria',
    summary:
      'A calm, contemporary home defined by warm natural textures, bespoke joinery, and functional architectural details.',
    cover: PortfolioImage,
    gallery: [
      { src: PortfolioImage, type: 'image' },
      { src: PortfolioImage2, type: 'image' },
      { src: PortfolioImage3, type: 'image' },
      { src: PortfolioImage4, type: 'image' },
    ],
  },
  {
    id: 2,
    title: 'Minimalist Living Space',
    category: 'Residential Interior',
    location: 'Lekki, Lagos',
    summary:
      'A bright, open-plan living space balancing clean spatial proportions, custom lighting, and tactile natural finishes.',
    cover: PortfolioImage5,
    gallery: [
      { src: PortfolioImage5, type: 'image' },
      { src: PortfolioImage6, type: 'image' },
      { src: PortfolioImage7, type: 'image' },
      { src: PortfolioImage8, type: 'image' },
    ],
  },
  {
    id: 3,
    title: 'Land Title & Survey Plans',
    category: 'Land Documentation',
    location: 'Lagos State',
    summary:
      'Comprehensive survey verification, Certificate of Occupancy processing, and statutory regulatory approvals.',
    cover: DocumentationImage,
    gallery: [
      { src: DocumentationImage, type: 'image' },
      { src: DocumentationImage2, type: 'image' },
      { src: DocumentationImage3, type: 'image' },
    ],
  },
  {
    id: 4,
    title: 'Site Preparation & Construction',
    category: 'On-Site Execution',
    location: 'Lagos, Nigeria',
    summary:
      'Full site mobilization, foundation engineering, and supervised structural implementation from ground-up.',
    cover: Video4Thumbnail,
    gallery: [
      { src: Video4Thumbnail, type: 'image' },
      { src: P4Image2, type: 'image' },
      { src: P4Image3, type: 'image' },
      { src: ProjectVideo4, type: 'video' },
    ],
  },
  {
    id: 5,
    title: 'Modern Villa Visualization',
    category: 'Architectural 3D Render',
    location: 'Residential Concept',
    summary:
      'Photorealistic architectural visualization detailing exterior massing, glazing, and landscape integration.',
    cover: ExteriorImage,
    gallery: [
      { src: ExteriorImage, type: 'image' },
      { src: ExteriorImage2, type: 'image' },
      { src: ExteriorImage3, type: 'image' },
    ],
  },
  {
    id: 6,
    title: 'Structural Implementation',
    category: 'Construction Management',
    location: 'Lagos, Nigeria',
    summary:
      'On-site engineering oversight ensuring structural precision, material quality, and timely project delivery.',
    cover: Video6Thumbnail,
    gallery: [
      { src: Video6Thumbnail, type: 'image' },
      { src: ProjectVideo6, type: 'video' },
    ],
  },
];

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

const Portfolio: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="portfolio"
      className="bg-[var(--background)] py-56 md:py-72"
      aria-label="Selected Work"
    >
      <div className="max-w-[1440px] mx-auto px-16 md:px-24">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-24 mb-40">
          <div className="max-w-xl">
            <div className="flex items-center gap-8 mb-16">
              <span className="w-2 h-2 rounded-full bg-[var(--primary)]" aria-hidden="true" />
              <span className="text-xs font-medium tracking-[0.2em] uppercase text-[var(--foreground-muted)]">
                Selected Work
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight leading-[1.1] text-[var(--foreground)] mb-16">
              Spaces That Tell
              <br />
              Their Own Stories.
            </h2>

            <p className="text-sm md:text-base text-[var(--foreground-muted)] leading-relaxed">
              Explore a collection of our recent projects, where thoughtful design meets
              practical living and structural precision.
            </p>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center gap-8 rounded-full border border-[var(--border-subtle)] bg-[var(--surface-warm)] px-24 py-[10px] text-sm font-medium text-[var(--foreground)] hover:border-[var(--primary)] transition-colors self-start md:self-end shrink-0"
          >
            <span>Request Full Portfolio</span>
            <ArrowUpRight size={16} />
          </a>
        </div>

        {/* 2-Column Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-24 lg:gap-32">
          {projects.map((project) => {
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

                  {/* Video indicator if gallery includes video */}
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
