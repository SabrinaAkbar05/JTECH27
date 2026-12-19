import React from 'react';
import { academiaPartners } from '../data/testimonials';

export default function Academia() {
  return (
    <div className="mt-16 pt-12 border-t border-white/10">
      <div className="text-center max-w-2xl mx-auto mb-8">
        <span className="inline-block px-3 py-1 rounded-full bg-white/[0.07] border border-white/15 text-brand-teal text-xs font-semibold uppercase tracking-wider mb-2">
          Inter-University Consortium
        </span>
        <h3 className="font-display font-bold text-2xl sm:text-3xl text-white">
          Academic Collaborators
        </h3>
        <p className="mt-2 text-sm text-slate-300">
          Collaborating with partner universities and faculty evaluators to uphold academic excellence.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {academiaPartners.map((partner) => (
          <div
            key={partner.id}
            className="exhibition-card p-4 rounded-xl text-center flex flex-col items-center justify-center"
          >
            <span className="font-display font-bold text-sm text-brand-amber">
              {partner.acronym}
            </span>
            <span className="text-xs text-slate-200 mt-1 line-clamp-2">
              {partner.name}
            </span>
            <span className="text-[11px] font-medium text-slate-300 mt-2 bg-white/[0.06] border border-white/10 px-2 py-0.5 rounded">
              {partner.role}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
