import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, MapPin } from 'lucide-react';
import Countdown from './Countdown';
import { eventData } from '../data/event';
import csseLogo from '../assets/csse-logo.png';
import jtechLogo from '../assets/jtech-logo.png';
import juwSeal from '../assets/juw-seal.png';

export default function Hero({ onOpenSponsorModal }) {
  return (
    <section
      id="home"
      className="relative pt-28 sm:pt-32 pb-16 sm:pb-20 bg-gradient-to-b from-[#fdf8fb] via-white to-[#f8fafc] border-b border-slate-200"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        {/* University, Event & Department Logos Together */}
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-7 mb-7">
          <div className="flex flex-col items-center">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-white border border-slate-200 p-2 shadow-sm flex items-center justify-center">
              <img
                src={juwSeal}
                alt="Jinnah University for Women Seal"
                className="w-full h-full object-contain"
              />
            </div>
            <span className="mt-2 text-[11px] font-medium text-slate-600">
              Jinnah University for Women
            </span>
          </div>

          <div className="flex flex-col items-center">
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-white border-2 border-brand-plum/25 p-2 shadow-md flex items-center justify-center">
              <img
                src={jtechLogo}
                alt="JTECH Official Logo — Inspiring Women in Technology"
                className="w-full h-full object-contain"
              />
            </div>
            <span className="mt-2 text-[11px] font-semibold text-brand-plum">
              JTECH Official Emblem
            </span>
          </div>

          <div className="flex flex-col items-center">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-white border border-slate-200 p-2 shadow-sm flex items-center justify-center">
              <img
                src={csseLogo}
                alt="Department of Computer Science and Software Engineering Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <span className="mt-2 text-[11px] font-medium text-slate-600">
              Dept. of CS &amp; SE
            </span>
          </div>
        </div>

        {/* Consistent Date Banner */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-plum/10 border border-brand-plum/25 text-brand-plum text-xs sm:text-sm font-semibold mb-4">
          <Calendar className="w-4 h-4" />
          <span>{eventData.displayDate}</span>
        </div>

        {/* Main Heading */}
        <h1 className="font-display font-extrabold text-4xl sm:text-6xl lg:text-7xl tracking-tight text-slate-900">
          JTECH<span className="text-brand-plum">’26</span>
        </h1>
        <p className="font-display font-semibold tracking-wide text-sm sm:text-base text-brand-teal uppercase mt-2">
          {eventData.theme}
        </p>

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

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 w-full sm:w-auto">
          <a
            href={eventData.registrationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-semibold text-sm sm:text-base text-white bg-brand-plum hover:bg-brand-plum-dark shadow-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Register Now</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          <button
            type="button"
            onClick={onOpenSponsorModal}
            className="w-full sm:w-auto px-7 py-3.5 rounded-xl font-semibold text-sm sm:text-base text-brand-plum bg-white hover:bg-slate-50 border border-brand-plum/30 shadow-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Become a Partner</span>
          </button>
        </div>

        {/* Expected Impact Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 w-full max-w-4xl mt-12">
          {eventData.stats.map((stat) => (
            <div
              key={stat.label}
              className="card-surface rounded-xl p-4 text-center"
            >
              <div className="font-display font-extrabold text-2xl sm:text-3xl text-brand-plum">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm font-medium text-slate-600 mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Previous JTECH 2026 Banner Highlight (using existing photograph) */}
        <div className="mt-12 w-full max-w-4xl card-surface rounded-2xl overflow-hidden text-left grid grid-cols-1 md:grid-cols-12">
          <div className="md:col-span-5 bg-slate-100">
            <img
              src="/jtech2026/_DSC8139.JPG"
              alt="Previous JTECH 2026 main stage banner at Jinnah University for Women"
              className="w-full h-52 md:h-full object-cover object-center"
            />
          </div>
          <div className="md:col-span-7 p-6 sm:p-7 flex flex-col justify-center">
            <span className="text-xs font-semibold uppercase tracking-wider text-brand-plum">
              Previous Edition Highlight
            </span>
            <h2 className="font-display font-bold text-xl sm:text-2xl text-slate-900 mt-1">
              JTECH 2026 Main Stage &amp; Campus Showcase
            </h2>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Featuring the previous JTECH 2026 main stage banner alongside faculty leaders, industry partners, and student project showcases.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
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
                <span>See Previous Sponsors</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
