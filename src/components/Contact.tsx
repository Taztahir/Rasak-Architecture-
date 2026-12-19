import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, FileText } from 'lucide-react';
import CtaBgImage from '../assets/BUNGALOWSCENE3.jpeg';

const contactMethods = [
  {
    icon: <Mail className="w-5 h-5" />,
    label: 'Email Inquiry',
    val: 'Hardeybayurjnr31@gmail.com',
    href: 'mailto:Hardeybayurjnr31@gmail.com',
  },
  {
    icon: <Phone className="w-5 h-5" />,
    label: 'Direct Line',
    val: '09066791399',
    href: 'tel:09066791399',
  },
  {
    icon: <MapPin className="w-5 h-5" />,
    label: 'Studio',
    val: 'Ojo Local Government Secretariat, Lagos',
    href: 'https://www.google.com/maps/search/Ojo+Local+Government+Secretariat+Olojo+Drive+Lagos+Nigeria',
  },
];

const Contact: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="contact"
      className="bg-[var(--background)] py-56 md:py-72"
      aria-label="Contact and Project Inquiry"
    >
      <div className="max-w-[1440px] mx-auto px-16 md:px-24 space-y-48">
        {/* Rounded Dark CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: shouldReduceMotion ? 0.1 : 0.6 }}
          className="relative rounded-[24px] overflow-hidden min-h-[340px] md:min-h-[400px] bg-[var(--hero-bg)] flex items-center justify-center text-center p-24 sm:p-48"
        >
          <img
            src={CtaBgImage}
            alt=""
            className="absolute inset-0 w-full h-full object-cover opacity-55"
            loading="lazy"
          />
          <div
            className="absolute inset-0 bg-black/55 pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-xl mx-auto">
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight leading-[1.1] text-[var(--hero-text)] mb-16">
              Let&apos;s Create Something
              <br />
              Extraordinary.
            </h2>
            <p className="text-sm sm:text-base text-[var(--hero-text-muted)] leading-relaxed mb-24">
              Have a project in mind? We&apos;d love to hear about your vision and explore how we
              can bring it to life.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-16">
              <a
                href="#contact-form"
                className="inline-flex items-center gap-8 rounded-full bg-[var(--hero-pill-bg)] text-[var(--hero-pill-text)] px-24 py-[12px] text-sm font-medium hover:bg-[var(--primary)] hover:text-white transition-colors duration-300"
              >
                <span>Start a Project</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--primary)]" aria-hidden="true" />
              </a>
              <a
                href="tel:09066791399"
                className="inline-flex items-center gap-8 rounded-full bg-[var(--hero-glass-bg)] backdrop-blur-md border border-[var(--hero-glass-border)] text-[var(--hero-text)] px-24 py-[12px] text-sm font-medium hover:bg-[var(--hero-glass-bg-hover)] transition-colors duration-300"
              >
                <span>Schedule Consultation</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--primary)]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Contact Details + Inquiry Form */}
        <div
          id="contact-form"
          className="grid grid-cols-1 lg:grid-cols-12 gap-32 lg:gap-48 items-start"
        >
          {/* Left: Studio Contact Info */}
          <div className="lg:col-span-5 space-y-24">
            <div>
              <div className="flex items-center gap-8 mb-16">
                <span className="w-2 h-2 rounded-full bg-[var(--primary)]" aria-hidden="true" />
                <span className="text-xs font-medium tracking-[0.2em] uppercase text-[var(--foreground-muted)]">
                  Get In Touch
                </span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-medium text-[var(--foreground)] mb-12">
                Let&apos;s Build Together
              </h3>
              <p className="text-sm text-[var(--foreground-muted)] leading-relaxed">
                Reach out directly for architectural design, interior transformations,
                construction supervision, or statutory land documentation.
              </p>
            </div>

            <div className="space-y-16">
              {contactMethods.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="flex items-center gap-16 p-16 rounded-[16px] bg-[var(--surface-warm)] border border-transparent hover:border-[var(--primary)]/40 transition-colors group"
                >
                  <div className="w-40 h-40 rounded-full bg-[var(--surface-card)] text-[var(--foreground)] flex items-center justify-center shrink-0 group-hover:bg-[var(--primary)] group-hover:text-white transition-colors">
                    {item.icon}
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] uppercase tracking-wider text-[var(--foreground-muted)] font-medium">
                      {item.label}
                    </div>
                    <div className="text-sm font-medium text-[var(--foreground)] truncate">
                      {item.val}
                    </div>
                  </div>
                </a>
              ))}
            </div>

            <div className="rounded-[16px] bg-[var(--surface-warm)] p-24 border border-[var(--border-subtle)] flex items-start gap-16">
              <div className="w-32 h-32 rounded-full bg-[var(--surface-card)] text-[var(--primary)] flex items-center justify-center shrink-0">
                <FileText className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-[var(--foreground)] mb-4">
                  Land Documentation Desk
                </h4>
                <p className="text-xs text-[var(--foreground-muted)] leading-relaxed">
                  Specialized in Survey Plans, C of O processing, and Land Search verification.
                  Select &ldquo;Land Docs&rdquo; in the form to begin.
                </p>
              </div>
            </div>
          </div>

          {/* Right: Clean Rounded Form Card */}
          <div className="lg:col-span-7">
            <div className="rounded-[24px] bg-[var(--surface-warm)] p-24 sm:p-40 border border-[var(--border-subtle)]">
              <form
                action="https://formsubmit.co/Hardeybayurjnr31@gmail.com"
                method="POST"
                className="space-y-24"
              >
                <input
                  type="hidden"
                  name="_subject"
                  value="New Project Enquiry — JR Design and Build"
                />
                <input
                  type="hidden"
                  name="_next"
                  value={typeof window !== 'undefined' ? window.location.href : ''}
                />
                <input type="hidden" name="_captcha" value="false" />
                <input type="text" name="_honey" style={{ display: 'none' }} />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-16">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-xs font-medium text-[var(--foreground)] mb-8"
                    >
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      id="name"
                      required
                      placeholder="John Doe"
                      className="w-full rounded-[12px] bg-[var(--surface-card)] border border-[var(--border-subtle)] px-16 py-[12px] text-sm text-[var(--foreground)] placeholder:text-[var(--foreground-muted)]/60 focus:outline-none focus:border-[var(--primary)] transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-medium text-[var(--foreground)] mb-8"
                    >
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      id="email"
                      required
                      placeholder="you@example.com"
                      className="w-full rounded-[12px] bg-[var(--surface-card)] border border-[var(--border-subtle)] px-16 py-[12px] text-sm text-[var(--foreground)] placeholder:text-[var(--foreground-muted)]/60 focus:outline-none focus:border-[var(--primary)] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="service"
                    className="block text-xs font-medium text-[var(--foreground)] mb-8"
                  >
                    Service Category
                  </label>
                  <select
                    id="service"
                    name="service"
                    defaultValue=""
                    className="w-full rounded-[12px] bg-[var(--surface-card)] border border-[var(--border-subtle)] px-16 py-[12px] text-sm text-[var(--foreground)] focus:outline-none focus:border-[var(--primary)] transition-colors cursor-pointer"
                  >
                    <option value="" disabled>
                      Select a service…
                    </option>
                    <option value="Design">Architectural Design</option>
                    <option value="Interior">Interior Design</option>
                    <option value="Construction">Construction Management</option>
                    <option value="Land Docs">Land Documentation</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="msg"
                    className="block text-xs font-medium text-[var(--foreground)] mb-8"
                  >
                    Project Details
                  </label>
                  <textarea
                    rows={4}
                    name="message"
                    id="msg"
                    required
                    placeholder="Tell us about your project, location, and timeline..."
                    className="w-full rounded-[12px] bg-[var(--surface-card)] border border-[var(--border-subtle)] px-16 py-[12px] text-sm text-[var(--foreground)] placeholder:text-[var(--foreground-muted)]/60 focus:outline-none focus:border-[var(--primary)] transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-8 rounded-full bg-[var(--nav-cta-bg)] text-[var(--nav-cta-text)] px-32 py-[14px] text-sm font-medium hover:bg-[var(--primary)] transition-colors duration-300 cursor-pointer w-full sm:w-auto"
                >
                  <span>Submit Proposal</span>
                  <Send size={15} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
