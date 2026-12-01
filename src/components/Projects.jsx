import React, { useState } from 'react';
import { Cpu, Sparkles, Filter, Code2 } from 'lucide-react';
import { projectsData, projectTechFilters } from '../data/projects';
import ProjectCard from './ProjectCard';

export default function Projects() {
  const [selectedFilter, setSelectedFilter] = useState('All Tech');

  const filteredProjects =
    selectedFilter === 'All Tech'
      ? projectsData
      : projectsData.filter((p) => p.category === selectedFilter);

  return (
    <section id="projects" className="pt-28 sm:pt-32 pb-20 sm:pb-24 relative overflow-hidden bg-space-950/80">
      {/* Background glow lines */}
      <div className="absolute top-1/2 left-1/4 w-[450px] h-[450px] bg-brand-teal/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-brand-purple/15 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-space-800/80 border border-brand-teal/30 text-brand-teal font-mono text-xs uppercase tracking-widest mb-3">
            <Cpu className="w-3.5 h-3.5" />
            <span>Undergraduate & Capstone Research</span>
          </div>
          <h2 className="font-orbitron font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
            Technology <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-teal via-brand-magenta to-brand-amber">Highlights</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-300 font-sans leading-relaxed">
            Discover cutting-edge Final Year Projects (FYPs) and breakthrough prototypes developed by women engineers at JUW, solving tangible healthcare, civic, and financial challenges.
          </p>

          {/* Tech Stack Filter Chips */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mt-8">
            {projectTechFilters.map((filter) => {
              const isActive = selectedFilter === filter;
              return (
                <button
                  key={filter}
                  onClick={() => setSelectedFilter(filter)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-mono font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-brand-magenta to-purple-600 text-white font-bold shadow-neon-purple'
                      : 'bg-space-800/80 text-slate-300 hover:text-white hover:bg-space-700/80 border border-white/10'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

