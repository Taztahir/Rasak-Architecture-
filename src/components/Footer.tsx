import React from 'react';
import Logo from '../assets/Logo2.PNG';

const socialLinks = [
  {
    name: 'TikTok',
    href: 'https://www.tiktok.com/@jrdesignandbuild5?_r=1&_t=ZS-95YL6O7vI0a',
  },
  {
    name: 'X (Twitter)',
    href: 'https://x.com/hardeybayur_jr?s=21',
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/abdulrasak05?igsh=MXU0eTZ4YmhpeWJueg%3D%3D&utm_source=qr',
  },
];

const Footer: React.FC = () => {
  return (
    <footer className="bg-[var(--surface-warm)] text-[var(--foreground)] pt-56 pb-24 border-t border-[var(--border-subtle)] overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-16 md:px-24">
        {/* Top 5-Column Directory */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-32 pb-48">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-16">
            <a href="#home" className="inline-flex items-center gap-8">
              <div className="w-32 h-32 rounded-lg bg-[var(--foreground)] flex items-center justify-center p-1 overflow-hidden">
                <img
                  src={Logo}
                  alt="JR Design & Build Logo"
                  className="w-full h-full object-contain brightness-0 invert"
                />
              </div>
              <span className="font-display text-sm font-bold tracking-[0.14em] uppercase">
                JRDESIGNANDBUILD
              </span>
            </a>

            <h3 className="font-display text-xl font-medium text-[var(--foreground)]">
              Spaces Designed to Inspire.
            </h3>

            <p className="text-xs text-[var(--foreground-muted)] leading-relaxed max-w-xs">
              Multidisciplinary architecture, interior design, land documentation, and construction
              studio shaping timeless spaces in Nigeria.
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-semibold text-[var(--foreground)] mb-16">Navigation</h4>
            <ul className="space-y-8 text-xs text-[var(--foreground-muted)] list-none p-0 m-0">
              <li>
                <a href="#home" className="hover:text-[var(--foreground)] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[var(--foreground)] transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#portfolio" className="hover:text-[var(--foreground)] transition-colors">
                  Portfolio
                </a>
              </li>
              <li>
                <a
                  href="#certification"
                  className="hover:text-[var(--foreground)] transition-colors"
                >
                  Accreditation
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[var(--foreground)] transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-semibold text-[var(--foreground)] mb-16">Contact</h4>
            <ul className="space-y-8 text-xs text-[var(--foreground-muted)] list-none p-0 m-0">
              <li>
                <a
                  href="mailto:Hardeybayurjnr31@gmail.com"
                  className="hover:text-[var(--foreground)] transition-colors break-all"
                >
                  Hardeybayurjnr31@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="tel:09066791399"
                  className="hover:text-[var(--foreground)] transition-colors"
                >
                  09066791399
                </a>
              </li>
              <li>Lagos, Nigeria</li>
            </ul>
          </div>

          {/* Socials */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-semibold text-[var(--foreground)] mb-16">Socials</h4>
            <ul className="space-y-8 text-xs text-[var(--foreground-muted)] list-none p-0 m-0">
              {socialLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[var(--foreground)] transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Accreditation */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-semibold text-[var(--foreground)] mb-16">
              Accreditation
            </h4>
            <ul className="space-y-8 text-xs text-[var(--foreground-muted)] list-none p-0 m-0">
              <li>JR DESIGN AND BUILD LTD</li>
              <li>CAC RC: 9743120</li>
              <li>TIN: 2622408158474</li>
            </ul>
          </div>
        </div>

        {/* Giant Watermark Brand Wordmark */}
        <div className="py-16 select-none overflow-hidden" aria-hidden="true">
          <div className="font-display font-bold uppercase tracking-tight text-center text-[clamp(2.25rem,8.5vw,8.5rem)] leading-[0.9] text-[var(--foreground)]/10 whitespace-nowrap">
            JRDESIGNANDBUILD
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-24 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row justify-between items-center gap-16 text-[11px] text-[var(--foreground-muted)]">
          <p>© 2026 JR Design and Build Ltd. All Rights Reserved.</p>
          <div className="flex items-center gap-16">
            <a href="#certification" className="hover:text-[var(--foreground)] transition-colors">
              CAC Verified • RC 9743120
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
