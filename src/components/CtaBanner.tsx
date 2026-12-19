import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import DefaultCtaBg from '../assets/BUNGALOWSCENE3.jpeg';

interface CtaAction {
  label: string;
  to: string;
  variant?: 'primary' | 'glass';
  external?: boolean;
}

interface CtaBannerProps {
  title?: React.ReactNode;
  subtitle?: string;
  backgroundImage?: string;
  actions?: CtaAction[];
}

const defaultActions: CtaAction[] = [
  { label: 'Start a Project', to: '/contact', variant: 'primary' },
  { label: 'Contact Our Studio', to: '/contact', variant: 'glass' },
];

const CtaBanner: React.FC<CtaBannerProps> = ({
  title = (
    <>
      Let&apos;s Create Something
      <br />
      Extraordinary.
    </>
  ),
  subtitle = "Have a space in mind? We'd love to hear about your vision and explore how we can bring it to life.",
  backgroundImage = DefaultCtaBg,
  actions = defaultActions,
}) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="bg-[var(--background)] py-48 md:py-64" aria-label="Call to Action">
      <div className="max-w-[1440px] mx-auto px-16 md:px-24">
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: shouldReduceMotion ? 0.1 : 0.6 }}
          className="relative rounded-[24px] overflow-hidden min-h-[420px] md:min-h-[540px] bg-[var(--hero-bg)] flex items-center justify-center text-center p-24 sm:p-48 lg:p-64"
        >
          <img
            src={backgroundImage}
            alt=""
            className="absolute inset-0 w-full h-full object-cover opacity-55"
            loading="lazy"
          />
          <div
            className="absolute inset-0 bg-black/50 pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-[56px] font-medium tracking-tight leading-[1.08] text-[var(--hero-text)] mb-16 sm:mb-24">
              {title}
            </h2>
            <p className="text-sm sm:text-base text-[var(--hero-text-muted)] leading-relaxed mb-32 max-w-lg mx-auto">
              {subtitle}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-16">
              {actions.map((action) => {
                const className =
                  action.variant === 'glass'
                    ? 'inline-flex items-center gap-8 rounded-full bg-[var(--hero-glass-bg)] backdrop-blur-md border border-[var(--hero-glass-border)] text-[var(--hero-text)] px-24 py-[12px] text-sm font-medium hover:bg-[var(--hero-glass-bg-hover)] transition-colors duration-300'
                    : 'inline-flex items-center gap-8 rounded-full bg-[var(--hero-pill-bg)] text-[var(--hero-pill-text)] px-24 py-[12px] text-sm font-medium hover:bg-[var(--primary)] hover:text-white transition-colors duration-300';

                if (action.external) {
                  return (
                    <a key={action.label} href={action.to} className={className}>
                      <span>{action.label}</span>
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-[var(--primary)]"
                        aria-hidden="true"
                      />
                    </a>
                  );
                }

                return (
                  <Link key={action.label} to={action.to} className={className}>
                    <span>{action.label}</span>
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[var(--primary)]"
                      aria-hidden="true"
                    />
                  </Link>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CtaBanner;
