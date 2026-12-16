import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const exploreCards = [
  {
    title: 'Our Team',
    description: 'Meet the student executive leadership organizing JTECH 2027.',
    to: '/team',
  },
  {
    title: 'Sponsors & Partners',
    description: 'View 2026 sponsors and submit a sponsor or partner inquiry with the official proposal.',
    to: '/sponsors',
  },
  {
    title: 'Gallery',
    description: 'Browse JTECH 2026 kickoff moments, distinguished guests, and industry booths.',
    to: '/gallery',
  },
  {
    title: 'Projects',
    description: 'Explore Final Year Projects developed by Computer Science and Software Engineering teams.',
    to: '/projects',
  },
  {
    title: 'Testimonials',
    description: 'Read industry leader endorsements and partner university collaborations.',
    to: '/testimonials',
  },
];

export default function ExploreSection() {
  return (
    <section className="py-14 sm:py-16 bg-[#f8fafc]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-900">
            Explore JTECH 2027
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600">
            Navigate directly to any section of the showcase.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {exploreCards.map((card) => (
            <Link
              key={card.to}
              to={card.to}
              className="card-surface card-surface-hover rounded-xl p-6 flex flex-col justify-between group"
            >
              <div>
                <h3 className="font-display font-bold text-lg text-slate-900 group-hover:text-brand-plum transition-colors">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {card.description}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-slate-100 flex items-center gap-1.5 text-sm font-semibold text-brand-plum">
                <span>Open Page</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
