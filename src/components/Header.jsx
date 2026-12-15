import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ExternalLink } from 'lucide-react';
import juwSeal from '../assets/juw-seal.png';
import jtechLogo from '../assets/jtech-logo.png';
import { eventData, mainNavLinks } from '../data/event';

export default function Header({ onOpenSponsorModal }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const { pathname } = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);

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

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : 'unset';
    return () => {
      document.body.style.overflow = 'unset';
    };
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
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm py-2.5'
            : 'bg-white/90 backdrop-blur-sm border-b border-slate-200/70 py-3'
        }`}
      >
        <div
          className="absolute top-0 left-0 h-[2.5px] bg-brand-plum transition-all duration-150 ease-out z-50"
          style={{ width: `${scrollProgress}%` }}
          aria-hidden="true"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            {/* Left Brand */}
            <Link
              to="/"
              className="flex items-center gap-2.5 group focus:outline-none focus:ring-2 focus:ring-brand-plum rounded-lg p-0.5"
              aria-label="JTECH’26 Home"
            >
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white border border-slate-200 flex items-center justify-center p-1 shadow-sm">
                <img
                  src={juwSeal}
                  alt="Jinnah University for Women Seal"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white border border-slate-200 flex items-center justify-center p-1 shadow-sm">
                <img
                  src={jtechLogo}
                  alt="JTECH Official Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="hidden min-[420px]:block text-left pl-0.5">
                <span className="block font-display text-sm sm:text-base font-bold tracking-tight text-brand-plum">
                  JTECH’26
                </span>
                <span className="block text-[11px] font-medium text-slate-500">
                  15th &amp; 16th Jan 2027
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1 bg-slate-100 px-2 py-1 rounded-full border border-slate-200">
              {mainNavLinks.map((link) => {
                if (link.href) {
                  return (
                    <a
                      key={link.name}
                      href={link.href}
                      onClick={scrollToContact}
                      className="px-3.5 py-1.5 text-sm font-medium rounded-full transition-colors text-slate-700 hover:text-brand-plum hover:bg-white"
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
                    className={`px-3.5 py-1.5 text-sm font-medium rounded-full transition-colors ${
                      isActive
                        ? 'text-white bg-brand-plum shadow-sm'
                        : 'text-slate-700 hover:text-brand-plum hover:bg-white'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={onOpenSponsorModal}
                className="hidden md:inline-flex items-center justify-center px-3.5 py-2 text-xs sm:text-sm font-semibold text-brand-plum bg-white hover:bg-slate-50 border border-brand-plum/30 rounded-lg transition-colors cursor-pointer"
              >
                Become a Partner
              </button>

              <a
                href={eventData.registrationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-4 sm:px-5 py-2 text-xs sm:text-sm font-semibold text-white bg-brand-plum hover:bg-brand-plum-dark rounded-lg shadow-sm transition-colors cursor-pointer"
              >
                Register Now
              </a>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-lg bg-slate-100 text-slate-700 hover:text-slate-900 hover:bg-slate-200 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-plum"
                aria-label="Toggle navigation menu"
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Backdrop */}
      <div
        className={`fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-sm transition-opacity duration-200 lg:hidden ${
          mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setMobileMenuOpen(false)}
        aria-hidden="true"
      />

      {/* Mobile Slide-in Drawer */}
      <aside
        className={`fixed top-0 right-0 bottom-0 z-50 w-full max-w-xs bg-white border-l border-slate-200 p-6 flex flex-col justify-between transform transition-transform duration-200 ease-in-out lg:hidden shadow-xl ${
          mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        aria-label="Mobile Navigation"
      >
        <div>
          <div className="flex items-center justify-between pb-5 border-b border-slate-200">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-white border border-slate-200 p-1">
                <img src={jtechLogo} alt="JTECH Logo" className="w-full h-full object-contain" />
              </div>
              <div>
                <span className="font-display font-bold text-brand-plum text-base">JTECH’26</span>
                <span className="block text-[11px] text-slate-500">15th &amp; 16th Jan 2027</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100"
              aria-label="Close menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="mt-5 flex flex-col gap-1">
            {mainNavLinks.map((link) => {
              if (link.href) {
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={scrollToContact}
                    className="px-4 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:text-brand-plum hover:bg-slate-50 transition-colors"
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
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-colors flex items-center justify-between ${
                    isActive
                      ? 'bg-brand-plum/10 text-brand-plum font-semibold border-l-4 border-brand-plum'
                      : 'text-slate-700 hover:text-brand-plum hover:bg-slate-50'
                  }`}
                >
                  <span>{link.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="pt-5 border-t border-slate-200 space-y-2.5">
          <a
            href={eventData.registrationUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileMenuOpen(false)}
            className="w-full py-2.5 flex items-center justify-center gap-2 bg-brand-plum text-white font-semibold text-sm rounded-lg"
          >
            <span>Register Now</span>
            <ExternalLink className="w-4 h-4" />
          </a>

          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenSponsorModal();
            }}
            className="w-full py-2.5 flex items-center justify-center bg-slate-100 hover:bg-slate-200 text-brand-plum font-semibold border border-slate-200 rounded-lg text-sm"
          >
            Become a Partner
          </button>
        </div>
      </aside>
    </>
  );
}
