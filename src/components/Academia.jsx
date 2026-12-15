import React from 'react';
import { academiaPartners } from '../data/testimonials';

export default function Academia() {
  return (
    <div className="mt-16 pt-12 border-t border-slate-200">
      <div className="text-center max-w-2xl mx-auto mb-8">
        <span className="inline-block px-3 py-1 rounded-full bg-brand-plum/10 text-brand-plum text-xs font-semibold uppercase tracking-wider mb-2">
          Inter-University Consortium
        </span>
        <h3 className="font-display font-bold text-2xl sm:text-3xl text-slate-900">
          Academic Collaborators
        </h3>
        <p className="mt-2 text-sm text-slate-600">
          Collaborating with partner universities and faculty evaluators to uphold academic excellence.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {academiaPartners.map((partner) => (
          <div
            key={partner.id}
            className="card-surface p-4 rounded-xl text-center flex flex-col items-center justify-center"
          >
            <span className="font-display font-bold text-sm text-brand-plum">
              {partner.acronym}
            </span>
            <span className="text-xs text-slate-700 mt-1 line-clamp-2">
              {partner.name}
            </span>
            <span className="text-[11px] font-medium text-slate-500 mt-1.5 bg-slate-100 px-2 py-0.5 rounded">
              {partner.role}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
