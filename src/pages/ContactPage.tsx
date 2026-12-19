import React from 'react';
import CtaBanner from '../components/CtaBanner';
import ContactHeroBg from '../assets/Image5.jpeg';
import ContactCtaBg from '../assets/Image1.jpeg';

const infoTopRow = [
  {
    label: 'General Inquiries',
    value: 'Hardeybayurjnr31@gmail.com',
    href: 'mailto:Hardeybayurjnr31@gmail.com',
  },
  {
    label: 'Project Inquiries',
    value: 'Hardeybayurjnr31@gmail.com',
    href: 'mailto:Hardeybayurjnr31@gmail.com',
  },
  {
    label: 'Phone',
    value: '09066791399',
    href: 'tel:09066791399',
  },
];

const infoBottomRow = [
  {
    label: 'Studio Location',
    value: 'Ojo Local Government Secretariat, Olojo Drive, Lagos, Nigeria',
    href: 'https://www.google.com/maps/search/Ojo+Local+Government+Secretariat+Olojo+Drive+Lagos+Nigeria',
  },
  {
    label: 'Working Hours',
    value: 'Monday – Friday | 9:00 AM – 6:00 PM',
  },
];

const inquirySteps = [
  {
    number: '01',
    title: 'We review your brief',
    detail: 'Within two business days',
  },
  {
    number: '02',
    title: 'Discovery call',
    detail: 'A 30-minute conversation',
  },
  {
    number: '03',
    title: 'Tailored proposal',
    detail: 'Scope, timeline, and fees',
  },
];

const ContactPage: React.FC = () => {
  return (
    <>
      {/* Hero Banner */}
      <section
        className="bg-[var(--background)] pt-[80px] px-16 md:px-24 pb-16"
        aria-label="Contact Hero"
      >
        <div className="max-w-[1440px] mx-auto">
          <div className="relative w-full min-h-[360px] md:min-h-[440px] rounded-[24px] overflow-hidden bg-[var(--hero-bg)] flex items-end p-24 sm:p-40 lg:p-56">
            <img
              src={ContactHeroBg}
              alt="Contemporary interior space designed by JR Design and Build"
              className="absolute inset-0 w-full h-full object-cover opacity-70"
            />
            <div
              className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/20 pointer-events-none"
              aria-hidden="true"
            />

            <div className="relative z-10 max-w-xl">
              <div className="flex items-center gap-8 mb-16">
                <span className="w-2 h-2 rounded-full bg-[var(--primary)]" aria-hidden="true" />
                <span className="text-xs font-medium tracking-[0.2em] uppercase text-[var(--hero-text-muted)]">
                  Get In Touch
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-medium tracking-tight leading-[1.08] text-[var(--hero-text)] mb-16">
                Let&apos;s Start a
                <br />
                Conversation.
              </h1>

              <p className="text-sm sm:text-base text-[var(--hero-text-muted)] leading-relaxed">
                Whether you&apos;re planning a new home, transforming an interior space, or
                securing land documentation, we&apos;d love to hear from you.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Information Grid */}
      <section className="bg-[var(--background)] py-56 md:py-72" aria-label="Contact Information">
        <div className="max-w-7xl mx-auto px-16 md:px-24">
          <div className="max-w-xl mb-40">
            <div className="flex items-center gap-8 mb-16">
              <span className="w-2 h-2 rounded-full bg-[var(--primary)]" aria-hidden="true" />
              <span className="text-xs font-medium tracking-[0.2em] uppercase text-[var(--foreground-muted)]">
                Contact Information
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight leading-[1.1] text-[var(--foreground)] mb-16">
              We&apos;d Love to Hear From You.
            </h2>

            <p className="text-sm md:text-base text-[var(--foreground-muted)] leading-relaxed">
              Reach out by email, give us a call, or visit our studio in Lagos. A member of our
              team will respond within two business days.
            </p>
          </div>

          <div className="space-y-16">
            {/* Top 3 Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
              {infoTopRow.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="bg-[var(--surface-warm)] rounded-[16px] p-24 md:p-32 border border-[var(--border-subtle)] hover:border-[var(--primary)]/50 transition-colors flex flex-col justify-between min-h-[120px]"
                >
                  <div className="flex items-center gap-8">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--primary)]" aria-hidden="true" />
                    <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--foreground-muted)]">
                      {item.label}
                    </span>
                  </div>
                  <span className="text-sm md:text-base font-medium text-[var(--foreground)] mt-16 break-all">
                    {item.value}
                  </span>
                </a>
              ))}
            </div>

            {/* Bottom 2 Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
              {infoBottomRow.map((item) =>
                item.href ? (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[var(--surface-warm)] rounded-[16px] p-24 md:p-32 border border-[var(--border-subtle)] hover:border-[var(--primary)]/50 transition-colors flex flex-col justify-between min-h-[120px]"
                  >
                    <div className="flex items-center gap-8">
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--primary)]" aria-hidden="true" />
                      <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--foreground-muted)]">
                        {item.label}
                      </span>
                    </div>
                    <span className="text-sm md:text-base font-medium text-[var(--foreground)] mt-16">
                      {item.value}
                    </span>
                  </a>
                ) : (
                  <div
                    key={item.label}
                    className="bg-[var(--surface-warm)] rounded-[16px] p-24 md:p-32 border border-[var(--border-subtle)] flex flex-col justify-between min-h-[120px]"
                  >
                    <div className="flex items-center gap-8">
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--primary)]" aria-hidden="true" />
                      <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--foreground-muted)]">
                        {item.label}
                      </span>
                    </div>
                    <span className="text-sm md:text-base font-medium text-[var(--foreground)] mt-16">
                      {item.value}
                    </span>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Project Inquiry Split (Warm Surface) */}
      <section
        id="inquiry-form"
        className="bg-[var(--surface-warm)] py-56 md:py-72"
        aria-label="Project Inquiry Form"
      >
        <div className="max-w-7xl mx-auto px-16 md:px-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-32 lg:gap-48 items-start">
            {/* Left Intro + 3 Steps */}
            <div className="lg:col-span-5">
              <div className="flex items-center gap-8 mb-16">
                <span className="w-2 h-2 rounded-full bg-[var(--primary)]" aria-hidden="true" />
                <span className="text-xs font-medium tracking-[0.2em] uppercase text-[var(--foreground-muted)]">
                  Project Inquiry
                </span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight leading-[1.1] text-[var(--foreground)] mb-16">
                Tell Us About
                <br />
                Your Project.
              </h2>

              <p className="text-sm md:text-base text-[var(--foreground-muted)] leading-relaxed mb-32 max-w-md">
                Share a few details about your vision, and our team will get back to you to
                discuss the possibilities.
              </p>

              <div className="border-t border-[var(--border-subtle)] max-w-md">
                {inquirySteps.map((step) => (
                  <div
                    key={step.number}
                    className="flex items-center justify-between py-16 border-b border-[var(--border-subtle)] text-sm gap-16"
                  >
                    <div className="flex items-center gap-16">
                      <span className="text-xs font-mono text-[var(--foreground-muted)]">
                        {step.number}
                      </span>
                      <span className="font-medium text-[var(--foreground)]">{step.title}</span>
                    </div>
                    <span className="text-xs text-[var(--foreground-muted)] text-right">
                      {step.detail}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right White Form Card */}
            <div className="lg:col-span-7">
              <div className="bg-[var(--surface-card)] rounded-[24px] p-24 sm:p-40 border border-[var(--border-subtle)] shadow-sm">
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
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-[var(--foreground)] mb-8"
                      >
                        Full Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        id="contact-name"
                        required
                        placeholder="Jane Cooper"
                        className="w-full rounded-[12px] bg-[var(--surface-warm)] border border-[var(--border-subtle)] px-16 py-[12px] text-sm text-[var(--foreground)] placeholder:text-[var(--foreground-muted)]/60 focus:outline-none focus:border-[var(--primary)] transition-colors"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-[var(--foreground)] mb-8"
                      >
                        Email Address
                      </label>
                      <input
                        type="email"
                        name="email"
                        id="contact-email"
                        required
                        placeholder="jane@example.com"
                        className="w-full rounded-[12px] bg-[var(--surface-warm)] border border-[var(--border-subtle)] px-16 py-[12px] text-sm text-[var(--foreground)] placeholder:text-[var(--foreground-muted)]/60 focus:outline-none focus:border-[var(--primary)] transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-16">
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-medium text-[var(--foreground)] mb-8"
                      >
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        id="contact-phone"
                        placeholder="+234 906 679 1399"
                        className="w-full rounded-[12px] bg-[var(--surface-warm)] border border-[var(--border-subtle)] px-16 py-[12px] text-sm text-[var(--foreground)] placeholder:text-[var(--foreground-muted)]/60 focus:outline-none focus:border-[var(--primary)] transition-colors"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-location"
                        className="block text-xs font-medium text-[var(--foreground)] mb-8"
                      >
                        Project Location
                      </label>
                      <input
                        type="text"
                        name="location"
                        id="contact-location"
                        placeholder="Lagos, Nigeria"
                        className="w-full rounded-[12px] bg-[var(--surface-warm)] border border-[var(--border-subtle)] px-16 py-[12px] text-sm text-[var(--foreground)] placeholder:text-[var(--foreground-muted)]/60 focus:outline-none focus:border-[var(--primary)] transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-16">
                    <div>
                      <label
                        htmlFor="contact-service"
                        className="block text-xs font-medium text-[var(--foreground)] mb-8"
                      >
                        Project Type
                      </label>
                      <select
                        id="contact-service"
                        name="service"
                        defaultValue="Architectural Design"
                        className="w-full rounded-[12px] bg-[var(--surface-warm)] border border-[var(--border-subtle)] px-16 py-[12px] text-sm text-[var(--foreground)] focus:outline-none focus:border-[var(--primary)] transition-colors cursor-pointer"
                      >
                        <option value="Architectural Design">Architectural Design</option>
                        <option value="Interior Design">Interior Design</option>
                        <option value="Construction Management">Construction Management</option>
                        <option value="Land Documentation">Land Documentation</option>
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="contact-budget"
                        className="block text-xs font-medium text-[var(--foreground)] mb-8"
                      >
                        Estimated Scope
                      </label>
                      <select
                        id="contact-budget"
                        name="scope"
                        defaultValue="Full Design & Build"
                        className="w-full rounded-[12px] bg-[var(--surface-warm)] border border-[var(--border-subtle)] px-16 py-[12px] text-sm text-[var(--foreground)] focus:outline-none focus:border-[var(--primary)] transition-colors cursor-pointer"
                      >
                        <option value="Full Design & Build">Full Design &amp; Build</option>
                        <option value="Design & 3D Visualization">
                          Design &amp; 3D Visualization
                        </option>
                        <option value="Interior Transformation">Interior Transformation</option>
                        <option value="Land Survey & C of O">Land Survey &amp; C of O</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-[var(--foreground)] mb-8"
                    >
                      Tell Us About Your Project
                    </label>
                    <textarea
                      rows={4}
                      name="message"
                      id="contact-message"
                      required
                      placeholder="Describe your space, goals, timeline, and anything else we should know."
                      className="w-full rounded-[12px] bg-[var(--surface-warm)] border border-[var(--border-subtle)] px-16 py-[12px] text-sm text-[var(--foreground)] placeholder:text-[var(--foreground-muted)]/60 focus:outline-none focus:border-[var(--primary)] transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-8 rounded-full bg-[var(--nav-cta-bg)] text-[var(--nav-cta-text)] px-32 py-[14px] text-sm font-medium hover:bg-[var(--primary)] transition-colors duration-300 cursor-pointer"
                  >
                    <span>Send Inquiry</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--primary)]" aria-hidden="true" />
                  </button>

                  <p className="text-[11px] text-center text-[var(--foreground-muted)]">
                    By submitting this form, you agree to be contacted about your project. We never
                    share your details.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Large CTA Banner */}
      <CtaBanner
        title={
          <>
            Great Spaces Start With
            <br />
            Great Conversations.
          </>
        }
        subtitle="We look forward to learning more about your vision and creating something exceptional together."
        backgroundImage={ContactCtaBg}
        actions={[
          {
            label: 'Email Our Studio',
            to: 'mailto:Hardeybayurjnr31@gmail.com',
            variant: 'primary',
            external: true,
          },
        ]}
      />
    </>
  );
};

export default ContactPage;
