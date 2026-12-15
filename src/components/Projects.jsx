import React, { useState } from 'react';
import { projectsData, projectTechFilters } from '../data/projects';
import ProjectCard from './ProjectCard';

export default function Projects() {
  const [selectedFilter, setSelectedFilter] = useState(projectTechFilters[0]);

  const filteredProjects =
    selectedFilter === projectTechFilters[0]
      ? projectsData
      : projectsData.filter((p) => p.category === selectedFilter);

  return (
    <section id="projects" className="pt-28 sm:pt-32 pb-20 sm:pb-24 bg-[#f8fafc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <span className="inline-block px-3.5 py-1 rounded-full bg-brand-plum/10 border border-brand-plum/20 text-brand-plum text-xs font-semibold uppercase tracking-wider mb-3">
            Final Year Projects (SE 2023)
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-slate-900 tracking-tight">
            Featured Student Projects
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            Explore software and engineering prototypes developed by students of the Department of Computer Science and Software Engineering.
          </p>

          {/* Filter Chips */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-7">
            {projectTechFilters.map((filter) => {
              const isActive = selectedFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setSelectedFilter(filter)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-brand-plum text-white shadow-sm'
                      : 'bg-white text-slate-700 hover:text-brand-plum border border-slate-200'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
