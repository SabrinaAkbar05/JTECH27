import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Send, CheckCircle2, Heart } from 'lucide-react';
import { FacebookIcon, TwitterXIcon, InstagramIcon, LinkedInIcon } from './SocialIcons';
import { eventData } from '../data/event';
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

  const navLinks = [
    { name: 'Home', to: '/' },
    { name: 'Our Team', to: '/team' },
    { name: 'Sponsors & Partners', to: '/sponsors' },
    { name: 'Photo Gallery', to: '/gallery' },
    { name: 'Featured Projects', to: '/projects' },
    { name: 'Voices & Academia', to: '/testimonials' },
  ];

  return (
    <footer id="contact" className="relative bg-space-950 pt-20 pb-12 border-t border-white/10 overflow-hidden">
      {/* Background glow lines */}
      <div className="absolute top-0 left-1/3 w-96 h-96 bg-purple-900/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Newsletter Section */}
        <div className="rounded-3xl p-6 sm:p-10 bg-space-900/80 border border-white/10 backdrop-blur-md mb-16 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-brand-teal">
                Stay Updated
              </span>
              <h3 className="font-orbitron font-extrabold text-2xl sm:text-3xl text-white mt-1">
                Making better things takes time.
              </h3>
              <p className="mt-2 text-sm sm:text-base text-slate-300 font-sans leading-relaxed">
                Drop us your email to stay in the know as we work. Be the first to receive keynote reveals, hackathon registration alerts, and VIP pass opportunities.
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
                      placeholder="Enter your email address..."
                      className="flex-1 px-4 py-3 rounded-xl bg-space-800 text-white placeholder-slate-500 text-sm border border-white/10 focus:outline-none focus:border-brand-amber transition-colors"
                    />
                    <button
                      type="submit"
                      className="px-6 py-3 rounded-xl font-bold text-sm text-space-950 bg-brand-amber hover:bg-brand-amber-hover shadow-neon-amber active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>Subscribe</span>
                      <Send className="w-4 h-4" />
                    </button>
                  </div>
                  {emailError && (
                    <span className="text-xs text-red-400 block pl-1">
                      {emailError}
                    </span>
                  )}
                </form>
              ) : (
                <div className="p-4 rounded-xl bg-emerald-950/60 border border-emerald-500/40 flex items-center gap-3 text-emerald-300">
                  <CheckCircle2 className="w-5 h-5 flex-shrink-0 text-emerald-400" />
                  <span className="text-sm font-sans font-medium">
                    You're in! We'll keep you posted with exclusive JTECH'27 dispatch.
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Main Footer Content Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-16 border-b border-white/10">
          {/* Col 1: Brand & Logos */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-white p-1 shadow-md">
                <img src={juwSeal} alt="JUW Seal" className="w-full h-full object-contain" />
              </div>
              <div className="w-12 h-12 rounded-full bg-white p-1 shadow-md">
                <img src={jtechLogo} alt="JTECH Logo" className="w-full h-full object-contain" />
              </div>
              <div>
                <span className="font-orbitron font-extrabold text-xl text-white">
                  JTECH<span className="text-brand-amber">'27</span>
                </span>
                <span className="block text-xs font-mono text-brand-teal">
                  Jinnah University for Women
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed max-w-sm">
              The flagship annual technology festival organized by the Department of Computer Science & Software Engineering, celebrating and accelerating female innovation in Pakistan.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-2 pt-2">
              <a
                href="https://facebook.com/juwofficial"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-space-800 hover:bg-space-700 text-slate-300 hover:text-brand-amber flex items-center justify-center border border-white/10 transition-colors"
                aria-label="Facebook"
              >
                <FacebookIcon className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com/juwofficial"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-space-800 hover:bg-space-700 text-slate-300 hover:text-brand-teal flex items-center justify-center border border-white/10 transition-colors"
                aria-label="X Twitter"
              >
                <TwitterXIcon className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com/juwofficial"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-space-800 hover:bg-space-700 text-slate-300 hover:text-brand-magenta flex items-center justify-center border border-white/10 transition-colors"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com/school/jinnah-university-for-women"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-space-800 hover:bg-space-700 text-slate-300 hover:text-brand-amber flex items-center justify-center border border-white/10 transition-colors"
                aria-label="LinkedIn"
              >
                <LinkedInIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="lg:col-span-3">
            <h4 className="font-orbitron font-bold text-sm text-white uppercase tracking-wider mb-4">
              Quick Navigation
            </h4>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.to}
                    className="text-xs sm:text-sm text-slate-300 hover:text-brand-amber transition-colors flex items-center gap-1.5"
                  >
                    <span className="text-brand-teal/60">›</span> {link.name}
                  </Link>
                </li>
              ))}
              <li>
                <button
                  onClick={onOpenSponsorModal}
                  className="text-xs sm:text-sm text-brand-teal hover:text-brand-amber transition-colors flex items-center gap-1.5"
                >
                  <span className="text-brand-amber">›</span> Sponsorship Inquiries
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Contact Info */}
          <div className="lg:col-span-4 space-y-3.5">
            <h4 className="font-orbitron font-bold text-sm text-white uppercase tracking-wider mb-4">
              Connect With Us
            </h4>

            <div className="flex items-start gap-3 text-xs sm:text-sm text-slate-300">
              <Mail className="w-4 h-4 text-brand-amber mt-0.5 flex-shrink-0" />
              <div>
                <span className="block text-[11px] font-mono text-slate-400">Email Address</span>
                <a
                  href={`mailto:${eventData.contact.email}`}
                  className="hover:text-brand-amber transition-colors font-mono"
                >
                  {eventData.contact.email}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3 text-xs sm:text-sm text-slate-300">
              <Phone className="w-4 h-4 text-brand-teal mt-0.5 flex-shrink-0" />
              <div>
                <span className="block text-[11px] font-mono text-slate-400">Phone Hotline</span>
                <a
                  href={`tel:${eventData.contact.phone}`}
                  className="hover:text-brand-teal transition-colors font-mono"
                >
                  {eventData.contact.phone}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3 text-xs sm:text-sm text-slate-300">
              <MapPin className="w-4 h-4 text-brand-magenta mt-0.5 flex-shrink-0" />
              <div>
                <span className="block text-[11px] font-mono text-slate-400">Campus Location</span>
                <span>{eventData.contact.address}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left text-xs font-mono text-slate-400">
          <p>
            © 2027 JTECH, Department of CS&SE, Jinnah University for Women
          </p>
          <div className="flex items-center gap-1">
            <span>Designed with</span>
            <Heart className="w-3.5 h-3.5 text-brand-magenta fill-brand-magenta" />
            <span>for Women in Technology</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
