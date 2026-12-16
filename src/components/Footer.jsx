import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { FacebookIcon, TwitterXIcon, InstagramIcon, LinkedInIcon } from './SocialIcons';
import { eventData, mainNavLinks } from '../data/event';
import juwSeal from '../assets/juw-seal.png';
import jtechLogo from '../assets/jtech-logo.png';

export default function Footer({ onOpenSponsorModal }) {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [emailError, setEmailError] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterEmail)) {
      setEmailError('Please enter a valid email address');
      return;
    }
    setEmailError('');
    setSubscribed(true);
    setNewsletterEmail('');
  };

  const scrollToContact = (e) => {
    e.preventDefault();
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer id="contact" className="bg-brand-plum text-white pt-16 pb-10 border-t border-brand-plum-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Newsletter / Updates Card */}
        <div className="rounded-2xl p-6 sm:p-8 bg-white/10 border border-white/15 mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7">
              <span className="text-xs font-semibold uppercase tracking-wider text-amber-300">
                Event Updates
              </span>
              <h3 className="font-display font-bold text-xl sm:text-2xl text-white mt-1">
                {eventData.displayDate}
              </h3>
              <p className="mt-1.5 text-sm text-white/85 leading-relaxed">
                Leave your email to receive schedule updates, speaker announcements, and participation notices.
              </p>
            </div>

            <div className="lg:col-span-5">
              {!subscribed ? (
                <form onSubmit={handleSubscribe} className="space-y-2">
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="email"
                      value={newsletterEmail}
                      onChange={(e) => {
                        setNewsletterEmail(e.target.value);
                        if (emailError) setEmailError('');
                      }}
                      placeholder="Enter your email address"
                      className="flex-1 px-4 py-2.5 rounded-xl bg-white text-slate-900 placeholder-slate-400 text-sm border border-white/20 focus:outline-none focus:ring-2 focus:ring-amber-300"
                    />
                    <button
                      type="submit"
                      className="px-5 py-2.5 rounded-xl font-semibold text-sm text-slate-900 bg-amber-400 hover:bg-amber-300 transition-colors flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>Subscribe</span>
                      <Send className="w-4 h-4" />
                    </button>
                  </div>
                  {emailError && (
                    <span className="text-xs text-amber-200 block pl-1">{emailError}</span>
                  )}
                </form>
              ) : (
                <div className="p-3.5 rounded-xl bg-white/15 border border-white/25 flex items-center gap-3 text-white">
                  <CheckCircle2 className="w-5 h-5 flex-shrink-0 text-amber-300" />
                  <span className="text-sm font-medium">
                    Thank you! Your email has been noted for JTECH 2027 updates.
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Main Footer Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          {/* Col 1: Brand & Intro */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-white p-1 shadow-sm">
                <img src={juwSeal} alt="Jinnah University for Women Seal" className="w-full h-full object-contain" />
              </div>
              <div className="w-11 h-11 rounded-full bg-white p-1 shadow-sm">
                <img src={jtechLogo} alt="JTECH Logo" className="w-full h-full object-contain" />
              </div>
              <div>
                <span className="font-display font-bold text-lg text-white">
                  JTECH 2027
                </span>
                <span className="block text-xs text-amber-300">
                  {eventData.shortDate}
                </span>
              </div>
            </div>

            <p className="text-sm text-white/85 leading-relaxed max-w-md">
              {eventData.introDescription}
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-2 pt-1">
              <a
                href={eventData.socials[0].href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center border border-white/15 transition-colors"
                aria-label="Facebook"
              >
                <FacebookIcon className="w-4 h-4" />
              </a>
              <a
                href={eventData.socials[1].href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center border border-white/15 transition-colors"
                aria-label="X Twitter"
              >
                <TwitterXIcon className="w-4 h-4" />
              </a>
              <a
                href={eventData.socials[2].href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center border border-white/15 transition-colors"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href={eventData.socials[3].href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center border border-white/15 transition-colors"
                aria-label="LinkedIn"
              >
                <LinkedInIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Quick Navigation (exact match with Header navLinks) */}
          <div className="lg:col-span-3">
            <h4 className="font-display font-bold text-sm text-white uppercase tracking-wider mb-4">
              Quick Navigation
            </h4>
            <ul className="space-y-2.5">
              {mainNavLinks.map((link) => (
                <li key={link.name}>
                  {link.href ? (
                    <a
                      href={link.href}
                      onClick={scrollToContact}
                      className="text-sm text-white/85 hover:text-amber-300 transition-colors"
                    >
                      {link.name}
                    </a>
                  ) : (
                    <Link
                      to={link.to}
                      className="text-sm text-white/85 hover:text-amber-300 transition-colors"
                    >
                      {link.name}
                    </Link>
                  )}
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={onOpenSponsorModal}
                  className="text-sm text-amber-300 hover:text-amber-200 font-medium transition-colors cursor-pointer"
                >
                  Become a Sponsor / Partner
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Contact Info */}
          <div className="lg:col-span-4 space-y-3.5">
            <h4 className="font-display font-bold text-sm text-white uppercase tracking-wider mb-4">
              Contact Information
            </h4>

            <div className="flex items-start gap-3 text-sm text-white/90">
              <Mail className="w-4 h-4 text-amber-300 mt-0.5 flex-shrink-0" />
              <div>
                <span className="block text-xs text-white/70">Department Email</span>
                <a
                  href={`mailto:${eventData.contact.email}`}
                  className="hover:text-amber-300 transition-colors font-medium"
                >
                  {eventData.contact.email}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3 text-sm text-white/90">
              <Phone className="w-4 h-4 text-amber-300 mt-0.5 flex-shrink-0" />
              <div>
                <span className="block text-xs text-white/70">Organizing Committee</span>
                <a
                  href={`tel:${eventData.contact.phone}`}
                  className="hover:text-amber-300 transition-colors font-medium"
                >
                  {eventData.contact.phone}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3 text-sm text-white/90">
              <MapPin className="w-4 h-4 text-amber-300 mt-0.5 flex-shrink-0" />
              <div>
                <span className="block text-xs text-white/70">Campus Location</span>
                <span>{eventData.contact.address}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left text-xs text-white/80">
          <p>
            {eventData.displayDate} · Department of Computer Science and Software Engineering, Jinnah University for Women
          </p>
        </div>
      </div>
    </footer>
  );
}
