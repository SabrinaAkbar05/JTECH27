import React, { useState } from 'react';
import { ExternalLink, Play, UserCheck, Users, ChevronDown, ChevronUp } from 'lucide-react';

export default function ProjectCard({ project }) {
  const [showFeatures, setShowFeatures] = useState(false);
  const hasWebsite = Boolean(project.websiteUrl && project.websiteUrl.trim());
  const hasPlayStore = Boolean(project.playStoreUrl && project.playStoreUrl.trim());
  const hasFeatures = Array.isArray(project.features) && project.features.length > 0;

  return (
    <div className="exhibition-card exhibition-card-hover rounded-2xl p-6 flex flex-col justify-between">
      <div>
        {/* Project Logo Box (from public/PROJECT LOGOS) */}
        <div className="flex items-center gap-3.5 mb-4">
          {project.logo ? (
            <div className="w-16 h-16 rounded-xl bg-white p-2 flex items-center justify-center flex-shrink-0 shadow-md">
              <img
                src={project.logo}
                alt={`${project.title} Logo`}
                loading="lazy"
                className="w-full h-full object-contain"
              />
            </div>
          ) : (
            <div className="w-16 h-16 rounded-xl bg-white/[0.08] border border-white/15 flex items-center justify-center flex-shrink-0">
              <span className="font-display font-extrabold text-lg text-brand-amber">
                {project.title
                  .split(/\s+/)
                  .slice(0, 2)
                  .map((w) => w[0])
                  .join('')
                  .toUpperCase()}
              </span>
            </div>
          )}

          <div className="min-w-0">
            <span className="inline-block px-2.5 py-0.5 rounded-md bg-white/[0.08] border border-white/15 text-brand-teal text-[11px] font-semibold mb-1">
              {project.category}
            </span>
            <h3 className="font-display font-bold text-lg sm:text-xl text-white leading-snug">
              {project.title}
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-300">
          <UserCheck className="w-3.5 h-3.5 text-brand-amber flex-shrink-0" />
          <span>
            Supervisor: <strong className="text-white">{project.supervisor}</strong>
          </span>
        </div>

        <p className="mt-3 text-sm text-slate-300 leading-relaxed">
          {project.description}
        </p>

        {hasFeatures && (
          <div className="mt-3">
            <button
              type="button"
              onClick={() => setShowFeatures((prev) => !prev)}
              className="inline-flex items-center gap-1 text-xs font-semibold text-brand-amber hover:text-amber-300 transition-colors cursor-pointer"
            >
              <span>{showFeatures ? 'Hide Key Features' : 'View Key Features'}</span>
              {showFeatures ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
            {showFeatures && (
              <ul className="mt-2 space-y-1.5 text-xs text-slate-200 bg-black/30 border border-white/10 rounded-xl p-3">
                {project.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2">
                    <span className="text-brand-amber font-bold mt-0.5">•</span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        <div className="mt-4 pt-3 border-t border-white/10">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 mb-1.5">
            <Users className="w-3.5 h-3.5 text-brand-amber" />
            <span>Team Members</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {project.groupMembers.map((member) => (
              <span
                key={member}
                className="px-2.5 py-0.5 rounded-md bg-white/[0.06] border border-white/10 text-xs font-medium text-slate-200"
              >
                {member}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-4">
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-full bg-fuchsia-950/50 border border-fuchsia-400/20 text-xs font-medium text-fuchsia-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      {(hasWebsite || hasPlayStore) && (
        <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center gap-2.5">
          {hasWebsite && (
            <a
              href={project.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 min-w-[120px] py-2.5 px-3.5 rounded-xl text-xs font-bold bg-brand-amber hover:bg-brand-amber-hover text-slate-950 flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Live System</span>
            </a>
          )}

          {hasPlayStore && (
            <a
              href={project.playStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 min-w-[120px] py-2.5 px-3.5 rounded-xl text-xs font-semibold bg-white/[0.08] hover:bg-white/[0.15] text-white border border-white/15 flex items-center justify-center gap-2 transition-colors cursor-pointer"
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
