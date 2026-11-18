import React, { useState, useEffect } from 'react';
import { ArrowRight, Sparkles, Calendar, MapPin, Award, Users, CheckCircle2 } from 'lucide-react';
import Countdown from './Countdown';
import { eventData } from '../data/event';
import csseLogo from '../assets/csse-logo.png';
import jtechLogo from '../assets/jtech-logo.png';

export default function Hero({ onOpenSponsorModal }) {
  // Typing effect for tagline with blinking cursor
  const fullText = eventData.tagline;
  const [displayedText, setDisplayedText] = useState('');
  const [isTypingDone, setIsTypingDone] = useState(false);

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index <= fullText.length) {
        setDisplayedText(fullText.slice(0, index));
        index++;
      } else {
        setIsTypingDone(true);
        clearInterval(interval);
      }
    }, 35);

    return () => clearInterval(interval);
  }, [fullText]);

  return (
    <section
      id="home"
      className="relative min-h-screen pt-28 pb-20 flex flex-col justify-center items-center overflow-hidden circuit-pattern"
    >
      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] sm:w-[600px] h-[340px] sm:h-[600px] bg-gradient-to-tr from-purple-900/30 via-brand-magenta/20 to-brand-teal/20 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute top-10 right-10 w-72 h-72 bg-brand-amber/10 rounded-full blur-[90px] pointer-events-none" />

      {/* Visual scanning line effect */}
      <div className="scanline" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        {/* Presenting Institution & Dept Pill */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-space-800/90 border border-purple-500/30 backdrop-blur-md shadow-lg shadow-purple-950/40 mb-6">
          <span className="flex h-2 w-2 rounded-full bg-brand-amber animate-ping" />
          <span className="text-[11px] sm:text-xs font-mono font-semibold tracking-wide text-slate-300">
            {eventData.presentedBy}, JUW Presents
          </span>
        </div>

        {/* Hero Title & CS&SE Logo Side-by-Side on Desktop */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 sm:gap-8 my-2">
          {/* Main Title */}
          <div className="text-center md:text-left">
            <h1 className="font-orbitron font-black text-5xl sm:text-7xl lg:text-8xl tracking-tight text-white uppercase drop-shadow-2xl">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-100 to-purple-200">
                JTECH
              </span>
              <span className="text-brand-amber text-glow-amber ml-1">'27</span>
            </h1>
            <p className="font-orbitron tracking-widest text-xs sm:text-sm text-brand-teal font-semibold mt-1">
              INSPIRING WOMEN IN TECHNOLOGY
            </p>
          </div>

          {/* Tastefully Showcased 3D CS&SE Emblem */}
          <div className="relative group">
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-brand-purple via-brand-magenta to-brand-teal opacity-50 blur-lg group-hover:opacity-80 transition duration-500" />
            <div className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-2xl bg-space-800/90 border border-white/15 p-2.5 backdrop-blur-md shadow-2xl flex items-center justify-center animate-float">
              <img
                src={csseLogo}
                alt="Department of Computer Science & Software Engineering JUW Logo"
                className="w-full h-full object-contain filter drop-shadow-lg"
              />
            </div>
          </div>
        </div>

        {/* Typing Tagline */}
        <div className="h-14 sm:h-12 flex items-center justify-center max-w-2xl mt-4 px-2">
          <p className="text-sm sm:text-base md:text-lg text-slate-300 font-sans leading-relaxed">
            {displayedText}
            <span
              className={`inline-block w-2 h-4 sm:h-5 ml-1 bg-brand-amber align-middle ${
                isTypingDone ? 'animate-pulse' : 'animate-ping'
              }`}
            />
          </p>
        </div>

        {/* Live Countdown Component */}
        <Countdown targetDate={eventData.targetDate} />

        {/* Date and Venue Metadata Strip */}
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-xs sm:text-sm font-mono text-slate-300 mb-8 py-2 px-4 rounded-xl bg-space-800/40 border border-white/5">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-brand-amber" />
            <span>{eventData.displayDate}</span>
          </div>
          <div className="hidden sm:block text-slate-600">|</div>
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-brand-teal" />
            <span>Karachi, Pakistan</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
          {/* Primary CTA Amber button */}
          <a
            href={eventData.registrationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-bold text-sm sm:text-base text-space-950 bg-brand-amber hover:bg-brand-amber-hover shadow-neon-amber active:scale-95 transition-all duration-200 flex items-center justify-center gap-2 group cursor-pointer"
          >
            <span>Register Now</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>

          {/* Secondary CTA Become a Sponsor */}
          <button
            onClick={onOpenSponsorModal}
            className="w-full sm:w-auto px-7 py-3.5 rounded-xl font-semibold text-sm sm:text-base text-white bg-space-800/80 hover:bg-space-700/80 border border-white/15 hover:border-brand-magenta/60 backdrop-blur-md shadow-glass active:scale-95 transition-all duration-200 flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-brand-magenta" />
            <span>Become a Sponsor</span>
          </button>
        </div>

        {/* Key Event Stats Badges */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 w-full max-w-4xl mt-14 sm:mt-16">
          {eventData.stats.map((stat, i) => (
            <div
              key={stat.label}
              className="p-3 sm:p-4 rounded-xl bg-space-800/60 border border-white/5 backdrop-blur-sm text-center hover:border-purple-500/30 transition-colors"
            >
              <div className="font-orbitron font-extrabold text-xl sm:text-2xl text-transparent bg-clip-text bg-gradient-to-r from-brand-amber via-brand-magenta to-brand-teal">
                {stat.value}
              </div>
              <div className="text-[11px] sm:text-xs font-mono text-slate-400 mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

