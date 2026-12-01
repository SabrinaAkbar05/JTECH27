import React, { useState } from 'react';
import { Sparkles, ArrowRight, ShieldCheck, Handshake, ExternalLink } from 'lucide-react';
import { sponsorsData, sponsorTiers } from '../data/sponsors';

export default function Sponsors({ onOpenSponsorModal }) {
  const [selectedTier, setSelectedTier] = useState('All Partners');

  const filteredSponsors =
    selectedTier === 'All Partners'
      ? sponsorsData
      : sponsorsData.filter((s) => s.tier === selectedTier);

  return (
    <section id="sponsors" className="pt-28 sm:pt-32 pb-20 sm:pb-24 relative overflow-hidden bg-[#080816]">
      {/* Background glow lines */}
      <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-brand-magenta/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[400px] h-[400px] bg-brand-amber/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-space-800/80 border border-brand-amber/30 text-brand-amber font-mono text-xs uppercase tracking-widest mb-3">
            <Handshake className="w-3.5 h-3.5" />
            <span>Valued Industry Alliances</span>
          </div>
          <h2 className="font-orbitron font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
            Sponsors & <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-amber to-brand-teal">Corporate Partners</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-300 font-sans leading-relaxed">
            Proudly supported by leading tech titans, global export software houses, premier financial institutions, and startup accelerators empowering women in Pakistan's digital economy.
          </p>

          {/* Tier Filter Chips */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mt-8">
            {sponsorTiers.map((tier) => {
              const isActive = selectedTier === tier;
              return (
                <button
                  key={tier}
                  onClick={() => setSelectedTier(tier)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-mono font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-brand-amber to-amber-500 text-space-950 font-bold shadow-neon-amber'
                      : 'bg-space-800/80 text-slate-300 hover:text-white hover:bg-space-700/80 border border-white/10'
                  }`}
                >
                  {tier}
                </button>
              );
            })}
          </div>
        </div>

        {/* Sponsor Continuous Marquee (pause on hover) */}
        <div className="relative w-full overflow-hidden mb-12 py-3 bg-space-900/40 border-y border-white/5">
          <div className="flex gap-6 items-center animate-marquee hover:[animation-play-state:paused] w-max">
            {/* Duplicated list for seamless looping */}
            {[...sponsorsData, ...sponsorsData].map((sponsor, idx) => (
              <div
                key={`marquee-${sponsor.id}-${idx}`}
                className="w-40 sm:w-48 h-16 sm:h-20 bg-white rounded-xl flex items-center justify-center p-2.5 shadow-md flex-shrink-0 transition-transform hover:scale-105"
              >
                {sponsor.logo ? (
                  <img
                    src={sponsor.logo}
                    alt={sponsor.name}
                    className="max-h-full max-w-full object-contain rounded-lg filter hover:brightness-105"
                  />
                ) : (
                  <span className="font-bold text-xs text-slate-800 text-center">
                    {sponsor.name}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Logo Wall: White Rounded Cards (2 Columns on mobile, 4 Columns on desktop) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6">
          {filteredSponsors.map((sponsor) => (
            <a
              key={sponsor.id}
              href={sponsor.website}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative bg-white hover:bg-slate-50 rounded-2xl p-4 sm:p-6 flex flex-col items-center justify-center min-h-[120px] sm:min-h-[145px] shadow-lg shadow-purple-950/20 hover:shadow-neon-purple hover:-translate-y-1 transition-all duration-300 border border-slate-100"
              aria-label={`Visit ${sponsor.name} website`}
            >
              {/* Partner Logo */}
              {sponsor.logo ? (
                <div className="w-full h-16 sm:h-20 flex items-center justify-center overflow-hidden">
                  <img
                    src={sponsor.logo}
                    alt={`${sponsor.name} Logo`}
                    loading="lazy"
                    className="max-h-full max-w-full object-contain rounded-lg group-hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'block';
                    }}
                  />
                  {/* Fallback text placeholder if image fails to load */}
                  <span className="hidden font-orbitron font-bold text-slate-800 text-sm text-center">
                    {sponsor.name}
                  </span>
                </div>
              ) : (
                <div className="w-full h-16 sm:h-20 flex items-center justify-center text-center">
                  <span className="font-orbitron font-bold text-slate-800 text-sm">
                    {sponsor.name}
                  </span>
                </div>
              )}

              {/* Subtitle / Category below logo */}
              <div className="mt-2 text-center w-full">
                <span className="block text-[10px] sm:text-[11px] font-mono text-slate-500 truncate group-hover:text-purple-700 transition-colors">
                  {sponsor.subtitle || sponsor.name}
                </span>
              </div>

              {/* Hover external indicator */}
              <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-purple-600" />
              </div>
            </a>
          ))}
        </div>

        {/* Highlighted Block: "Join us as a Partner / Sponsor" */}
        <div className="mt-16 sm:mt-20 relative rounded-3xl p-6 sm:p-10 lg:p-12 overflow-hidden border border-brand-amber/30 bg-gradient-to-r from-space-900 via-purple-950/60 to-space-900 shadow-2xl">
          {/* Ambient decorative lights */}
          <div className="absolute -right-16 -top-16 w-64 h-64 bg-brand-amber/20 rounded-full blur-[80px] pointer-events-none" />
          <div className="absolute -left-16 -bottom-16 w-64 h-64 bg-brand-magenta/20 rounded-full blur-[80px] pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-amber/15 border border-brand-amber/40 text-brand-amber font-mono text-xs mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Call for Corporate Alliances</span>
              </div>
              <h3 className="font-orbitron font-extrabold text-2xl sm:text-3xl text-white">
                Join us as a <span className="text-brand-amber">Partner / Sponsor</span>
              </h3>
              <p className="mt-3 text-sm sm:text-base text-slate-300 font-sans leading-relaxed">
                Connect your brand with over 1,500 emerging women tech leaders, sponsor national hackathon challenges, scout top-tier graduates before demo day, and elevate your tech diversity footprint.
              </p>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mt-4 text-xs font-mono text-slate-400">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-brand-teal" /> Tax Exemption Eligible
                </span>
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-brand-teal" /> Direct Campus Recruitment
                </span>
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-brand-teal" /> Main Stage Keynote Presence
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 w-full sm:w-auto">
              <button
                onClick={onOpenSponsorModal}
                className="px-8 py-4 rounded-xl font-bold text-sm sm:text-base text-space-950 bg-brand-amber hover:bg-brand-amber-hover shadow-neon-amber active:scale-95 transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Become a Sponsor</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="#contact"
                className="px-6 py-3 rounded-xl font-mono text-xs sm:text-sm text-slate-300 hover:text-white bg-space-800/80 hover:bg-space-700/80 border border-white/10 text-center transition-colors"
              >
                Download Sponsorship Deck
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

