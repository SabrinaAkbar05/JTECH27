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
    src: '/jtech2026/DSC04792.JPG',
    alt: 'Distinguished guests and department leadership at the JTECH 2026 main stage',
    caption: 'Distinguished Guests & Faculty Leadership — JTECH 2026',
  },
  {
    src: '/jtech2026/DSC04830.JPG',
    alt: 'Sir Wajeehuddin Ahmed, Chancellor of Jinnah University for Women, addressing attendees',
    caption: 'Sir Wajeehuddin Ahmed — Chancellor, Jinnah University for Women',
  },
  {
    src: '/jtech2026/IMG_0697_thumb.jpg',
    alt: 'JTECH 2026 Kickoff Celebration at Jinnah University for Women',
    caption: 'Inaugural Kickoff Celebration — JTECH 2026',
  },
  {
    src: '/jtech2026/IMG_3551.JPG',
    alt: 'KAISPE prize presentation at JTECH 2026',
    caption: 'Industry Partner Award Ceremony — JTECH 2026',
  },
];

export default function Hero({ onOpenSponsorModal }) {
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % previousHighlightSlides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const currentSlide = previousHighlightSlides[slideIndex];

  return (
    <section
      id="home"
      className="relative pt-28 sm:pt-36 pb-16 sm:pb-20"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        {/* University & Department Logos Together (no subheadings) */}
        <div className="flex items-center justify-center gap-4 sm:gap-5 mb-6">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white p-1.5 shadow-lg flex items-center justify-center">
            <img
              src={juwSeal}
              alt="Jinnah University for Women Seal"
              className="w-full h-full object-contain"
            />
          </div>

          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white p-1.5 shadow-lg flex items-center justify-center">
            <img
              src={csseLogo}
              alt="Department of Computer Science and Software Engineering Logo"
              className="w-full h-full object-contain"
            />
          </div>
        </div>

        {/* Eyebrow matching sample hierarchy */}
        <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-slate-200">
          {eventData.presentedBy}
        </p>
        <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.22em] text-fuchsia-300/90 mt-1 mb-5">
          Jinnah University for Women Presents
        </p>

        {/* JTECH Logo Paired with Main Heading (no subheading under logo) */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-white p-1.5 shadow-xl flex items-center justify-center flex-shrink-0">
            <img
              src={jtechLogo}
              alt="JTECH Official Logo — Inspiring Women in Technology"
              className="w-full h-full object-contain"
            />
          </div>

          <div className="text-center sm:text-left">
            <h1 className="font-display font-extrabold text-5xl sm:text-7xl lg:text-[5.25rem] tracking-tight text-white leading-none hero-title-glow">
              JTECH <span className="text-brand-amber">2027</span>
            </h1>
            <p className="font-display font-semibold tracking-[0.18em] text-xs sm:text-sm text-brand-teal uppercase mt-2">
              {eventData.theme}
            </p>
          </div>
        </div>

        {/* Official Introductory Description (Department name only) */}
        <p className="mt-5 max-w-2xl text-sm sm:text-base md:text-lg text-slate-300 leading-relaxed">
          {eventData.introDescription}
        </p>

        {/* Live Countdown matching sample glass container */}
        <Countdown targetDate={eventData.targetDate} />

        {/* Subtle divider line matching sample */}
        <div className="w-full max-w-xl h-px bg-gradient-to-r from-transparent via-fuchsia-400/45 to-transparent mb-7" />

        {/* Event Metadata Strip */}
        <div className="inline-flex flex-wrap items-center justify-center gap-3 sm:gap-5 text-xs sm:text-sm text-slate-200 mb-8 py-2.5 px-5 rounded-full bg-white/[0.06] border border-white/15 backdrop-blur-md">
          <div className="flex items-center gap-2 font-medium">
            <Calendar className="w-4 h-4 text-brand-amber" />
            <span>{eventData.displayDate}</span>
          </div>
          <span className="hidden sm:inline text-white/25">|</span>
          <div className="flex items-center gap-2 font-medium">
            <MapPin className="w-4 h-4 text-brand-teal" />
            <span>{eventData.venue}</span>
          </div>
        </div>

        {/* Primary & Secondary Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 w-full sm:w-auto">
          <button
            type="button"
            onClick={onOpenSponsorModal}
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-bold text-sm sm:text-base text-slate-950 bg-brand-amber hover:bg-brand-amber-hover shadow-lg transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Become a Sponsor / Partner</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <Link
            to="/projects"
            className="w-full sm:w-auto px-7 py-3.5 rounded-xl font-semibold text-sm sm:text-base text-white bg-white/[0.07] hover:bg-white/[0.13] border border-white/15 backdrop-blur-md transition-colors flex items-center justify-center gap-2"
          >
            <span>Explore Projects</span>
          </Link>
        </div>

        {/* Previous JTECH 2026 Edition Highlight */}
        <div className="mt-14 w-full max-w-4xl exhibition-card rounded-2xl overflow-hidden text-left grid grid-cols-1 md:grid-cols-12">
          <div className="md:col-span-5 bg-cosmos-900 relative">
            <img
              key={currentSlide.src}
              src={currentSlide.src}
              alt={currentSlide.alt}
              className="w-full h-60 md:h-64 object-cover object-top"
            />
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-black/60 backdrop-blur-sm px-2.5 py-1 rounded-full">
              {previousHighlightSlides.map((slide, idx) => (
                <button
                  key={slide.src}
                  type="button"
                  onClick={() => setSlideIndex(idx)}
                  aria-label={`Show highlight ${idx + 1}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    slideIndex === idx ? 'w-5 bg-brand-amber' : 'w-2 bg-white/50 hover:bg-white/80'
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="md:col-span-7 p-6 sm:p-7 flex flex-col justify-center">
            <span className="text-xs font-semibold uppercase tracking-wider text-brand-amber">
              Previous Edition Highlight
            </span>
            <h2 className="font-display font-bold text-xl sm:text-2xl text-white mt-1">
              JTECH 2026 — Distinguished Guests &amp; Showcase
            </h2>
            <p className="mt-2 text-sm text-slate-300 leading-relaxed">
              {currentSlide.caption}. Explore highlights from the previous JTECH 2026 edition across our gallery and sponsor archive.
            </p>
            <div className="mt-4 flex flex-wrap gap-5">
              <Link
                to="/gallery"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-amber hover:text-amber-300 transition-colors"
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
