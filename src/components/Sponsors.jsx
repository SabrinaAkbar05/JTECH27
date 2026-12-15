import React, { useState } from 'react';
import { ArrowRight, ExternalLink, FileText, Download, Check } from 'lucide-react';
import { sponsorsData, sponsorTiers, sponsorshipTiersInfo, sponsorshipProposalPdfUrl } from '../data/sponsors';

export default function Sponsors({ onOpenSponsorModal }) {
  const [selectedTier, setSelectedTier] = useState('All Partners');

  const filteredSponsors =
    selectedTier === 'All Partners'
      ? sponsorsData
      : sponsorsData.filter((s) => s.tier === selectedTier);

  return (
    <section id="sponsors" className="pt-28 sm:pt-32 pb-20 sm:pb-24 bg-[#f8fafc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <span className="inline-block px-3.5 py-1 rounded-full bg-brand-plum/10 border border-brand-plum/20 text-brand-plum text-xs font-semibold uppercase tracking-wider mb-3">
            JTECH 2026 Edition
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-slate-900 tracking-tight">
            Previous Sponsors &amp; Partners
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            Organizations and ecosystem partners that supported our previous JTECH 2026 showcase.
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
                      ? 'bg-brand-plum text-white shadow-sm'
                      : 'bg-white text-slate-700 hover:text-brand-plum border border-slate-200'
                  }`}
                >
                  {tier}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean Previous Sponsors Logo Wall */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {filteredSponsors.map((sponsor) => (
            <a
              key={sponsor.id}
              href={sponsor.website}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative card-surface card-surface-hover rounded-2xl p-4 sm:p-6 flex flex-col items-center justify-center min-h-[130px] sm:min-h-[150px]"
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
                <span className="block text-xs font-medium text-slate-600 truncate group-hover:text-brand-plum transition-colors">
                  {sponsor.name}
                </span>
              </div>

              <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-brand-plum" />
              </div>
            </a>
          ))}
        </div>

        {/* Highlighted Block: "Become a Partner" */}
        <div
          id="become-a-partner"
          className="mt-16 rounded-2xl p-6 sm:p-10 bg-brand-plum text-white shadow-sm"
        >
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
            <div className="max-w-2xl">
              <span className="inline-block px-3 py-1 rounded-full bg-white/15 text-amber-200 text-xs font-semibold uppercase tracking-wider mb-3">
                Partnership Opportunities — JTECH’26 | 15th &amp; 16th January 2027
              </span>
              <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
                Become a Partner
              </h3>
              <p className="mt-2.5 text-sm sm:text-base text-white/90 leading-relaxed">
                Partner with JTECH’26 to connect with 7,000+ expected visitors, 50+ industry experts, and student innovators across 20+ universities through sponsorships, exhibition booths, and recruiting engagements.
              </p>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mt-4 text-xs font-medium text-white/85">
                <span className="flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-amber-300" /> Direct Campus Recruitment
                </span>
                <span className="flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-amber-300" /> Exhibition Booths
                </span>
                <span className="flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-amber-300" /> Main Stage Recognition
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 w-full sm:w-auto">
              <button
                type="button"
                onClick={onOpenSponsorModal}
                className="px-7 py-3.5 rounded-xl font-semibold text-sm sm:text-base text-slate-900 bg-amber-400 hover:bg-amber-300 transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Open Sponsorship Form</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={sponsorshipProposalPdfUrl}
                download="JTECH-Sponsorship-Proposal.pdf"
                className="px-6 py-3 rounded-xl font-semibold text-xs sm:text-sm text-white bg-white/15 hover:bg-white/25 border border-white/25 flex items-center justify-center gap-2 transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Download Proposal PDF</span>
              </a>
            </div>
          </div>
        </div>

        {/* Sponsorship Packages Overview (from Official Proposal PDF) */}
        <div className="mt-14">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h3 className="font-display font-bold text-2xl sm:text-3xl text-slate-900">
              Sponsorship Packages
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Partnership tiers and benefits as outlined in the official Sponsorship Proposal.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {sponsorshipTiersInfo.map((pkg) => (
              <div
                key={pkg.tier}
                className={`card-surface rounded-2xl p-5 flex flex-col justify-between ${
                  pkg.highlight ? 'border-2 border-brand-plum' : ''
                }`}
              >
                <div>
                  <span className="text-xs font-semibold text-brand-plum uppercase tracking-wider">
                    {pkg.tier}
                  </span>
                  <div className="mt-1.5 font-display font-bold text-lg text-slate-900">
                    {pkg.amount}
                  </div>
                  <ul className="mt-4 space-y-2 text-xs text-slate-600">
                    {pkg.benefits.slice(0, 4).map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <span className="text-brand-plum font-bold mt-0.5">•</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={onOpenSponsorModal}
                  className="mt-5 w-full py-2.5 rounded-xl bg-slate-100 hover:bg-brand-plum hover:text-white text-xs font-semibold text-slate-800 border border-slate-200 transition-colors cursor-pointer"
                >
                  Express Interest
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Official Sponsorship Proposal PDF Viewer */}
        <div className="mt-14 card-surface rounded-2xl p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-brand-plum uppercase tracking-wider mb-1">
                <FileText className="w-4 h-4" />
                <span>Attached Sponsorship Document</span>
              </div>
              <h3 className="font-display font-bold text-xl sm:text-2xl text-slate-900">
                Sponsorship Proposal PDF
              </h3>
              <p className="text-sm text-slate-600 mt-1">
                View the complete sponsorship proposal below or download a copy for your organization.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={sponsorshipProposalPdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-slate-800 text-xs font-semibold border border-slate-300 flex items-center gap-2 transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5 text-brand-plum" />
                <span>Open PDF</span>
              </a>
              <a
                href={sponsorshipProposalPdfUrl}
                download="JTECH-Sponsorship-Proposal.pdf"
                className="px-4 py-2.5 rounded-xl bg-brand-plum hover:bg-brand-plum-dark text-white font-semibold text-xs flex items-center gap-2 transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download PDF</span>
              </a>
            </div>
          </div>

          <div className="w-full h-[520px] sm:h-[640px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
            <iframe
              src={sponsorshipProposalPdfUrl}
              title="JTECH Sponsorship Proposal PDF"
              className="w-full h-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
