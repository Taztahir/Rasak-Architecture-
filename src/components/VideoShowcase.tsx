import React, { useRef, useEffect } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import VideoAsset from '../assets/Video.mp4';

const VideoShowcase: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const isInView = useInView(videoRef, { margin: '-20%', once: false });
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!videoRef.current) return;
    if (shouldReduceMotion) {
      videoRef.current.pause();
      return;
    }
    if (isInView) {
      videoRef.current.play().catch(() => {});
    } else {
      videoRef.current.pause();
    }
  }, [isInView, shouldReduceMotion]);

  return (
    <section
      className="bg-[var(--background)] py-48 md:py-64"
      aria-label="Precision Execution Video Showcase"
    >
      <div className="max-w-[1440px] mx-auto px-16 md:px-24">
        <div className="relative w-full h-[420px] md:h-[560px] rounded-[24px] overflow-hidden bg-[var(--hero-bg)]">
          <video
            ref={videoRef}
            className="w-full h-full object-cover opacity-85"
            muted
            loop
            playsInline
            src={VideoAsset}
          />

          {/* Subtle gradient scrims for text legibility */}
          <div
            className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/15 pointer-events-none"
            aria-hidden="true"
          />

          {/* Bottom-Left Editorial Overlay */}
          <div className="absolute bottom-24 left-24 right-24 sm:bottom-40 sm:left-40 sm:right-40 z-10 max-w-xl">
            <div className="flex items-center gap-8 mb-12">
              <span className="w-2 h-2 rounded-full bg-[var(--primary)]" aria-hidden="true" />
              <span className="text-xs font-medium tracking-[0.2em] uppercase text-[var(--hero-text-muted)]">
                Precision Execution
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-[var(--hero-text)] mb-12">
              Every Detail Matters.
            </h2>

            <p className="text-sm sm:text-base text-[var(--hero-text-muted)] leading-relaxed">
              From the first architectural sketch to the final structural handover, we believe the
              smallest details create the biggest difference.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoShowcase;
