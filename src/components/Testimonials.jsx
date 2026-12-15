import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { testimonialsData } from '../data/testimonials';
import Academia from './Academia';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef(0);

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
    <section id="testimonials" className="pt-28 sm:pt-32 pb-20 sm:pb-24 bg-[#f8fafc]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block px-3.5 py-1 rounded-full bg-brand-plum/10 border border-brand-plum/20 text-brand-plum text-xs font-semibold uppercase tracking-wider mb-3">
            Endorsements &amp; Academia
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-slate-900 tracking-tight">
            Industry &amp; Academic Perspectives
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            Endorsements from technology leaders and academic partners supporting JTECH at Jinnah University for Women.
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
          <div className="card-surface rounded-2xl p-6 sm:p-10 md:p-12">
            <div className="flex flex-col md:flex-row items-center gap-6 sm:gap-8">
              <div className="flex-shrink-0">
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full p-1 border-2 border-brand-plum/30 bg-white">
                  <img
                    src={current.avatar}
                    alt={current.name}
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>
              </div>

              <div className="flex-1 text-center md:text-left">
                <p className="text-base sm:text-lg text-slate-800 italic leading-relaxed">
                  “{current.quote}”
                </p>

                <div className="mt-5 pt-4 border-t border-slate-100">
                  <h4 className="font-display font-bold text-base sm:text-lg text-slate-900">
                    {current.name}
                  </h4>
                  <p className="text-xs sm:text-sm font-medium text-brand-plum mt-0.5">
                    {current.designation}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {current.organization}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={handlePrev}
            className="absolute left-0 -translate-x-3 sm:-translate-x-5 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white text-slate-700 border border-slate-200 hover:border-brand-plum hover:text-brand-plum transition-colors shadow-sm"
            aria-label="Previous Testimonial"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            className="absolute right-0 translate-x-3 sm:translate-x-5 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white text-slate-700 border border-slate-200 hover:border-brand-plum hover:text-brand-plum transition-colors shadow-sm"
            aria-label="Next Testimonial"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          <div className="flex items-center justify-center gap-2 mt-6">
            {testimonialsData.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setCurrentIndex(i)}
                className={`h-2 rounded-full transition-all duration-200 ${
                  currentIndex === i
                    ? 'w-8 bg-brand-plum'
                    : 'w-2 bg-slate-300 hover:bg-slate-400'
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </div>

        <Academia />
      </div>
    </section>
  );
}
