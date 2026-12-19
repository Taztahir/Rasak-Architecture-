import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Layout, FileText, PenTool, HardHat } from 'lucide-react';
import ServiceImage1 from '../assets/Image21.jpeg';
import AboutImage from '../assets/RENDER2.jpeg';

const stats = [
  { value: '120+', label: 'Projects Completed' },
  { value: '85+', label: 'Satisfied Clients' },
  { value: '12+', label: 'Years of Experience' },
  { value: '100%', label: 'CAC & Title Compliant' },
];

const studioHighlights = [
  { label: 'Architecture & interior design', value: 'End-to-End' },
  { label: 'Land documentation & approvals', value: 'Survey & C of O' },
  { label: 'Projects across Nigeria', value: 'Lagos & Beyond' },
];

const services = [
  {
    number: '01',
    title: 'Interior Design',
    description:
      'Creating transformative spaces that balance aesthetics with functional excellence, from bespoke furniture to curated material palettes.',
    icon: <Layout className="w-5 h-5" />,
  },
  {
    number: '02',
    title: 'Land Documentation',
    description:
      'Expert guidance through property documentation, including survey plans, Certificate of Occupancy (C of O) processing, and land searches.',
    icon: <FileText className="w-5 h-5" />,
  },
  {
    number: '03',
    title: 'Architectural Design',
    description:
      'Conceptualizing architectural masterpieces through precision 3D visualization, structural planning, and sustainable spatial design.',
    icon: <PenTool className="w-5 h-5" />,
  },
  {
    number: '04',
    title: 'Construction Management',
    description:
      'From groundbreaking to final handover, we supervise builds with rigorous attention to safety, material quality, and structural integrity.',
    icon: <HardHat className="w-5 h-5" />,
  },
];

const Services: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = {
    initial: { opacity: 0, y: shouldReduceMotion ? 0 : 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-60px' },
    transition: { duration: shouldReduceMotion ? 0.1 : 0.5, ease: 'easeOut' as const },
  };

  return (
    <>
      {/* Studio in Numbers + About Section */}
      <section className="bg-[var(--background)] py-48 md:py-64" aria-label="Studio Overview">
        <div className="max-w-[1440px] mx-auto px-16 md:px-24 space-y-64">
          {/* Studio in Numbers */}
          <div>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-16 mb-32">
              <div className="flex items-center gap-8">
                <span className="w-2 h-2 rounded-full bg-[var(--primary)]" aria-hidden="true" />
                <span className="text-xs font-medium tracking-[0.2em] uppercase text-[var(--foreground-muted)]">
                  Studio in Numbers
                </span>
              </div>
              <p className="text-sm md:text-base text-[var(--foreground-muted)] max-w-xl leading-relaxed">
                For more than twelve years, we have shaped homes, workspaces, and land
                developments across Lagos and beyond—bringing people closer to spaces they love.
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-16">
              {stats.map((stat) => (
                <motion.div
                  key={stat.label}
                  {...fadeUp}
                  className="bg-[var(--surface-warm)] rounded-[16px] p-24 md:p-32 flex flex-col justify-between min-h-[128px]"
                >
                  <span className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-[var(--foreground)]">
                    {stat.value}
                  </span>
                  <span className="text-xs text-[var(--foreground-muted)] mt-16">
                    {stat.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* About the Studio Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-32 lg:gap-48 items-center">
            <motion.div {...fadeUp} className="lg:col-span-5">
              <div className="relative rounded-[24px] overflow-hidden aspect-[4/4.3] bg-[var(--surface-warm)]">
                <img
                  src={ServiceImage1}
                  alt="Curated interior materials and architectural space by JR Design and Build"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute bottom-16 left-16 right-16 sm:right-auto sm:max-w-[260px] bg-[var(--surface-card)]/95 backdrop-blur-md rounded-[12px] p-16 shadow-sm">
                  <span className="block w-1.5 h-1.5 rounded-full bg-[var(--primary)] mb-8" aria-hidden="true" />
                  <p className="text-xs leading-relaxed text-[var(--foreground)] font-medium">
                    Thoughtful materials and structures tailored to how you live and work.
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div {...fadeUp} className="lg:col-span-7 lg:pl-16">
              <div className="flex items-center gap-8 mb-16">
                <span className="w-2 h-2 rounded-full bg-[var(--primary)]" aria-hidden="true" />
                <span className="text-xs font-medium tracking-[0.2em] uppercase text-[var(--foreground-muted)]">
                  About the Studio
                </span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight leading-[1.1] text-[var(--foreground)] mb-24">
                Spaces With Purpose.
                <br />
                Design With Meaning.
              </h2>

              <div className="space-y-16 text-sm md:text-base text-[var(--foreground-muted)] leading-relaxed max-w-xl mb-32">
                <p>
                  At JR Design and Build, we believe great architecture goes beyond aesthetics. It
                  is about shaping environments that feel grounded, function effortlessly, and
                  stand the test of time.
                </p>
                <p>
                  Our multidisciplinary team combines architectural design, interior curation,
                  statutory land documentation, and full construction management under one roof.
                </p>
              </div>

              <div className="border-t border-[var(--border-subtle)] mb-32 max-w-xl">
                {studioHighlights.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between py-12 border-b border-[var(--border-subtle)] text-sm"
                  >
                    <span className="text-[var(--foreground)] font-medium">{item.label}</span>
                    <span className="text-[var(--foreground-muted)]">{item.value}</span>
                  </div>
                ))}
              </div>

              <a
                href="#portfolio"
                className="inline-flex items-center gap-8 rounded-full bg-[var(--nav-cta-bg)] text-[var(--nav-cta-text)] px-24 py-[12px] text-sm font-medium hover:bg-[var(--primary)] transition-colors duration-300"
              >
                <span>Discover Our Work</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--primary)]" aria-hidden="true" />
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section (Warm Stone Surface) */}
      <section
        id="services"
        className="bg-[var(--surface-warm)] py-56 md:py-72"
        aria-label="Our Services"
      >
        <div className="max-w-[1440px] mx-auto px-16 md:px-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-32 lg:gap-48 items-start">
            {/* Left Sticky Intro */}
            <motion.div {...fadeUp} className="lg:col-span-5 lg:sticky lg:top-96">
              <div className="flex items-center gap-8 mb-16">
                <span className="w-2 h-2 rounded-full bg-[var(--primary)]" aria-hidden="true" />
                <span className="text-xs font-medium tracking-[0.2em] uppercase text-[var(--foreground-muted)]">
                  Our Services
                </span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight leading-[1.1] text-[var(--foreground)] mb-16">
                Thoughtful Design
                <br />
                for Every Space.
              </h2>

              <p className="text-sm md:text-base text-[var(--foreground-muted)] leading-relaxed max-w-md mb-24">
                We offer a complete suite of architectural, interior, documentation, and
                construction services tailored to transform your vision into structural reality.
              </p>

              <a
                href="#contact"
                className="inline-flex items-center gap-8 rounded-full bg-[var(--nav-cta-bg)] text-[var(--nav-cta-text)] px-24 py-[12px] text-sm font-medium hover:bg-[var(--primary)] transition-colors duration-300"
              >
                <span>Start a Consultation</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--primary)]" aria-hidden="true" />
              </a>

              <div className="hidden lg:block mt-32 rounded-[16px] overflow-hidden aspect-[16/10] bg-[var(--background)]">
                <img
                  src={AboutImage}
                  alt="Architectural exterior visualization"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </motion.div>

            {/* Right Stacked Service Cards */}
            <div className="lg:col-span-7 flex flex-col gap-16">
              {services.map((service) => (
                <motion.article
                  key={service.number}
                  {...fadeUp}
                  className="bg-[var(--surface-card)] rounded-[16px] p-24 md:p-32 border border-[var(--border-subtle)] flex flex-col sm:flex-row items-start gap-16 sm:gap-24 hover:border-[var(--primary)]/40 transition-colors duration-300"
                >
                  <div className="w-40 h-40 rounded-full bg-[var(--surface-warm)] text-[var(--foreground)] flex items-center justify-center shrink-0">
                    {service.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-8 mb-8">
                      <h3 className="font-display text-lg md:text-xl font-semibold text-[var(--foreground)]">
                        {service.title}
                      </h3>
                      <span className="text-xs font-mono text-[var(--foreground-muted)]">
                        {service.number}
                      </span>
                    </div>
                    <p className="text-sm text-[var(--foreground-muted)] leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Services;
