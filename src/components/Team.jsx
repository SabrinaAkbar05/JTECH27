import React, { useState } from 'react';
import { teamData } from '../data/team';

export default function Team() {
  const [activeCategory, setActiveCategory] = useState(teamData.categories[0] ?? 'All');

  const filteredMembers =
    activeCategory === 'All'
      ? teamData.members
      : teamData.members.filter((m) => m.category === activeCategory);

  return (
    <section id="team" className="pt-28 sm:pt-32 pb-20 sm:pb-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block px-3.5 py-1 rounded-full bg-white/[0.07] border border-white/15 text-brand-amber text-xs font-semibold uppercase tracking-wider mb-3">
            Organizing Leadership
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
            Executive Team
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
            The student executive leadership for JTECH 2027 at the Department of Computer Science and Software Engineering.
          </p>

          {teamData.categories.length > 1 && (
            <div className="flex flex-wrap items-center justify-center gap-2 mt-7">
              {teamData.categories.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors ${
                      isActive
                        ? 'bg-brand-amber text-slate-950'
                        : 'bg-white/[0.07] text-slate-200 hover:text-white border border-white/15'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Clean Portrait Cards (no overlay tags on photographs) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-5xl mx-auto">
          {filteredMembers.map((member) => (
            <div
              key={member.id}
              className="exhibition-card exhibition-card-hover rounded-2xl overflow-hidden flex flex-col"
            >
              <div className="aspect-[4/5] bg-cosmos-900 overflow-hidden">
                <img
                  src={member.image}
                  alt={`${member.name} — ${member.role}`}
                  loading="lazy"
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <div className="p-5 text-center">
                <h3 className="font-display font-bold text-lg text-white">
                  {member.name}
                </h3>
                <p className="text-xs font-semibold text-brand-amber uppercase tracking-wider mt-1">
                  {member.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
