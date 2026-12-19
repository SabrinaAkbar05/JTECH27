import React, { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { sponsorsData, sponsorTiers } from '../data/sponsors';
import { eventData } from '../data/event';
import PartnerInquiryForm from './PartnerInquiryForm';

export default function Sponsors() {
  const [selectedTier, setSelectedTier] = useState('All Partners');

  const filteredSponsors =
    selectedTier === 'All Partners'
      ? sponsorsData
      : sponsorsData.filter((s) => s.tier === selectedTier);

  return (
    <section id="sponsors" className="pt-28 sm:pt-32 pb-20 sm:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Previous Sponsors (2026) */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <span className="inline-block px-3.5 py-1 rounded-full bg-white/[0.07] border border-white/15 text-brand-amber text-xs font-semibold uppercase tracking-wider mb-3">
            Previous Edition (2026)
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
            2026 Sponsors &amp; Partners
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
            Organizations that supported our previous JTECH 2026 showcase.
          </p>

          {/* Tier Filter Chips */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-7">
            {sponsorTiers.map((tier) => {
              const isActive = selectedTier === tier;
              return (
                <button
                  key={tier}
                  type="button"
                  onClick={() => setSelectedTier(tier)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-brand-amber text-slate-950 shadow-sm'
                      : 'bg-white/[0.07] text-slate-200 hover:text-white border border-white/15'
                  }`}
                >
                  {tier}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2026 Sponsors Logo Wall */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {filteredSponsors.map((sponsor) => (
            <a
              key={sponsor.id}
              href={sponsor.website}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative bg-white hover:bg-slate-50 rounded-2xl p-4 sm:p-6 flex flex-col items-center justify-center min-h-[130px] sm:min-h-[150px] shadow-lg transition-all duration-200 hover:-translate-y-1 border border-white/20"
              aria-label={`Visit ${sponsor.name} website`}
            >
              {sponsor.logo ? (
                <div className="w-full h-16 sm:h-20 flex items-center justify-center overflow-hidden">
                  <img
                    src={sponsor.logo}
                    alt={`${sponsor.name} Logo`}
                    loading="lazy"
                    className="max-h-full max-w-full object-contain"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'block';
                    }}
                  />
                  <span className="hidden font-display font-bold text-slate-800 text-sm text-center">
                    {sponsor.name}
                  </span>
                </div>
              ) : (
                <div className="w-full h-16 sm:h-20 flex items-center justify-center text-center">
                  <span className="font-display font-bold text-slate-800 text-sm">
                    {sponsor.name}
                  </span>
                </div>
              )}

              <div className="mt-2.5 text-center w-full">
                <span className="block text-xs font-semibold text-slate-700 truncate group-hover:text-brand-plum transition-colors">
                  {sponsor.name}
                </span>
              </div>

              <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                <ExternalLink className="w-3.5 h-3.5 text-slate-500 group-hover:text-brand-plum" />
              </div>
            </a>
          ))}
        </div>

        {/* Simple Become a Sponsor / Partner Form with Proposal Attached */}
        <div
          id="become-a-partner"
          className="mt-16 max-w-2xl mx-auto exhibition-card rounded-2xl p-6 sm:p-8"
        >
          <div className="mb-6">
            <span className="inline-block px-3 py-1 rounded-full bg-white/[0.08] border border-white/15 text-brand-amber text-xs font-semibold uppercase tracking-wider mb-2">
              {eventData.displayDate}
            </span>
            <h3 className="font-display font-bold text-2xl sm:text-3xl text-white">
              Become a Sponsor / Partner
            </h3>
            <p className="mt-1.5 text-sm text-slate-300">
              Interested in sponsoring or partnering with JTECH 2027? Review the attached proposal and submit your inquiry below.
            </p>
          </div>

          <PartnerInquiryForm />
        </div>
      </div>
    </section>
  );
}
