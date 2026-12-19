import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import HeroImage1 from '../assets/RENDER1.jpeg';
import HeroImage2 from '../assets/RENDER3.jpeg';
import HeroImage3 from '../assets/BUNGALOWSCENE1.jpeg';

interface ShowcasePillar {
  number: string;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
}

const pillars: ShowcasePillar[] = [
  {
    number: '01',
    title: 'Residential',
    subtitle: 'Homes & estates',
    image: HeroImage1,
    alt: 'Modern residential architectural render by JR Design and Build',
  },
  {
    number: '02',
    title: 'Commercial',
    subtitle: 'Offices & retail',
    image: HeroImage2,
    alt: 'Contemporary commercial building design by JR Design and Build',
  },
  {
    number: '03',
    title: 'Documentation',
    subtitle: 'Plans & approvals',
    image: HeroImage3,
    alt: 'Architectural bungalow and site planning by JR Design and Build',
  },
];

const Hero: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % pillars.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const currentPillar = pillars[activeIndex];

  return (
    <section
      id="home"
      aria-label="Hero"
      className="bg-[var(--background)] pt-[80px] px-16 md:px-24 pb-16"
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="relative w-full h-auto min-h-[540px] lg:min-h-[660px] lg:h-[calc(100vh-96px)] lg:max-h-[820px] rounded-[24px] overflow-hidden bg-[var(--hero-bg)] flex flex-col justify-between gap-32 lg:gap-0 p-24 sm:p-40 lg:p-56">
          {/* Background Architectural Image */}
          <div className="absolute inset-0 w-full h-full z-0">
            <AnimatePresence mode="sync">
              <motion.img
                key={currentPillar.number}
                src={currentPillar.image}
                alt={currentPillar.alt}
                initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{
                  opacity: { duration: shouldReduceMotion ? 0.1 : 0.9, ease: 'easeOut' },
                  scale: { duration: shouldReduceMotion ? 0.1 : 6, ease: 'easeOut' },
                }}
                className="absolute inset-0 w-full h-full object-cover"
              />
            </AnimatePresence>

            {/* Scrims for legibility */}
            <div
              className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/30 to-black/15 pointer-events-none"
              aria-hidden="true"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/30 pointer-events-none"
              aria-hidden="true"
            />
          </div>

          {/* Top-Left: Eyebrow + Headline */}
          <div className="relative z-10 max-w-2xl pt-8 sm:pt-16">
            <div className="flex items-center gap-8 mb-12 sm:mb-16">
              <span
                className="w-2 h-2 rounded-full bg-[var(--primary)] shrink-0"
                aria-hidden="true"
              />
              <span className="text-[11px] sm:text-xs font-medium tracking-[0.2em] uppercase text-[var(--hero-text-muted)]">
                Architecture &amp; Design Studio
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl md:text-6xl lg:text-[64px] font-medium leading-[1.08] tracking-tight text-[var(--hero-text)]">
              Designing Spaces
              <br />
              That Feel Like Home.
            </h1>
          </div>

          {/* Bottom Row: Description + Pill CTAs on Left, Frosted 3-Card Bar on Right/Center */}
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-24 lg:gap-40 mt-16 lg:mt-32">
            {/* Bottom-Left Copy & Actions */}
            <div className="max-w-md">
              <p className="text-sm sm:text-base leading-relaxed text-[var(--hero-text-muted)] mb-24 font-sans">
                We create thoughtful, timeless architecture that brings precision, functionality,
                and beauty together. Every space is designed with purpose, personality, and
                attention to detail.
              </p>

              <div className="flex flex-wrap items-center gap-16">
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-8 rounded-full bg-[var(--hero-pill-bg)] text-[var(--hero-pill-text)] px-24 py-[12px] text-sm font-medium hover:bg-[var(--primary)] hover:text-white transition-colors duration-300"
                >
                  <span>Explore Our Work</span>
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-[var(--primary)]"
                    aria-hidden="true"
                  />
                </Link>

                <Link
                  to="/contact"
                  className="inline-flex items-center gap-8 rounded-full bg-[var(--hero-glass-bg)] backdrop-blur-md border border-[var(--hero-glass-border)] text-[var(--hero-text)] px-24 py-[12px] text-sm font-medium hover:bg-[var(--hero-glass-bg-hover)] transition-colors duration-300"
                >
                  <span>Get In Touch</span>
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-[var(--primary)]"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
