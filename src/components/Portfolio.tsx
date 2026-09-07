import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, Play, ArrowRight, Eye } from 'lucide-react';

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

// Project 4 images
import P4Image2 from '../assets/Site.jpeg';
import P4Image3 from '../assets/Site2.jpeg';

// Videos
import ProjectVideo4 from '../assets/Videoatsite.mp4';
import ProjectVideo6 from '../assets/Videoatwork.mp4';

// Grid cover thumbnails for video projects
import Video4Thumbnail from '../assets/VideoThumbnail.jpeg';
import Video6Thumbnail from '../assets/VideoThumbnail2.jpeg';

// ── Types ─────────────────────────────────────────────────────────────────────
interface GalleryItem {
  src: string;
  type: 'image' | 'video';
}

interface Project {
  id: number;
  title: string;
  category: string;
  cover: string; // image shown on the grid
  gallery: GalleryItem[];
}

// ── Data ──────────────────────────────────────────────────────────────────────
const projects: Project[] = [
  {
    id: 1,
    title: "Contemporary Residence",
    category: "Interior Architecture",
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
    title: "Minimalist Living Space",
    category: "Residential Interior",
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
    title: "Land Title & Survey Plans",
    category: "Land Documentation",
    cover: DocumentationImage,
    gallery: [
      { src: DocumentationImage, type: 'image' },
      { src: DocumentationImage2, type: 'image' },
      { src: DocumentationImage3, type: 'image' },
    ],
  },
  {
    id: 4,
    title: "Site Preparation & Construction",
    category: "On-Site Execution",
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
    title: "Modern Villa Visualization",
    category: "Architectural 3D Render",
    cover: ExteriorImage,
    gallery: [
      { src: ExteriorImage, type: 'image' },
      { src: ExteriorImage2, type: 'image' },
      { src: ExteriorImage3, type: 'image' },
    ],
  },
  {
    id: 6,
    title: "Structural Implementation",
    category: "Construction Management",
    cover: Video6Thumbnail,
    gallery: [
      { src: Video6Thumbnail, type: 'image' },
      { src: ProjectVideo6, type: 'video' },
    ],
  },
];

// ── Modal Lightbox ────────────────────────────────────────────────────────────
const Modal: React.FC<{ project: Project; onClose: () => void }> = ({ project, onClose }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeItem = project.gallery[activeIndex];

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
      className="fixed inset-0 z-[200] bg-architecture-charcoal/95 backdrop-blur-md flex flex-col items-center justify-center p-4 md:p-8 select-none"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} gallery`}
    >
      {/* Top Header Bar inside Lightbox */}
      <div className="w-full max-w-5xl flex items-center justify-between pb-4 mb-4 border-b border-white/10 text-white">
        <div>
          <span className="text-[10px] uppercase font-mono tracking-[0.3em] text-architecture-gold">
            {project.category}
          </span>
          <h3 className="text-lg font-display uppercase tracking-wider font-bold">
            {project.title}
          </h3>
        </div>
        <button
          onClick={onClose}
          className="w-10 h-10 border border-white/20 hover:border-architecture-gold hover:text-architecture-gold flex items-center justify-center text-white transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X size={18} />
        </button>
      </div>

      {/* Main Content Viewer */}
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
            className="max-h-[68vh] max-w-full rounded-none shadow-2xl object-contain bg-black"
            src={activeItem.src}
          />
        ) : (
          <img
            key={activeItem.src}
            src={activeItem.src}
            alt={`${project.title} view ${activeIndex + 1}`}
            className="max-h-[68vh] max-w-full rounded-none shadow-2xl object-contain"
          />
        )}

        {/* Navigation Arrows */}
        {project.gallery.length > 1 && (
          <>
            <button
              onClick={prev}
              aria-label="Previous item"
              className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/60 hover:bg-architecture-gold text-white border border-white/20 flex items-center justify-center transition-all cursor-pointer"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={next}
              aria-label="Next item"
              className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/60 hover:bg-architecture-gold text-white border border-white/20 flex items-center justify-center transition-all cursor-pointer"
            >
              <ChevronRight size={20} />
            </button>
          </>
        )}
      </div>

      {/* Thumbnail Strip */}
      {project.gallery.length > 1 && (
        <div
          className="flex gap-3 mt-4 overflow-x-auto max-w-full px-4 scrollbar-none py-2"
          onClick={(e) => e.stopPropagation()}
        >
          {project.gallery.map((item, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              aria-label={item.type === 'video' ? 'Play video' : `View item ${idx + 1}`}
              className={`relative w-14 h-14 flex-shrink-0 overflow-hidden border transition-all duration-200 cursor-pointer ${
                idx === activeIndex
                  ? 'border-architecture-gold opacity-100 scale-105'
                  : 'border-white/20 opacity-50 hover:opacity-80'
              }`}
            >
              {item.type === 'video' ? (
                <>
                  <img
                    src={project.cover}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute inset-0 flex items-center justify-center bg-black/50">
                    <Play size={14} fill="white" color="white" />
                  </span>
                </>
              ) : (
                <img src={item.src} alt="" className="w-full h-full object-cover" />
              )}
            </button>
          ))}
        </div>
      )}
    </motion.div>
  );
};

// ── Portfolio Grid ────────────────────────────────────────────────────────────
const Portfolio: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="portfolio" className="bg-white py-48 md:py-64 relative overflow-hidden">
      {/* Background Architectural Grid Lines */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[1px] h-full bg-architecture-charcoal" />
        <div className="absolute top-0 right-1/4 w-[1px] h-full bg-architecture-charcoal" />
      </div>

      <div className="section-container relative z-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start mb-24 lg:mb-48 gap-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-4 mb-4">
              <span className="text-architecture-gold font-display font-medium tracking-[0.4em] uppercase text-xs">
                02 / Portfolio
              </span>
              <div className="w-12 h-[1px] bg-architecture-gold/30" />
            </div>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black uppercase tracking-tighter font-display leading-[1.0] text-architecture-charcoal">
              Curated Works &amp; <br />
              <span className="text-architecture-gold italic font-display font-light normal-case">
                Structural Mastery.
              </span>
            </h2>
          </div>

          <div className="lg:max-w-sm">
            <p className="text-sm text-architecture-charcoal/60 leading-relaxed font-sans">
              From bespoke residential interiors and precision 3D architectural models to complex land documentation and active construction supervision.
            </p>
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {projects.map((project) => (
            <article
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="group relative aspect-[4/3] bg-architecture-offwhite overflow-hidden cursor-pointer border border-architecture-silver/15 shadow-sm hover:border-architecture-gold/50 transition-all duration-500"
              aria-label={`Open ${project.title}`}
            >
              {/* Cover Image */}
              <img
                src={project.cover}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />

              {/* Architectural Dark Gradient Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-architecture-charcoal/90 via-architecture-charcoal/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-6 flex flex-col justify-between">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] uppercase font-mono tracking-[0.25em] text-architecture-gold bg-architecture-charcoal/80 px-2.5 py-1">
                    {project.category}
                  </span>
                  {project.gallery.some(g => g.type === 'video') ? (
                    <span className="w-8 h-8 rounded-full bg-architecture-gold text-architecture-charcoal flex items-center justify-center">
                      <Play size={12} fill="currentColor" />
                    </span>
                  ) : (
                    <span className="w-8 h-8 rounded-full bg-white/20 text-white flex items-center justify-center">
                      <Eye size={14} />
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="text-white font-display text-base font-bold uppercase tracking-wider mb-1">
                    {project.title}
                  </h3>
                  <div className="flex items-center gap-2 text-architecture-gold text-xs font-semibold tracking-widest uppercase">
                    <span>Explore Project</span>
                    <ArrowRight size={12} className="transform group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>

              {/* Minimal persistent tag on mobile */}
              <div className="absolute bottom-0 left-0 w-full p-3 bg-architecture-charcoal/70 backdrop-blur-xs md:hidden flex justify-between items-center text-white">
                <span className="text-[11px] font-display uppercase tracking-wider font-semibold truncate">
                  {project.title}
                </span>
                <span className="text-[9px] text-architecture-gold font-mono uppercase">
                  {project.category}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedProject && (
          <Modal project={selectedProject} onClose={() => setSelectedProject(null)} />
        )}
      </AnimatePresence>
    </section>
  );
};

export default Portfolio;