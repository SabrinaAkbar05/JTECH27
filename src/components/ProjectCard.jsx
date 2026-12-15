import React, { useState } from 'react';
import { ExternalLink, Play, UserCheck, Users, ChevronDown, ChevronUp } from 'lucide-react';

export default function ProjectCard({ project }) {
  const [showFeatures, setShowFeatures] = useState(false);
  const hasWebsite = Boolean(project.websiteUrl && project.websiteUrl.trim());
  const hasPlayStore = Boolean(project.playStoreUrl && project.playStoreUrl.trim());
  const hasFeatures = Array.isArray(project.features) && project.features.length > 0;

  return (
    <div className="glass-panel glass-panel-hover rounded-2xl p-6 flex flex-col justify-between group transition-all duration-300 hover:border-brand-teal/40">
      <div>
        {/* Clean real event photograph when available (no text overlays) */}
        {project.image && (
          <div className="aspect-[16/10] w-full rounded-xl overflow-hidden mb-5 bg-space-800 border border-white/10">
            <img
              src={project.image}
              alt={project.title}
              loading="lazy"
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
            />
          </div>
        )}

        {/* Category label */}
        <div className="mb-2">
          <span className="inline-block px-2.5 py-0.5 rounded-md bg-space-800 border border-white/10 text-[11px] font-mono text-brand-teal">
            {project.category}
          </span>
        </div>

        {/* Project Title */}
        <h3 className="font-orbitron font-bold text-lg sm:text-xl text-white group-hover:text-brand-teal transition-colors leading-snug">
          {project.title}
        </h3>

        {/* Supervisor */}
        <div className="mt-2.5 flex items-center gap-2 text-xs font-mono text-brand-magenta">
          <UserCheck className="w-3.5 h-3.5 flex-shrink-0" />
          <span>Supervisor: <strong className="text-white">{project.supervisor}</strong></span>
        </div>

        {/* Short Description */}
        <p className="mt-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
          {project.description}
        </p>

        {/* Key Features Toggle */}
        {hasFeatures && (
          <div className="mt-3">
            <button
              type="button"
              onClick={() => setShowFeatures((prev) => !prev)}
              className="inline-flex items-center gap-1 text-xs font-mono text-brand-amber hover:text-amber-300 transition-colors"
            >
              <span>{showFeatures ? 'Hide Key Features' : 'View Key Features'}</span>
              {showFeatures ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
            {showFeatures && (
              <ul className="mt-2 space-y-1.5 text-xs text-slate-300 bg-space-900/60 border border-white/10 rounded-xl p-3">
                {project.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2">
                    <span className="text-brand-teal mt-0.5">•</span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {/* Group Members */}
        <div className="mt-4 pt-3 border-t border-white/5">
          <div className="flex items-center gap-1.5 text-[11px] font-mono text-slate-400 mb-1.5">
            <Users className="w-3.5 h-3.5 text-brand-amber" />
            <span>Team Members:</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {project.groupMembers.map((member) => (
              <span
                key={member}
                className="px-2.5 py-0.5 rounded-md bg-space-800/80 border border-white/10 text-[11px] font-mono text-slate-200"
              >
                {member}
              </span>
            ))}
          </div>
        </div>

        {/* Tech Stack Pills */}
        <div className="mt-4">
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-full bg-purple-950/50 border border-purple-500/25 text-[11px] font-mono text-purple-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Action Buttons: Website URL and Play Store */}
      {(hasWebsite || hasPlayStore) && (
        <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center gap-2.5">
          {hasWebsite && (
            <a
              href={project.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 min-w-[120px] py-2.5 px-3.5 rounded-xl font-mono text-xs font-semibold bg-space-800 hover:bg-space-700 text-white border border-white/15 hover:border-brand-teal/50 flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <ExternalLink className="w-3.5 h-3.5 text-brand-teal" />
              <span>Live System</span>
            </a>
          )}

          {hasPlayStore && (
            <a
              href={project.playStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 min-w-[120px] py-2.5 px-3.5 rounded-xl font-mono text-xs font-semibold bg-space-800 hover:bg-space-700 text-white border border-white/15 hover:border-brand-amber/50 flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 text-brand-amber fill-brand-amber" />
              <span>Play Store</span>
            </a>
          )}
        </div>
      )}
    </div>
  );
}

