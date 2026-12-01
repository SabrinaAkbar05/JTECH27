import React, { useState } from 'react';
import { Mail, Sparkles } from 'lucide-react';
import { LinkedInIcon, GitHubIcon } from './SocialIcons';
import { teamData } from '../data/team';

export default function Team() {
  const [activeCategory, setActiveCategory] = useState(teamData.categories[0] ?? 'All');

  const filteredMembers =
    activeCategory === 'All'
      ? teamData.members
      : teamData.members.filter((m) => m.category === activeCategory);

  return (
    <section id="team" className="pt-28 sm:pt-32 pb-20 sm:pb-24 relative overflow-hidden bg-space-950/60">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-brand-purple/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-80 h-80 bg-brand-teal/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-space-800/80 border border-brand-teal/30 text-brand-teal font-mono text-xs uppercase tracking-widest mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Executive Leadership</span>
          </div>
          <h2 className="font-orbitron font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
            Meet Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-amber to-brand-magenta">Executive Team</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-300 font-sans leading-relaxed">
            The student executive leadership driving JTECH'27 at Jinnah University for Women, inspiring women in technology.
          </p>

          {/* Category Filter Chips (shown only when multiple categories exist) */}
          {teamData.categories.length > 1 && (
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mt-8">
              {teamData.categories.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    onClick={() => setActiveCategory(category)}
                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-mono font-medium transition-all duration-200 ${
                      isActive
                        ? 'bg-gradient-to-r from-brand-purple to-brand-magenta text-white shadow-neon-purple'
                        : 'bg-space-800/80 text-slate-300 hover:text-white hover:bg-space-700/80 border border-white/10'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Member Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-5xl mx-auto">
          {filteredMembers.map((member) => {
            const hasSocial =
              member.social?.linkedin || member.social?.github || member.social?.email;

            return (
              <div
                key={member.id}
                className="glass-panel glass-panel-hover rounded-2xl p-5 flex flex-col justify-between group transition-all duration-300 hover:border-brand-magenta/40"
              >
                <div>
                  {/* Photo with gradient frame & badge */}
                  <div className="relative aspect-[4/5] rounded-xl overflow-hidden mb-4 bg-space-800 border border-white/10">
                    <img
                      src={member.image}
                      alt={`${member.name} — ${member.role}`}
                      loading="lazy"
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                    {/* Subtle gradient vignette */}
                    <div className="absolute inset-0 bg-gradient-to-t from-space-950/70 via-transparent to-transparent" />

                    {/* Category Pill on card */}
                    <div className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-md bg-space-900/80 backdrop-blur-md border border-white/15 text-[10px] font-mono text-brand-teal">
                      {member.category === 'Faculty & Advisors' ? 'Faculty' : 'Executive Team'}
                    </div>
                  </div>

                  {/* Name & Designation */}
                  <h3 className="font-orbitron font-bold text-lg text-white group-hover:text-brand-amber transition-colors">
                    {member.name}
                  </h3>
                  <p className="text-xs font-mono font-semibold text-brand-magenta mt-0.5 uppercase tracking-wider">
                    {member.role}
                  </p>
                  {member.department && (
                    <p className="text-[11px] font-mono text-slate-400 mt-1">
                      {member.department}
                    </p>
                  )}

                  {/* Optional Short Bio */}
                  {member.bio && (
                    <p className="mt-3 text-xs text-slate-300 leading-relaxed line-clamp-3">
                      {member.bio}
                    </p>
                  )}
                </div>

                {/* Footer / optional social links row */}
                <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between">
                  <span className="text-[10px] font-mono text-slate-400">
                    JTECH'27 JUW
                  </span>
                  {hasSocial && (
                    <div className="flex items-center gap-2">
                      {member.social?.linkedin && (
                        <a
                          href={member.social.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 rounded-lg bg-space-800 text-slate-300 hover:text-brand-amber hover:bg-space-700 transition-colors"
                          aria-label={`${member.name} LinkedIn`}
                        >
                          <LinkedInIcon className="w-3.5 h-3.5" />
                        </a>
                      )}
                      {member.social?.github && (
                        <a
                          href={member.social.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 rounded-lg bg-space-800 text-slate-300 hover:text-brand-teal hover:bg-space-700 transition-colors"
                          aria-label={`${member.name} GitHub`}
                        >
                          <GitHubIcon className="w-3.5 h-3.5" />
                        </a>
                      )}
                      {member.social?.email && (
                        <a
                          href={member.social.email}
                          className="p-1.5 rounded-lg bg-space-800 text-slate-300 hover:text-white hover:bg-space-700 transition-colors"
                          aria-label={`${member.name} Email`}
                        >
                          <Mail className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
