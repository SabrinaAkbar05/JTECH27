import React from 'react';
import { GraduationCap, Award, BookOpen, Code, Cpu, Sparkles } from 'lucide-react';
import { academiaPartners } from '../data/testimonials';

export default function Academia() {
  const iconMap = {
    GraduationCap: GraduationCap,
    Award: Award,
    BookOpen: BookOpen,
    Code: Code,
    Cpu: Cpu,
    Sparkles: Sparkles,
  };

  return (
    <div className="mt-16 sm:mt-24 pt-12 border-t border-white/10">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-space-800/80 border border-brand-teal/30 text-brand-teal font-mono text-xs uppercase tracking-widest mb-2">
          <GraduationCap className="w-3.5 h-3.5" />
          <span>Inter-University Consortium</span>
        </div>
        <h3 className="font-orbitron font-bold text-2xl sm:text-3xl text-white">
          Academic <span className="text-brand-teal">Collaborators</span>
        </h3>
        <p className="mt-2 text-xs sm:text-sm text-slate-300">
          Partnering with prominent national universities and faculty juries to elevate peer review and academic standards.
        </p>
      </div>

      {/* Academia Cards Strip */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
        {academiaPartners.map((partner) => {
          const IconComponent = iconMap[partner.icon] || GraduationCap;
          return (
            <div
              key={partner.id}
              className="glass-panel p-4 rounded-xl text-center flex flex-col items-center justify-center hover:border-brand-teal/40 transition-all duration-200 group"
            >
              <div className="w-10 h-10 rounded-full bg-space-800 border border-white/10 flex items-center justify-center text-brand-teal group-hover:text-brand-amber group-hover:scale-110 transition-transform mb-2.5">
                <IconComponent className="w-5 h-5" />
              </div>
              <span className="font-orbitron font-bold text-xs text-white group-hover:text-brand-teal transition-colors">
                {partner.acronym}
              </span>
              <span className="text-[10px] font-mono text-slate-400 mt-1 line-clamp-1">
                {partner.name}
              </span>
              <span className="text-[9px] font-mono text-brand-magenta/80 mt-1 bg-purple-950/40 px-1.5 py-0.5 rounded">
                {partner.role}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

