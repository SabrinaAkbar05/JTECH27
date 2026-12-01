import React, { useState, useEffect, useRef } from 'react';
import { Quote, ChevronLeft, ChevronRight, MessageSquareQuote, Star } from 'lucide-react';
import { testimonialsData } from '../data/testimonials';
import Academia from './Academia';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef(0);

  // Auto-play interval (every 5 seconds, pauses on hover)
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonialsData.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isPaused]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonialsData.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonialsData.length) % testimonialsData.length);
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.changedTouches[0].screenX;
  };

  const handleTouchEnd = (e) => {
    const touchEndX = e.changedTouches[0].screenX;
    const diff = touchStartX.current - touchEndX;
    if (diff > 45) {
      handleNext();
    } else if (diff < -45) {
      handlePrev();
    }
  };

  const current = testimonialsData[currentIndex];

  return (
    <section id="testimonials" className="pt-28 sm:pt-32 pb-20 sm:pb-24 relative overflow-hidden bg-space-900/50">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-brand-purple/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-space-800/80 border border-brand-magenta/30 text-brand-magenta font-mono text-xs uppercase tracking-widest mb-3">
            <MessageSquareQuote className="w-3.5 h-3.5" />
            <span>Endorsements & Insights</span>
          </div>
          <h2 className="font-orbitron font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
            Industry & <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-amber via-brand-magenta to-brand-teal">Leader Voices</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-300 font-sans leading-relaxed">
            What Pakistan's top technology executives, ecosystem builders, and enterprise recruiters say about the impact of JTECH and JUW women engineers.
          </p>
        </div>

        {/* Carousel Container */}
        <div
          className="relative max-w-4xl mx-auto"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Main Testimonial Card */}
          <div className="glass-panel rounded-3xl p-6 sm:p-10 md:p-12 relative overflow-hidden border border-white/15 shadow-2xl">
            {/* Background watermarked quote icon */}
            <Quote className="absolute right-6 bottom-6 w-32 h-32 text-white/5 pointer-events-none" />

            <div className="flex flex-col md:flex-row items-center gap-6 sm:gap-10">
              {/* Avatar Photo */}
              <div className="relative flex-shrink-0">
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full p-1 bg-gradient-to-tr from-brand-amber via-brand-magenta to-brand-teal shadow-neon-purple">
                  <img
                    src={current.avatar}
                    alt={current.name}
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>
                {/* 5-Star accent badge */}
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-0.5 bg-space-950 px-2 py-0.5 rounded-full border border-white/10 shadow-sm">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-2.5 h-2.5 text-brand-amber fill-brand-amber" />
                  ))}
                </div>
              </div>

              {/* Quote & Speaker Info */}
              <div className="flex-1 text-center md:text-left">
                <p className="text-base sm:text-lg md:text-xl text-slate-100 font-sans italic leading-relaxed">
                  "{current.quote}"
                </p>

                <div className="mt-6 pt-4 border-t border-white/10">
                  <h4 className="font-orbitron font-bold text-base sm:text-lg text-white">
                    {current.name}
                  </h4>
                  <p className="text-xs sm:text-sm font-mono text-brand-teal mt-0.5">
                    {current.designation}
                  </p>
                  <p className="text-xs font-mono text-slate-400 mt-0.5">
                    {current.organization}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Carousel Arrows */}
          <button
            onClick={handlePrev}
            className="absolute left-0 -translate-x-3 sm:-translate-x-6 top-1/2 -translate-y-1/2 p-2.5 sm:p-3 rounded-full bg-space-900/90 text-white border border-white/15 hover:border-brand-amber/50 hover:bg-space-800 transition-all shadow-lg focus:outline-none"
            aria-label="Previous Testimonial"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={handleNext}
            className="absolute right-0 translate-x-3 sm:translate-x-6 top-1/2 -translate-y-1/2 p-2.5 sm:p-3 rounded-full bg-space-900/90 text-white border border-white/15 hover:border-brand-amber/50 hover:bg-space-800 transition-all shadow-lg focus:outline-none"
            aria-label="Next Testimonial"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Dot Indicators */}
          <div className="flex items-center justify-center gap-2 mt-6">
            {testimonialsData.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  currentIndex === i
                    ? 'w-8 bg-brand-amber shadow-neon-amber'
                    : 'w-2 bg-space-700 hover:bg-slate-500'
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Academia Strip Component */}
        <Academia />
      </div>
    </section>
  );
}

