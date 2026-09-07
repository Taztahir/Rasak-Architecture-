import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ShieldCheck, ZoomIn, X, FileCheck, Award } from 'lucide-react';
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
      description: 'Duly registered private company limited by shares'
    },
    {
      label: 'Registration Number (RC)',
      value: 'RC 9743120',
      description: 'Official registration with the Corporate Affairs Commission'
    },
    {
      label: 'Tax Identification Number (TIN)',
      value: '2622408158474',
      description: 'Statutory federal tax identification & compliance'
    },
    {
      label: 'Governing Legislation',
      value: 'CAMA 2020',
      description: 'Companies and Allied Matters Act 2020, Federal Republic of Nigeria'
    }
  ];

  const trustHighlights = [
    {
      icon: <ShieldCheck className="w-5 h-5 text-architecture-gold" />,
      title: 'Legally Incorporated & Certified',
      detail: 'Officially registered with the Corporate Affairs Commission (CAC) under the laws of Nigeria.'
    },
    {
      icon: <FileCheck className="w-5 h-5 text-architecture-gold" />,
      title: 'Authorized Documentation & Title Processing',
      detail: 'Legitimate corporate capacity to execute land documentation, survey plans, and architectural approvals.'
    },
    {
      icon: <Award className="w-5 h-5 text-architecture-gold" />,
      title: 'Guaranteed Client Security',
      detail: 'Transparency, legal accountability, and contractual integrity for every construction and design project.'
    }
  ];

  return (
    <section
      id="certification"
      className="bg-architecture-offwhite py-48 md:py-64 relative overflow-hidden border-t border-b border-architecture-silver/10"
      aria-label="CAC Certification and Accreditation"
    >
      {/* Decorative Technical Background Elements */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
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
                03 / Accreditation &amp; Trust
              </span>
              <div className="w-12 h-[1px] bg-architecture-gold/30" />
            </div>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black uppercase tracking-tighter font-display leading-[1.0] text-architecture-charcoal">
              Certified Excellence, <br />
              <span className="text-architecture-gold italic font-display font-light normal-case">
                Legally Protected.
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
              Confidence is the foundation of every structure we build. JR DESIGN AND BUILD LTD is a fully accredited, corporate-registered architecture and construction firm in Nigeria.
            </p>
          </motion.div>
        </div>

        {/* Main Content Grid: Interactive Certificate Display + Trust Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">

          {/* Left Column: Certificate Showcase Card */}
          <motion.div
            initial={{ opacity: 0, x: shouldReduceMotion ? 0 : -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 flex justify-center"
          >
            <figure className="relative group w-full max-w-md">
              {/* Architectural Framing Accents */}
              <div className="absolute -top-3 -left-3 w-8 h-8 border-t-2 border-l-2 border-architecture-gold pointer-events-none z-20" />
              <div className="absolute -bottom-3 -right-3 w-8 h-8 border-b-2 border-r-2 border-architecture-gold pointer-events-none z-20" />

              <div className="relative bg-white p-6 shadow-xl border border-architecture-silver/20 overflow-hidden">
                {/* Official Verification Ribbon */}
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-architecture-silver/15">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-[10px] font-mono uppercase tracking-widest text-architecture-charcoal/70 font-semibold">
                      CAC Verified Corporate Body
                    </span>
                  </div>

                </div>

                {/* Certificate Thumbnail with Hover Effect */}
                <button
                  type="button"
                  onClick={() => setIsModalOpen(true)}
                  className="relative w-full aspect-[1/1.35] bg-architecture-offwhite overflow-hidden cursor-pointer block group/img text-left focus:outline-none focus:ring-2 focus:ring-architecture-gold"
                  aria-label="Enlarge CAC Registration Certificate"
                >
                  <img
                    src={CacImage}
                    alt="Official Certificate of Incorporation for JR DESIGN AND BUILD LTD issued by Corporate Affairs Commission Nigeria, Registration Number 9743120"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover/img:scale-105"
                    loading="lazy"
                  />

                  {/* Subtle Gradient & Hover Overlay */}
                  <div className="absolute inset-0 bg-architecture-charcoal/30 opacity-0 group-hover/img:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-4 text-center">
                    <div className="w-12 h-12 bg-white/90 text-architecture-charcoal flex items-center justify-center shadow-lg transform translate-y-4 group-hover/img:translate-y-0 transition-transform duration-300">
                      <ZoomIn className="w-6 h-6 text-architecture-charcoal" />
                    </div>
                    <span className="text-white font-display text-xs uppercase tracking-[0.2em] font-bold mt-4 bg-architecture-charcoal/80 px-3 py-1">
                      Click to Enlarge Certificate
                    </span>
                  </div>
                </button>

                <figcaption className="mt-4 pt-3 border-t border-architecture-silver/15 flex items-center justify-between">
                  <p className="text-[11px] text-architecture-charcoal/70 font-sans">
                    Federal Republic of Nigeria • CAMA 2020
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(true)}
                    className="text-[11px] uppercase tracking-wider font-semibold text-architecture-gold hover:text-architecture-charcoal transition-colors flex items-center gap-1 cursor-pointer"
                  >
                    Inspect Document <ZoomIn className="w-3 h-3" />
                  </button>
                </figcaption>
              </div>
            </figure>
          </motion.div>

          {/* Right Column: Key Credentials & Trust Points */}
          <motion.div
            initial={{ opacity: 0, x: shouldReduceMotion ? 0 : 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 space-y-8"
          >
            {/* Credentials Matrix */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {credentials.map((cred, index) => (
                <article
                  key={index}
                  className="bg-white p-6 border border-architecture-silver/15 shadow-sm hover:border-architecture-gold/40 transition-colors"
                >
                  <div className="text-[10px] uppercase font-mono tracking-widest text-architecture-gold font-bold mb-1">
                    {cred.label}
                  </div>
                  <div className="font-display text-base font-bold uppercase tracking-tight text-architecture-charcoal mb-1">
                    {cred.value}
                  </div>
                  <p className="text-xs text-architecture-charcoal/60 leading-relaxed font-sans">
                    {cred.description}
                  </p>
                </article>
              ))}
            </div>

            {/* Trust Assurance List */}
            <div className="bg-white p-8 border border-architecture-silver/15 shadow-sm space-y-6">
              <h3 className="text-xs font-mono uppercase tracking-[0.3em] text-architecture-charcoal/50 pb-2 border-b border-architecture-silver/15">
                Why Corporate Registration Matters For Your Project
              </h3>

              <ul className="space-y-4">
                {trustHighlights.map((item, index) => (
                  <li key={index} className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-8 h-8 rounded-none bg-architecture-offwhite border border-architecture-silver/20 flex items-center justify-center">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold uppercase tracking-wider text-architecture-charcoal font-display">
                        {item.title}
                      </h4>
                      <p className="text-xs text-architecture-charcoal/65 leading-relaxed font-sans mt-0.5">
                        {item.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Direct Action Row */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="btn-primary cursor-pointer flex items-center gap-2"
              >
                <span>View Full Certificate</span>
                <ZoomIn className="w-4 h-4" />
              </button>

              <a
                href="#contact"
                className="text-xs uppercase tracking-[0.25em] font-display font-semibold text-architecture-charcoal hover:text-architecture-gold transition-colors py-4 px-2"
              >
                Inquire With Our Certified Team →
              </a>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Lightbox Modal for High-Resolution Certificate Inspection */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsModalOpen(false)}
            className="fixed inset-0 z-[200] bg-architecture-charcoal/90 backdrop-blur-md flex items-center justify-center p-4 md:p-8 select-none"
            role="dialog"
            aria-modal="true"
            aria-label="Certificate of Incorporation preview"
          >
            {/* Modal Container */}
            <motion.div
              initial={{ scale: shouldReduceMotion ? 1 : 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: shouldReduceMotion ? 1 : 0.95, opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full max-h-[92vh] bg-white border border-architecture-silver/30 shadow-2xl flex flex-col overflow-hidden"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between px-6 py-4 bg-architecture-charcoal text-white border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-architecture-gold" />
                  <div>
                    <h3 className="text-xs font-display uppercase tracking-widest font-bold">
                      Corporate Affairs Commission Certificate
                    </h3>
                    <p className="text-[10px] text-white/50 font-mono">
                      JR DESIGN AND BUILD LTD • RC NO. 9743120
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="w-8 h-8 rounded-none border border-white/20 hover:border-architecture-gold hover:text-architecture-gold flex items-center justify-center text-white/70 transition-colors cursor-pointer"
                  aria-label="Close certificate modal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Modal Image Display */}
              <div className="overflow-y-auto p-4 md:p-8 flex justify-center bg-architecture-offwhite">
                <img
                  src={CacImage}
                  alt="Certificate of Incorporation of JR DESIGN AND BUILD LTD issued by the Registrar-General of Corporate Affairs Commission"
                  className="max-h-[75vh] w-auto object-contain shadow-md border border-architecture-silver/20"
                />
              </div>

              {/* Modal Footer */}
              <div className="px-6 py-3 bg-white border-t border-architecture-silver/20 flex flex-wrap items-center justify-between text-[11px] text-architecture-charcoal/70">
                <span>Tax ID Number (TIN): <strong>2622408158474</strong></span>
                <span className="font-mono text-[10px] text-architecture-gold font-bold">OFFICIALLY VERIFIED</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Certification;
