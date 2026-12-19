import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import juwSeal from '../assets/juw-seal.png';
import jtechLogo from '../assets/jtech-logo.png';
import { mainNavLinks } from '../data/event';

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
            ? 'bg-[#0b0314]/85 backdrop-blur-md border-b border-white/10 shadow-lg py-2.5'
            : 'bg-transparent py-4'
        }`}
      >
        <div
          className="absolute top-0 left-0 h-[2px] bg-gradient-to-r from-brand-amber via-fuchsia-400 to-brand-teal transition-all duration-150 ease-out z-50"
          style={{ width: `${scrollProgress}%` }}
          aria-hidden="true"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            {/* Left Brand (No date in header) */}
            <Link
              to="/"
              className="flex items-center gap-2.5 group focus:outline-none focus:ring-2 focus:ring-brand-amber rounded-full p-0.5"
              aria-label="JTECH 2027 Home"
            >
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white flex items-center justify-center p-1 shadow-md">
                <img
                  src={juwSeal}
                  alt="Jinnah University for Women Seal"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white flex items-center justify-center p-1 shadow-md">
                <img
                  src={jtechLogo}
                  alt="JTECH Official Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="hidden min-[460px]:block font-display text-sm sm:text-base font-bold tracking-tight text-white pl-1 group-hover:text-brand-amber transition-colors">
                JTECH 2027
              </span>
            </Link>

            {/* Desktop Pill Navigation matching sample */}
            <nav className="hidden lg:flex items-center gap-1 bg-white/[0.07] backdrop-blur-md px-2.5 py-1.5 rounded-full border border-white/15 shadow-lg">
              {mainNavLinks.map((link) => {
                if (link.href) {
                  return (
                    <a
                      key={link.name}
                      href={link.href}
                      onClick={scrollToContact}
                      className="px-3.5 py-1.5 text-sm font-medium rounded-full transition-colors text-slate-200 hover:text-white hover:bg-white/10"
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
                        ? 'text-brand-amber bg-white/10 font-semibold'
                        : 'text-slate-200 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>

            {/* Right CTA Button (Amber matching sample, no Register Now) */}
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={onOpenSponsorModal}
                className="hidden md:inline-flex items-center justify-center px-4 py-2 text-xs sm:text-sm font-bold text-slate-950 bg-brand-amber hover:bg-brand-amber-hover rounded-lg shadow-md transition-colors cursor-pointer"
              >
                Become a Sponsor / Partner
              </button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-lg bg-white/10 text-white hover:bg-white/20 border border-white/15 focus:outline-none focus:ring-2 focus:ring-brand-amber"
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
        className={`fixed inset-0 z-40 bg-black/70 backdrop-blur-sm transition-opacity duration-200 lg:hidden ${
          mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setMobileMenuOpen(false)}
        aria-hidden="true"
      />

      {/* Mobile Slide-in Drawer */}
      <aside
        className={`fixed top-0 right-0 bottom-0 z-50 w-full max-w-xs bg-[#12051f] border-l border-white/15 p-6 flex flex-col justify-between transform transition-transform duration-200 ease-in-out lg:hidden shadow-2xl ${
          mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        aria-label="Mobile Navigation"
      >
        <div>
          <div className="flex items-center justify-between pb-5 border-b border-white/10">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-white p-1">
                <img src={jtechLogo} alt="JTECH Logo" className="w-full h-full object-contain" />
              </div>
              <span className="font-display font-bold text-white text-base">JTECH 2027</span>
            </div>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10"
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
                    className="px-4 py-2.5 rounded-lg text-sm font-medium text-slate-200 hover:text-white hover:bg-white/10 transition-colors"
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
                      ? 'bg-white/10 text-brand-amber font-semibold border-l-4 border-brand-amber'
                      : 'text-slate-200 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <span>{link.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="pt-5 border-t border-white/10">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenSponsorModal();
            }}
            className="w-full py-2.5 flex items-center justify-center bg-brand-amber hover:bg-brand-amber-hover text-slate-950 font-bold rounded-lg text-sm cursor-pointer"
          >
            Become a Sponsor / Partner
          </button>
        </div>
      </aside>
    </>
  );
}
