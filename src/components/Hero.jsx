import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, MapPin } from 'lucide-react';
import Countdown from './Countdown';
import { eventData } from '../data/event';
import csseLogo from '../assets/csse-logo.png';
import jtechLogo from '../assets/jtech-logo.png';
import juwSeal from '../assets/juw-seal.png';

const previousHighlightSlides = [
  {
    src: '/jtech2026/_DSC8322.JPG',
    alt: 'Distinguished guest evaluating student project at JTECH 2026',
    caption: 'Distinguished Guest & Project Evaluation — JTECH 2026',
  },
  {
    src: '/jtech2026/IMG_0697.jpg',
    alt: 'JTECH 2026 Kickoff Celebration at Jinnah University for Women',
    caption: 'JTECH 2026 Kickoff Moment',
  },
  {
    src: '/jtech2026/_DSC8256.JPG',
    alt: 'Contour Software booth at JTECH 2026',
    caption: 'Industry Booths — JTECH 2026',
  },
  {
    src: '/jtech2026/_DSC8261.JPG',
    alt: 'KAISPE booth at JTECH 2026',
    caption: 'Industry Partners Exhibition — JTECH 2026',
  },
];

export default function Hero({ onOpenSponsorModal }) {
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % previousHighlightSlides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const currentSlide = previousHighlightSlides[slideIndex];

  return (
    <section
      id="home"
      className="relative pt-28 sm:pt-32 pb-16 sm:pb-20 bg-gradient-to-b from-[#fdf8fb] via-white to-[#f8fafc] border-b border-slate-200"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        {/* University & Department Logos Together (no subheadings) */}
        <div className="flex items-center justify-center gap-4 sm:gap-5 mb-6">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white border border-slate-200 p-1.5 shadow-sm flex items-center justify-center">
            <img
              src={juwSeal}
              alt="Jinnah University for Women Seal"
              className="w-full h-full object-contain"
            />
          </div>

          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white border border-slate-200 p-1.5 shadow-sm flex items-center justify-center">
            <img
              src={csseLogo}
              alt="Department of Computer Science and Software Engineering Logo"
              className="w-full h-full object-contain"
            />
          </div>
        </div>

        {/* Consistent Date Banner */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-plum/10 border border-brand-plum/25 text-brand-plum text-xs sm:text-sm font-semibold mb-5">
          <Calendar className="w-4 h-4" />
          <span>{eventData.displayDate}</span>
        </div>

        {/* JTECH Logo Paired with Main Heading (no subheading under logo) */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-white border border-brand-plum/25 p-1.5 shadow-sm flex items-center justify-center flex-shrink-0">
            <img
              src={jtechLogo}
              alt="JTECH Official Logo — Inspiring Women in Technology"
              className="w-full h-full object-contain"
            />
          </div>

          <div className="text-center sm:text-left">
            <h1 className="font-display font-extrabold text-4xl sm:text-6xl lg:text-7xl tracking-tight text-slate-900 leading-none">
              JTECH <span className="text-brand-plum">2027</span>
            </h1>
            <p className="font-display font-semibold tracking-wide text-sm sm:text-base text-brand-teal uppercase mt-2">
              {eventData.theme}
            </p>
          </div>
        </div>

        {/* Official Introductory Description (Department name only) */}
        <p className="mt-4 max-w-2xl text-base sm:text-lg text-slate-700 leading-relaxed">
          {eventData.introDescription}
        </p>

        {/* Live Countdown */}
        <Countdown targetDate={eventData.targetDate} />

        {/* Event Metadata Strip */}
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs sm:text-sm text-slate-700 mb-8 py-2.5 px-5 rounded-xl bg-white border border-slate-200 shadow-sm">
          <div className="flex items-center gap-2 font-medium">
            <Calendar className="w-4 h-4 text-brand-plum" />
            <span>{eventData.displayDate}</span>
          </div>
          <div className="hidden sm:block text-slate-300">|</div>
          <div className="flex items-center gap-2 font-medium">
            <MapPin className="w-4 h-4 text-brand-teal" />
            <span>{eventData.venue}</span>
          </div>
        </div>

        {/* Action Button: Become a Sponsor / Partner */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 w-full sm:w-auto">
          <button
            type="button"
            onClick={onOpenSponsorModal}
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-semibold text-sm sm:text-base text-white bg-brand-plum hover:bg-brand-plum-dark shadow-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Become a Sponsor / Partner</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <Link
            to="/projects"
            className="w-full sm:w-auto px-7 py-3.5 rounded-xl font-semibold text-sm sm:text-base text-brand-plum bg-white hover:bg-slate-50 border border-brand-plum/30 shadow-sm transition-colors flex items-center justify-center gap-2"
          >
            <span>Explore Projects</span>
          </Link>
        </div>

        {/* Previous JTECH 2026 Edition Highlight (Auto-rotating real event & guest photos) */}
        <div className="mt-12 w-full max-w-4xl card-surface rounded-2xl overflow-hidden text-left grid grid-cols-1 md:grid-cols-12">
          <div className="md:col-span-5 bg-slate-100 relative">
            <img
              key={currentSlide.src}
              src={currentSlide.src}
              alt={currentSlide.alt}
              className="w-full h-56 md:h-64 object-cover object-center transition-opacity duration-500"
            />
            {/* Slide Selector Dots */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-slate-900/55 px-2.5 py-1 rounded-full">
              {previousHighlightSlides.map((slide, idx) => (
                <button
                  key={slide.src}
                  type="button"
                  onClick={() => setSlideIndex(idx)}
                  aria-label={`Show highlight ${idx + 1}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    slideIndex === idx ? 'w-5 bg-white' : 'w-2 bg-white/50 hover:bg-white/80'
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="md:col-span-7 p-6 sm:p-7 flex flex-col justify-center">
            <span className="text-xs font-semibold uppercase tracking-wider text-brand-plum">
              Previous Edition Highlight
            </span>
            <h2 className="font-display font-bold text-xl sm:text-2xl text-slate-900 mt-1">
              JTECH 2026 — Distinguished Guests &amp; Showcase
            </h2>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              {currentSlide.caption}. View highlights from our previous edition including distinguished guests, the JTECH 2026 kickoff, and industry booths.
            </p>
            <div className="mt-4 flex flex-wrap gap-4">
              <Link
                to="/gallery"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-plum hover:text-brand-plum-dark"
              >
                <span>View Featured Moments</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/sponsors"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-teal hover:underline"
              >
                <span>See 2026 Sponsors</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
