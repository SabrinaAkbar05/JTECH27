import React from 'react';
import { Link } from 'react-router-dom';
import { Users, Handshake, Camera, Cpu, MessageSquareQuote, ArrowRight } from 'lucide-react';

const exploreCards = [
  {
    title: 'Executive Team',
    description: 'Meet the student executive leadership driving JTECH\'27 at JUW.',
    to: '/team',
    icon: Users,
    accent: 'from-brand-purple to-brand-magenta',
    badge: 'Leadership',
  },
  {
    title: 'Sponsors & Partners',
    description: 'Explore our corporate alliances, banking partners, and community supporters.',
    to: '/sponsors',
    icon: Handshake,
    accent: 'from-brand-amber to-amber-500',
    badge: '16+ Partners',
  },
  {
    title: 'Photo Gallery',
    description: 'Relive highlights from the grand launch, project expos, and tech zones.',
    to: '/gallery',
    icon: Camera,
    accent: 'from-brand-teal to-cyan-500',
    badge: 'JTECH\'26 Archive',
  },
  {
    title: 'Featured Projects',
    description: 'Discover Final Year Projects across AI, IoT, Healthcare, and FinTech.',
    to: '/projects',
    icon: Cpu,
    accent: 'from-brand-magenta to-purple-500',
    badge: 'Tech Showcase',
  },
  {
    title: 'Testimonials & Academia',
    description: 'Read industry leader endorsements and our partner university consortium.',
    to: '/testimonials',
    icon: MessageSquareQuote,
    accent: 'from-brand-amber to-brand-magenta',
    badge: 'Endorsements',
  },
];

export default function ExploreSection() {
  return (
    <section className="py-14 sm:py-20 relative overflow-hidden bg-space-950/60 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="font-orbitron font-bold text-2xl sm:text-3xl text-white">
            Explore <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-amber to-brand-teal">JTECH'27</span>
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-slate-400 font-sans">
            Jump directly to any section of the showcase.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {exploreCards.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.to}
                to={card.to}
                className="glass-panel glass-panel-hover rounded-2xl p-5 flex flex-col justify-between group border border-white/10 hover:border-brand-amber/40"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${card.accent} p-2.5 text-white shadow-lg`}>
                      <Icon className="w-full h-full" />
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-space-800/80 border border-white/10 text-[10px] font-mono text-brand-teal">
                      {card.badge}
                    </span>
                  </div>
                  <h3 className="font-orbitron font-bold text-base sm:text-lg text-white group-hover:text-brand-amber transition-colors">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {card.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-white/10 flex items-center gap-1.5 text-xs font-mono text-brand-amber">
                  <span>View Page</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
