import React from 'react';
import { testimonialsData } from '../data/testimonials';
import Academia from './Academia';

export default function Testimonials() {
  return (
    <section id="testimonials" className="pt-28 sm:pt-32 pb-20 sm:pb-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block px-3.5 py-1 rounded-full bg-white/[0.07] border border-white/15 text-brand-amber text-xs font-semibold uppercase tracking-wider mb-3">
            Visitor &amp; Jury Perspectives
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
            Testimonials
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
            Reflections from industry professionals and academic guests who experienced JTECH at Jinnah University for Women.
          </p>
        </div>

        {/* Real Testimonials Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-5xl mx-auto">
          {testimonialsData.map((item) => (
            <div
              key={item.id}
              className="exhibition-card exhibition-card-hover rounded-2xl p-6 sm:p-8 flex flex-col justify-between"
            >
              <p className="text-base sm:text-lg text-slate-100 leading-relaxed">
                “{item.quote}”
              </p>

              <div className="mt-6 pt-5 border-t border-white/10 flex items-center gap-4">
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-brand-amber/60 flex-shrink-0 bg-cosmos-900">
                  <img
                    src={item.avatar}
                    alt={`${item.name} — ${item.designation}, ${item.organization}`}
                    loading="lazy"
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                <div>
                  <h3 className="font-display font-bold text-base sm:text-lg text-white">
                    {item.name}
                  </h3>
                  <p className="text-xs sm:text-sm font-semibold text-brand-amber mt-0.5">
                    {item.designation}
                  </p>
                  <p className="text-xs text-slate-300 mt-0.5">
                    {item.organization}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <Academia />
      </div>
    </section>
  );
}
