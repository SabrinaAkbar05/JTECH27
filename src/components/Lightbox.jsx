import React, { useEffect, useRef } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Lightbox({ isOpen, images, currentIndex, onClose, onNext, onPrev }) {
  const touchStartX = useRef(0);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNext();
      if (e.key === 'ArrowLeft') onPrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose, onNext, onPrev]);

  if (!isOpen || !images || images.length === 0) return null;

  const currentItem = images[currentIndex];
  if (!currentItem) return null;

  const handleTouchStart = (e) => {
    touchStartX.current = e.changedTouches[0].screenX;
  };

  const handleTouchEnd = (e) => {
    const touchEndX = e.changedTouches[0].screenX;
    const diff = touchStartX.current - touchEndX;
    if (diff > 50) onNext();
    else if (diff < -50) onPrev();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col justify-between bg-slate-950/90 backdrop-blur-sm p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Image Lightbox"
      onClick={onClose}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Top Bar */}
      <div
        className="flex items-center justify-between text-white z-20"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="text-xs sm:text-sm font-medium text-white/80">
          {currentIndex + 1} / {images.length} · {currentItem.category}
        </div>
        <button
          type="button"
          onClick={onClose}
          className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          aria-label="Close lightbox"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Main Image */}
      <div
        className="relative flex-1 flex items-center justify-center my-4 min-h-0"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onPrev}
          className="hidden sm:flex p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors mr-4"
          aria-label="Previous image"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <img
          src={currentItem.full || currentItem.thumbnail}
          alt={currentItem.title}
          className="max-h-[75vh] max-w-full object-contain rounded-xl shadow-2xl"
        />

        <button
          type="button"
          onClick={onNext}
          className="hidden sm:flex p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors ml-4"
          aria-label="Next image"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      {/* Caption */}
      <div
        className="text-center max-w-2xl mx-auto text-white z-20"
        onClick={(e) => e.stopPropagation()}
      >
        <h4 className="font-display font-bold text-base sm:text-lg">{currentItem.title}</h4>
        <p className="text-xs sm:text-sm text-white/80 mt-1">{currentItem.description}</p>
      </div>
    </div>
  );
}
