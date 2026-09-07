import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ShieldCheck, ZoomIn, X, FileCheck, Award, ArrowRight } from 'lucide-react';
import CacImage from '../assets/Cac.png';

const Certification: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  // Handle ESC key to close modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsModalOpen(false);
      }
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

  const credentials = [
    {
      label: 'Registered Entity',
      value: 'JR DESIGN AND BUILD LTD',
      detail: 'Private Company Limited by Shares'
    },
    {
      label: 'Company RC Number',
      value: 'RC 9743120',
      detail: 'Corporate Affairs Commission'
    },
    {
      label: 'Tax Identification (TIN)',
      value: '2622408158474',
      detail: 'Federal Republic of Nigeria'
    },
    {
      label: 'Statutory Act',
      value: 'CAMA 2020',
      detail: 'Companies & Allied Matters Act'
    }
  ];

  const trustHighlights = [
    {
      icon: <ShieldCheck className="w-5 h-5 text-architecture-gold" />,
      title: 'Full Corporate Incorporation',
      detail: 'Officially certified by the Registrar-General under the Companies and Allied Matters Act 2020.'
    },
    {
      icon: <FileCheck className="w-5 h-5 text-architecture-gold" />,
      title: 'Authorized Land Documentation',
      detail: 'Legal authority to facilitate title searches, survey plans, C of O processing, and municipal permits.'
    },
    {
      icon: <Award className="w-5 h-5 text-architecture-gold" />,
      title: 'Guaranteed Client Protection',
      detail: 'Every design contract and construction milestone is legally binding with total corporate transparency.'
    }
  ];

  return (
    <section
      id="certification"
      className="bg-architecture-offwhite py-48 md:py-64 relative overflow-hidden border-t border-b border-architecture-silver/10"
      aria-label="Accreditation and Legal Certification"
    >
      {/* Background Architectural Grid Lines */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none">
        <div className="absolute top-0 left-1/3 w-[1px] h-full bg-architecture-charcoal" />
        <div className="absolute top-0 right-1/3 w-[1px] h-full bg-architecture-charcoal" />
      </div>

      <div className="section-container relative z-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start mb-24 lg:mb-48 gap-8">
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <div className="flex items-center gap-4 mb-4">
              <span className="text-architecture-gold font-display font-medium tracking-[0.4em] uppercase text-xs">
                03 / Accreditation
              </span>
              <div className="w-12 h-[1px] bg-architecture-gold/30" />
            </div>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black uppercase tracking-tighter font-display leading-[1.0] text-architecture-charcoal">
              Corporate Accreditation &amp; <br />
              <span className="text-architecture-gold italic font-display font-light normal-case">
                Legal Verification.
              </span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:max-w-sm"
          >
            <p className="text-sm text-architecture-charcoal/60 leading-relaxed font-sans">
              Peace of mind is foundational to every structure we design and build. JR DESIGN AND BUILD LTD is a legally incorporated architectural and construction practice in Nigeria.
            </p>
          </motion.div>
        </div>

        {/* Balanced 2-Column Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* Left Column: Clean Certificate Showcase */}
          <motion.div
            initial={{ opacity: 0, x: shouldReduceMotion ? 0 : -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="w-full max-w-md bg-white border border-architecture-silver/20 shadow-md p-6 relative">
              {/* Header inside Certificate Card */}
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-architecture-silver/15">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-architecture-gold" />
                  <span className="text-[10px] font-mono uppercase tracking-widest text-architecture-charcoal font-semibold">
                    CAC Verified Corporate Body
                  </span>
                </div>
                <span className="text-[10px] font-mono text-architecture-gold font-bold">
                  RC 9743120
                </span>
              </div>

              {/* Certificate Image Frame */}
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="relative w-full aspect-[1/1.35] bg-architecture-offwhite overflow-hidden cursor-pointer block group text-left focus:outline-none focus:ring-1 focus:ring-architecture-gold"
                aria-label="Click to enlarge CAC certificate"
              >
                <img
                  src={CacImage}
                  alt="Official Certificate of Incorporation of JR DESIGN AND BUILD LTD, RC 9743120"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
                  loading="lazy"
                />

                {/* Subtle Hover Action Overlay */}
                <div className="absolute inset-0 bg-architecture-charcoal/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-4">
                  <div className="w-12 h-12 bg-white text-architecture-charcoal flex items-center justify-center shadow-lg">
                    <ZoomIn size={20} />
                  </div>
                  <span className="text-white font-display text-[10px] uppercase tracking-[0.2em] font-bold mt-3 bg-architecture-charcoal/90 px-3 py-1.5">
                    Click to Enlarge
                  </span>
                </div>
              </button>

              {/* Card Footer Bar */}
              <div className="mt-4 pt-3 border-t border-architecture-silver/15 flex items-center justify-between text-[11px]">
                <span className="text-architecture-charcoal/60 font-sans">
                  Federal Republic of Nigeria
                </span>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(true)}
                  className="text-architecture-gold font-semibold uppercase tracking-wider flex items-center gap-1 hover:text-architecture-charcoal transition-colors cursor-pointer"
                >
                  Inspect Certificate <ZoomIn size={12} />
                </button>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Key Corporate Data & Trust Assurance */}
          <motion.div
            initial={{ opacity: 0, x: shouldReduceMotion ? 0 : 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-8"
          >
            {/* Clean 4-Item Credential Matrix */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {credentials.map((cred, i) => (
                <div
                  key={i}
                  className="p-5 bg-white border-l-2 border-architecture-gold border-t border-r border-b border-architecture-silver/15 shadow-xs"
                >
                  <span className="text-[10px] uppercase font-mono tracking-widest text-architecture-charcoal/50 block mb-1">
                    {cred.label}
                  </span>
                  <span className="text-base font-bold font-display uppercase tracking-wider text-architecture-charcoal block">
                    {cred.value}
                  </span>
                  <span className="text-[11px] text-architecture-charcoal/60 font-sans block mt-0.5">
                    {cred.detail}
                  </span>
                </div>
              ))}
            </div>

            {/* Trust Assurance List */}
            <div className="space-y-4 pt-2">
              {trustHighlights.map((item, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-none bg-white border border-architecture-silver/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-wider text-architecture-charcoal font-display">
                      {item.title}
                    </h3>
                    <p className="text-xs text-architecture-charcoal/65 leading-relaxed font-sans mt-0.5">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Action Row */}
            <div className="pt-4 flex flex-wrap items-center gap-6 border-t border-architecture-silver/15">
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="btn-primary cursor-pointer flex items-center gap-3"
              >
                <span>Inspect Official Document</span>
                <ZoomIn size={14} />
              </button>

              <a
                href="#contact"
                className="text-xs uppercase tracking-[0.25em] font-display font-semibold text-architecture-charcoal hover:text-architecture-gold transition-colors flex items-center gap-2"
              >
                <span>Consult Our Certified Architects</span>
                <ArrowRight size={14} />
              </a>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsModalOpen(false)}
            className="fixed inset-0 z-[200] bg-architecture-charcoal/95 backdrop-blur-md flex items-center justify-center p-4 md:p-8 select-none"
            role="dialog"
            aria-modal="true"
            aria-label="Certificate of Incorporation preview"
          >
            <motion.div
              initial={{ scale: shouldReduceMotion ? 1 : 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: shouldReduceMotion ? 1 : 0.95, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full max-h-[92vh] bg-white border border-architecture-silver/30 shadow-2xl flex flex-col overflow-hidden"
            >
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-4 bg-architecture-charcoal text-white border-b border-white/10">
                <div>
                  <h3 className="text-xs font-display uppercase tracking-widest font-bold text-white">
                    Certificate of Incorporation
                  </h3>
                  <p className="text-[10px] text-architecture-gold font-mono">
                    JR DESIGN AND BUILD LTD • RC 9743120
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="w-8 h-8 border border-white/20 hover:border-architecture-gold hover:text-architecture-gold flex items-center justify-center text-white/70 transition-colors cursor-pointer"
                  aria-label="Close modal"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Certificate Image */}
              <div className="overflow-y-auto p-4 md:p-8 flex justify-center bg-architecture-offwhite">
                <img
                  src={CacImage}
                  alt="Official Certificate of Incorporation of JR DESIGN AND BUILD LTD"
                  className="max-h-[72vh] w-auto object-contain shadow-md"
                />
              </div>

              {/* Footer */}
              <div className="px-6 py-3 bg-white border-t border-architecture-silver/15 flex justify-between items-center text-[11px] text-architecture-charcoal/70">
                <span>Tax Identification Number (TIN): <strong>2622408158474</strong></span>
                <span className="font-mono text-[10px] text-architecture-gold font-bold uppercase">
                  Statutory CAC Verified
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Certification;
