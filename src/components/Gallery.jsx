import React, { useState } from 'react';
import { Camera, ZoomIn } from 'lucide-react';
import { galleryImages, galleryCategories } from '../data/gallery';
import Lightbox from './Lightbox';

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const filteredImages =
    selectedCategory === 'All'
      ? galleryImages
      : galleryImages.filter((img) => img.category === selectedCategory);

  const openLightbox = (index) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const handleNext = () => {
    setLightboxIndex((prev) => (prev + 1) % filteredImages.length);
  };

  const handlePrev = () => {
    setLightboxIndex((prev) => (prev - 1 + filteredImages.length) % filteredImages.length);
  };

  return (
    <section id="gallery" className="pt-28 sm:pt-32 pb-20 sm:pb-24 relative overflow-hidden bg-space-900/60">
      {/* Background ambient light */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-brand-magenta/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-space-800/80 border border-brand-teal/30 text-brand-teal font-mono text-xs uppercase tracking-widest mb-3">
            <Camera className="w-3.5 h-3.5" />
            <span>Event Highlights & Archives</span>
          </div>
          <h2 className="font-orbitron font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
            Moments of <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-teal via-brand-magenta to-brand-amber">Brilliance</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-300 font-sans leading-relaxed">
            Relive the inspiring memories of JTECH'26—from the outdoor kickoff ceremony and student project expos to interactive gaming zones, VR experiences, and industry sponsor booths.
          </p>

          {/* Filter Chips */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mt-8">
            {galleryCategories.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-mono font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-brand-teal to-cyan-500 text-space-950 font-bold shadow-neon-teal'
                      : 'bg-space-800/80 text-slate-300 hover:text-white hover:bg-space-700/80 border border-white/10'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Gallery Masonry Layout */}
        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 sm:gap-6">
          {filteredImages.map((image, idx) => (
            <div
              key={image.id}
              onClick={() => openLightbox(idx)}
              className="break-inside-avoid mb-4 sm:mb-6 group relative rounded-2xl overflow-hidden bg-space-800 border border-white/10 cursor-pointer shadow-lg hover:border-brand-magenta/40 hover:shadow-neon-purple transition-all duration-300"
            >
              {/* Image with zoom on hover */}
              <div className={`relative ${image.aspect || 'aspect-[4/3]'} w-full overflow-hidden`}>
                <img
                  src={image.thumbnail}
                  alt={image.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-space-950 via-space-950/20 to-transparent opacity-75 group-hover:opacity-90 transition-opacity" />

                {/* Category badge */}
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-space-900/80 backdrop-blur-md border border-white/15 text-[11px] font-mono text-brand-teal">
                  {image.category}
                </div>

                {/* Zoom icon hint */}
                <div className="absolute top-3 right-3 p-2 rounded-full bg-space-900/80 backdrop-blur-md text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  <ZoomIn className="w-4 h-4 text-brand-amber" />
                </div>

                {/* Bottom caption */}
                <div className="absolute bottom-3 left-3 right-3">
                  <h4 className="font-orbitron font-bold text-sm sm:text-base text-white group-hover:text-brand-amber transition-colors line-clamp-1">
                    {image.title}
                  </h4>
                  <p className="text-xs text-slate-300 mt-0.5 line-clamp-2">
                    {image.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Full-Screen Lightbox */}
      <Lightbox
        isOpen={lightboxOpen}
        images={filteredImages}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxOpen(false)}
        onNext={handleNext}
        onPrev={handlePrev}
      />
    </section>
  );
}

