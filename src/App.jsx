import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import ExploreSection from './components/ExploreSection';
import Team from './components/Team';
import Sponsors from './components/Sponsors';
import SponsorshipModal from './components/SponsorshipModal';
import Gallery from './components/Gallery';
import Projects from './components/Projects';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import StarfieldBackground from './components/StarfieldBackground';

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

export default function App() {
  const [sponsorModalOpen, setSponsorModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-transparent text-slate-100 relative selection:bg-brand-amber selection:text-slate-950 flex flex-col">
      <ScrollManager />

      <StarfieldBackground />

      <Header onOpenSponsorModal={() => setSponsorModalOpen(true)} />

      <main className="flex-1 relative z-10">
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Hero onOpenSponsorModal={() => setSponsorModalOpen(true)} />
                <ExploreSection />
              </>
            }
          />
          <Route path="/team" element={<Team />} />
          <Route path="/sponsors" element={<Sponsors />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer onOpenSponsorModal={() => setSponsorModalOpen(true)} />

      <ScrollToTop />

      <SponsorshipModal
        isOpen={sponsorModalOpen}
        onClose={() => setSponsorModalOpen(false)}
      />
    </div>
  );
}
