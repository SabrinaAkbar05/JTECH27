import React, { useState } from 'react';
import { teamData } from '../data/team';

function MemberCard({ member }) {
  return (
    <div className="exhibition-card exhibition-card-hover rounded-2xl overflow-hidden flex flex-col">
      <div className="aspect-[4/5] bg-cosmos-900 overflow-hidden">
        <img
          src={member.image}
          alt={`${member.name} — ${member.role}`}
          loading="lazy"
          className="w-full h-full object-cover object-top"
        />
      </div>

      <div className="p-5 text-center flex-1 flex flex-col justify-center">
        <h3 className="font-display font-bold text-lg text-white">
          {member.name}
        </h3>
        <p className="text-xs font-semibold text-brand-amber uppercase tracking-wider mt-1">
          {member.role}
        </p>
        {member.description && (
          <p className="mt-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
            {member.description}
          </p>
        )}
      </div>
    </div>
  );
}

export default function Team() {
  const [activeCategory, setActiveCategory] = useState('All');

  const showExecutives = activeCategory === 'All' || activeCategory === 'Executive Team';
  const showLeads = activeCategory === 'All' || activeCategory === 'Team Leads';

  return (
    <section id="team" className="pt-28 sm:pt-32 pb-20 sm:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block px-3.5 py-1 rounded-full bg-white/[0.07] border border-white/15 text-brand-amber text-xs font-semibold uppercase tracking-wider mb-3">
            Organizing Leadership
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
            Our Team
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
            The student executive leadership and team leads organizing JTECH 2027 at the Department of Computer Science and Software Engineering.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2 mt-7">
            {teamData.categories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-brand-amber text-slate-950 shadow-sm'
                      : 'bg-white/[0.07] text-slate-200 hover:text-white border border-white/15'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Executive Team Grid */}
        {showExecutives && (
          <div className="mb-16">
            <div className="text-center mb-8">
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-white">
                Executive Team
              </h3>
              <p className="mt-1.5 text-sm text-slate-300">
                President, Vice Presidents, and Executive Members leading JTECH 2027.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-7">
              {teamData.executives.map((member) => (
                <MemberCard key={member.id} member={member} />
              ))}
            </div>
          </div>
        )}

        {/* Team Leads Grid */}
        {showLeads && (
          <div>
            <div className="text-center mb-8">
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-white">
                Team Leads
              </h3>
              <p className="mt-1.5 text-sm text-slate-300">
                Heads and Co-Heads leading operational committees across JTECH 2027.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-7">
              {teamData.leads.map((member) => (
                <MemberCard key={member.id} member={member} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
