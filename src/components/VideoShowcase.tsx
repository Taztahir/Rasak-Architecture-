import React, { useRef, useEffect } from 'react';
import { useInView } from 'framer-motion';
import VideoAsset from '../assets/Video.mp4';

const VideoShowcase: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const isInView = useInView(videoRef, { margin: "-20%", once: false });

  useEffect(() => {
    if (videoRef.current) {
      if (isInView) {
        videoRef.current.play().catch(e => console.log("Video autoplay blocked:", e));
      } else {
        videoRef.current.pause();
      }
    }
  }, [isInView]);

  return (
    <section className="relative w-full h-[55vh] md:h-[75vh] overflow-hidden bg-architecture-charcoal" aria-label="Cinematic Video Showcase">
      <video
        ref={videoRef}
        className="w-full h-full object-cover opacity-75"
        muted
        loop
        playsInline
        src={VideoAsset}
      />

      {/* Cinematic Gradient Overlays for seamless section blend */}
      <div className="absolute inset-0 bg-gradient-to-b from-architecture-charcoal/70 via-architecture-charcoal/30 to-architecture-charcoal/70 pointer-events-none" />

      {/* Architectural Typography Overlay */}
      <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center pointer-events-none z-10">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-8 h-[1px] bg-architecture-gold" />
          <span className="text-architecture-gold font-display font-medium tracking-[0.4em] uppercase text-xs">
            Excellence In Execution
          </span>
          <div className="w-8 h-[1px] bg-architecture-gold" />
        </div>

        <h2 className="text-white text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-black uppercase tracking-tighter drop-shadow-2xl">
          JR Design and Build
        </h2>

        <p className="text-white/70 text-xs sm:text-sm uppercase tracking-[0.3em] font-sans font-medium mt-3 max-w-md">
          Precision Architecture • Master Construction
        </p>
      </div>
    </section>
  );
};

export default VideoShowcase;
