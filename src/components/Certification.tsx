import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ShieldCheck, ZoomIn, X, FileCheck, Award } from 'lucide-react';
import CacImage from '../assets/Cac.png';

const credentials = [
  { label: 'Registered Entity', value: 'JR DESIGN AND BUILD LTD' },
  { label: 'Company RC Number', value: 'RC 9743120' },
  { label: 'Tax Identification (TIN)', value: '2622408158474' },
  { label: 'Statutory Act', value: 'CAMA 2020 (Corporate Affairs Commission)' },
];

const trustHighlights = [
  {
    number: '01',
    icon: <ShieldCheck className="w-5 h-5" />,
    title: 'Full Corporate Incorporation',
    detail:
      'Officially certified by the Registrar-General under the Companies and Allied Matters Act 2020.',
  },
  {
    number: '02',
    icon: <FileCheck className="w-5 h-5" />,
    title: 'Authorized Land Documentation',
    detail:
      'Legal authority to facilitate title searches, survey plans, C of O processing, and municipal permits.',
  },
  {
    number: '03',
    icon: <Award className="w-5 h-5" />,
    title: 'Guaranteed Client Protection',
    detail:
      'Every design contract and construction milestone is legally binding with total corporate transparency.',
  },
];

const Certification: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsModalOpen(false);
    };
    if (isModalOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isModalOpen]);

  return (
    <section
      id="certification"
      className="bg-[var(--surface-warm)] py-56 md:py-72"
      aria-label="Accreditation and Legal Certification"
    >
      <div className="max-w-[1440px] mx-auto px-16 md:px-24">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-48">
          <div className="inline-flex items-center gap-8 mb-16">
            <span className="w-2 h-2 rounded-full bg-[var(--primary)]" aria-hidden="true" />
            <span className="text-xs font-medium tracking-[0.2em] uppercase text-[var(--foreground-muted)]">
              Accreditation &amp; Principles
            </span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight leading-[1.1] text-[var(--foreground)] mb-16">
            Good Design Is Built
            <br />
            On Verified Trust.
          </h2>

          <p className="text-sm md:text-base text-[var(--foreground-muted)] leading-relaxed">
            JR DESIGN AND BUILD LTD is a legally incorporated architectural and construction
            practice in Nigeria, ensuring total transparency on every project.
          </p>
        </div>

        {/* 3 White Rounded Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-24 mb-40">
          {trustHighlights.map((item) => (
            <motion.div
              key={item.number}
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: shouldReduceMotion ? 0.1 : 0.5 }}
              className="bg-[var(--surface-card)] rounded-[16px] p-24 md:p-32 border border-[var(--border-subtle)] flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-24">
                <div className="w-40 h-40 rounded-full bg-[var(--surface-warm)] text-[var(--foreground)] flex items-center justify-center">
                  {item.icon}
                </div>
                <span className="text-xs font-mono text-[var(--foreground-muted)]">
                  {item.number}
                </span>
              </div>

              <div>
                <h3 className="font-display text-lg font-semibold text-[var(--foreground)] mb-8">
                  {item.title}
                </h3>
                <p className="text-sm text-[var(--foreground-muted)] leading-relaxed">
                  {item.detail}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CAC Certificate & Statutory Credentials Card */}
        <div className="bg-[var(--surface-card)] rounded-[24px] p-24 md:p-40 border border-[var(--border-subtle)] grid grid-cols-1 lg:grid-cols-12 gap-32 items-center">
          <div className="lg:col-span-5">
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="relative w-full max-w-sm mx-auto block rounded-[16px] overflow-hidden aspect-[1/1.3] bg-[var(--surface-warm)] group cursor-pointer border border-[var(--border-subtle)]"
              aria-label="Enlarge CAC Certificate of Incorporation"
            >
              <img
                src={CacImage}
                alt="Official Certificate of Incorporation of JR DESIGN AND BUILD LTD, RC 9743120"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-8">
                <div className="w-40 h-40 rounded-full bg-white text-[var(--foreground)] flex items-center justify-center shadow-lg">
                  <ZoomIn size={18} />
                </div>
                <span className="text-xs font-medium text-white bg-black/75 px-16 py-8 rounded-full">
                  View Full Certificate
                </span>
              </div>
            </button>
          </div>

          <div className="lg:col-span-7">
            <div className="flex items-center gap-8 mb-16">
              <span className="w-2 h-2 rounded-full bg-[var(--primary)]" aria-hidden="true" />
              <span className="text-xs font-medium tracking-[0.2em] uppercase text-[var(--foreground-muted)]">
                Corporate Affairs Commission
              </span>
            </div>

            <h3 className="font-display text-2xl sm:text-3xl font-medium text-[var(--foreground)] mb-16">
              Statutory Registration &amp; Credentials
            </h3>

            <p className="text-sm text-[var(--foreground-muted)] leading-relaxed mb-24 max-w-xl">
              Every architectural drawing, land documentation filing, and construction contract is
              backed by our verified corporate registration.
            </p>

            <div className="border-t border-[var(--border-subtle)] mb-24">
              {credentials.map((cred) => (
                <div
                  key={cred.label}
                  className="flex flex-col sm:flex-row sm:items-center justify-between py-12 border-b border-[var(--border-subtle)] gap-4 text-sm"
                >
                  <span className="text-[var(--foreground-muted)]">{cred.label}</span>
                  <span className="font-display font-semibold text-[var(--foreground)]">
                    {cred.value}
                  </span>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center gap-8 rounded-full bg-[var(--nav-cta-bg)] text-[var(--nav-cta-text)] px-24 py-[12px] text-sm font-medium hover:bg-[var(--primary)] transition-colors duration-300 cursor-pointer"
            >
              <span>Inspect Official Certificate</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--primary)]" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Enlarged Certificate Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsModalOpen(false)}
            className="fixed inset-0 z-[200] bg-black/90 backdrop-blur-md flex items-center justify-center p-16 md:p-32"
            role="dialog"
            aria-modal="true"
            aria-label="CAC Certificate of Incorporation"
          >
            <div
              className="relative max-w-3xl w-full bg-white rounded-[20px] p-16 md:p-24 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between pb-12 mb-16 border-b border-[var(--border-subtle)]">
                <div>
                  <span className="text-xs uppercase tracking-widest text-[var(--primary)] font-semibold">
                    RC 9743120
                  </span>
                  <h4 className="font-display text-base font-bold text-[var(--foreground)]">
                    JR DESIGN AND BUILD LTD — Certificate of Incorporation
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="w-32 h-32 rounded-full border border-[var(--border-subtle)] flex items-center justify-center text-[var(--foreground)] hover:border-[var(--primary)] cursor-pointer"
                  aria-label="Close certificate preview"
                >
                  <X size={16} />
                </button>
              </div>
              <div className="max-h-[75vh] overflow-auto rounded-[12px] bg-[var(--surface-warm)]">
                <img
                  src={CacImage}
                  alt="CAC Certificate of Incorporation"
                  className="w-full h-auto object-contain"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Certification;
