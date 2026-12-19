import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import Logo from '../assets/Logo-main.png';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : 'unset';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  const navItems = [
    { name: 'Home', to: '/' },
    { name: 'Services', to: '/#services' },
    { name: 'Projects', to: '/projects' },
    { name: 'Accreditation', to: '/#certification' },
    { name: 'Contact', to: '/contact' },
  ];

  const isActive = (to: string) => {
    if (to === '/') return pathname === '/' && !hash;
    if (to.startsWith('/#')) return pathname === '/' && hash === to.slice(1);
    return pathname === to;
  };

  const menuVariants = {
    closed: {
      x: '100%',
      transition: shouldReduceMotion
        ? { duration: 0.01 }
        : { type: 'spring' as const, stiffness: 400, damping: 40 },
    },
    open: {
      x: 0,
      transition: shouldReduceMotion
        ? { duration: 0.01 }
        : {
            type: 'spring' as const,
            stiffness: 400,
            damping: 40,
            staggerChildren: 0.06,
            delayChildren: 0.1,
          },
    },
  };

  const itemVariants = {
    closed: { x: shouldReduceMotion ? 0 : 24, opacity: 0 },
    open: { x: 0, opacity: 1 },
  };

  const backdropVariants = {
    closed: { opacity: 0 },
    open: { opacity: 1 },
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[var(--nav-bg-scrolled)] backdrop-blur-md shadow-sm'
            : 'bg-[var(--nav-bg)]'
        }`}
      >
        <nav
          aria-label="Primary Navigation"
          className="max-w-[1440px] mx-auto px-16 md:px-24 h-[72px] flex items-center justify-between gap-24"
        >
          {/* Brand Logo */}
          <Link
            to="/"
            className="flex items-center gap-8 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] rounded-lg shrink-0"
          >
            <img
              src={Logo}
              alt="JR Design and Build Construction"
              className="h-[40px] md:h-[44px] w-auto object-contain"
            />
            <span className="font-display text-sm md:text-base font-bold tracking-[0.14em] uppercase text-[var(--foreground)]">
              JRDESIGNANDBUILD
            </span>
          </Link>

          {/* Desktop Navigation & CTA */}
          <div className="hidden lg:flex items-center gap-24 lg:gap-32">
            <ul className="flex items-center gap-24 lg:gap-32 list-none m-0 p-0">
              {navItems.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.to}
                    className={`text-sm transition-colors duration-200 whitespace-nowrap ${
                      isActive(item.to)
                        ? 'font-semibold text-[var(--foreground)]'
                        : 'font-medium text-[var(--foreground-muted)] hover:text-[var(--foreground)]'
                    }`}
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>

            <Link
              to="/contact"
              className="inline-flex items-center gap-8 rounded-full bg-[var(--nav-cta-bg)] text-[var(--nav-cta-text)] px-24 py-[10px] text-sm font-medium hover:bg-[var(--primary)] transition-colors duration-300 shrink-0"
            >
              <span>Start a Project</span>
              <span
                className="w-1.5 h-1.5 rounded-full bg-[var(--primary)] group-hover:bg-white transition-colors"
                aria-hidden="true"
              />
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            className="lg:hidden relative z-[60] w-40 h-40 rounded-full bg-[var(--surface-warm)] flex items-center justify-center text-[var(--foreground)] hover:text-[var(--primary)] transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>
      </header>

      {/* Mobile Side Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              variants={backdropVariants}
              initial="closed"
              animate="open"
              exit="closed"
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/25 backdrop-blur-sm z-[51] lg:hidden"
            />

            <motion.aside
              aria-label="Mobile Navigation"
              variants={menuVariants}
              initial="closed"
              animate="open"
              exit="closed"
              className="fixed top-0 right-0 h-full w-[82%] max-w-[380px] bg-[var(--nav-bg)] z-[55] lg:hidden shadow-2xl flex flex-col p-32"
            >
              <div className="mt-48 mb-32">
                <div className="w-12 h-[2px] bg-[var(--primary)] mb-8" />
                <span className="text-[11px] uppercase tracking-[0.25em] text-[var(--foreground-muted)]">
                  Navigation
                </span>
              </div>

              <ul className="flex flex-col space-y-16 list-none p-0 m-0">
                {navItems.map((item) => (
                  <motion.li key={item.name} variants={itemVariants}>
                    <Link
                      to={item.to}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="flex items-center justify-between py-8 text-xl font-display font-semibold text-[var(--foreground)] hover:text-[var(--primary)] transition-colors"
                    >
                      <span>{item.name}</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--primary)] opacity-60" />
                    </Link>
                  </motion.li>
                ))}
              </ul>

              <motion.div variants={itemVariants} className="mt-auto pt-24">
                <Link
                  to="/contact"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-8 rounded-full bg-[var(--nav-cta-bg)] text-[var(--nav-cta-text)] px-24 py-16 text-sm font-medium hover:bg-[var(--primary)] transition-colors"
                >
                  <span>Start a Project</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--primary)]" aria-hidden="true" />
                </Link>
                <div className="mt-24 flex justify-between items-center text-[11px] uppercase tracking-widest text-[var(--foreground-muted)]">
                  <span>Architecture &amp; Design</span>
                  <span>Lagos, NG</span>
                </div>
              </motion.div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
