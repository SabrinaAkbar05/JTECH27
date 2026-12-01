import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Sparkles, ExternalLink } from 'lucide-react';
import juwSeal from '../assets/juw-seal.png';
import jtechLogo from '../assets/jtech-logo.png';
import { eventData } from '../data/event';

const navLinks = [
  { name: 'Home', to: '/' },
  { name: 'Our Team', to: '/team' },
  { name: 'Sponsors', to: '/sponsors' },
  { name: 'Gallery', to: '/gallery' },
  { name: 'Projects', to: '/projects' },
  { name: 'Testimonials', to: '/testimonials' },
  { name: 'Contact', href: '#contact' },
];

export default function Header({ onOpenSponsorModal }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const { pathname } = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      } else {
        setScrollProgress(0);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [pathname]);

  // Prevent background scroll when mobile drawer is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [mobileMenuOpen]);

  const scrollToContact = (e) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#0b0b1a]/85 backdrop-blur-md border-b border-white/10 shadow-2xl py-2.5'
            : 'bg-transparent py-4'
        }`}
      >
        {/* Top Scroll Progress Line */}
        <div
          className="absolute top-0 left-0 h-[2.5px] bg-gradient-to-r from-brand-amber via-brand-magenta to-brand-teal transition-all duration-150 ease-out z-50"
          style={{ width: `${scrollProgress}%` }}
          aria-hidden="true"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Left: JUW seal and JTECH logo */}
            <Link
              to="/"
              className="flex items-center gap-2.5 group focus:outline-none focus:ring-2 focus:ring-brand-amber rounded-full p-0.5"
              aria-label="JTECH'27 Home"
            >
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white flex items-center justify-center p-1 shadow-md shadow-purple-950/40 group-hover:scale-105 transition-transform duration-200">
                <img
                  src={juwSeal}
                  alt="Jinnah University for Women Seal"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white flex items-center justify-center p-1 shadow-md shadow-purple-950/40 group-hover:scale-105 transition-transform duration-200">
                <img
                  src={jtechLogo}
                  alt="JTECH Logo - Inspiring Women in Technology"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="hidden min-[420px]:block text-left pl-1">
                <span className="block text-sm font-orbitron font-bold tracking-wider text-white group-hover:text-brand-amber transition-colors">
                  JTECH<span className="text-brand-amber">'27</span>
                </span>
                <span className="block text-[10px] font-mono tracking-tight text-slate-400 uppercase">
                  JUW Karachi
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-2 bg-space-800/60 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/10 shadow-inner">
              {navLinks.map((link) => {
                if (link.href) {
                  return (
                    <a
                      key={link.name}
                      href={link.href}
                      onClick={scrollToContact}
                      className="relative px-3 py-1.5 text-xs xl:text-sm font-medium rounded-full transition-all duration-200 text-slate-300 hover:text-white hover:bg-white/5"
                    >
                      {link.name}
                    </a>
                  );
                }

                const isActive = pathname === link.to;
                return (
                  <Link
                    key={link.name}
                    to={link.to}
                    className={`relative px-3 py-1.5 text-xs xl:text-sm font-medium rounded-full transition-all duration-200 ${
                      isActive
                        ? 'text-white bg-gradient-to-r from-purple-600/80 to-brand-magenta/80 shadow-neon-purple'
                        : 'text-slate-300 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-3">
              {/* Secondary CTA desktop */}
              <button
                onClick={onOpenSponsorModal}
                className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-mono font-medium text-slate-300 hover:text-white bg-space-800/80 hover:bg-space-700/80 border border-white/15 hover:border-purple-500/50 rounded-lg transition-all duration-200"
              >
                <Sparkles className="w-3.5 h-3.5 text-brand-teal" />
                <span>Partner</span>
              </button>

              {/* Primary CTA Amber button */}
              <a
                href={eventData.registrationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-4 sm:px-5 py-2 text-xs sm:text-sm font-bold text-space-950 bg-brand-amber hover:bg-brand-amber-hover active:scale-95 rounded-lg shadow-neon-amber transition-all duration-200 cursor-pointer"
              >
                <span>Register Now</span>
              </a>

              {/* Mobile Hamburger Button */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-lg bg-space-800 text-slate-200 hover:text-white hover:bg-space-700 border border-white/10 focus:outline-none focus:ring-2 focus:ring-brand-amber"
                aria-label="Toggle navigation menu"
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-black/70 backdrop-blur-md transition-opacity duration-300 lg:hidden ${
          mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setMobileMenuOpen(false)}
        aria-hidden="true"
      />

      {/* Mobile Slide-in Drawer */}
      <aside
        className={`fixed top-0 right-0 bottom-0 z-50 w-full max-w-xs bg-space-900 border-l border-white/10 p-6 flex flex-col justify-between transform transition-transform duration-300 ease-in-out lg:hidden shadow-2xl ${
          mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        aria-label="Mobile Navigation"
      >
        <div>
          {/* Header in Drawer */}
          <div className="flex items-center justify-between pb-6 border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white p-1">
                <img src={jtechLogo} alt="JTECH Logo" className="w-full h-full object-contain" />
              </div>
              <div>
                <span className="font-orbitron font-bold text-white text-base">JTECH'27</span>
                <span className="block text-[11px] font-mono text-brand-teal">JUW Karachi</span>
              </div>
            </div>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10"
              aria-label="Close menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Links */}
          <nav className="mt-6 flex flex-col gap-1.5">
            {navLinks.map((link) => {
              if (link.href) {
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={scrollToContact}
                    className="px-4 py-3 rounded-lg text-sm font-medium transition-colors flex items-center justify-between text-slate-300 hover:text-white hover:bg-white/5"
                  >
                    <span>{link.name}</span>
                  </a>
                );
              }

              const isActive = pathname === link.to;
              return (
                <Link
                  key={link.name}
                  to={link.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors flex items-center justify-between ${
                    isActive
                      ? 'bg-gradient-to-r from-purple-900/60 to-purple-800/40 text-brand-amber font-semibold border-l-4 border-brand-amber'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <span>{link.name}</span>
                  {isActive && <span className="w-1.5 h-1.5 rounded-full bg-brand-amber" />}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Drawer Footer Actions */}
        <div className="pt-6 border-t border-white/10 space-y-3">
          <a
            href={eventData.registrationUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileMenuOpen(false)}
            className="w-full py-3 flex items-center justify-center gap-2 bg-brand-amber text-space-950 font-bold text-sm rounded-lg shadow-neon-amber text-center"
          >
            <span>Register for JTECH'27</span>
            <ExternalLink className="w-4 h-4" />
          </a>

          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenSponsorModal();
            }}
            className="w-full py-2.5 flex items-center justify-center gap-2 bg-space-800 hover:bg-space-700 text-slate-200 border border-white/15 rounded-lg text-sm font-mono"
          >
            <Sparkles className="w-4 h-4 text-brand-teal" />
            <span>Join as Sponsor</span>
          </button>

          <p className="text-[11px] text-center text-slate-400 font-mono">
            Dept. of CS & SE, Jinnah University for Women
          </p>
        </div>
      </aside>
    </>
  );
}

