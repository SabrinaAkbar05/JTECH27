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
import ParticlesBackground from './components/ParticlesBackground';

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
    <div className="min-h-screen bg-[#0b0b1a] text-slate-100 relative selection:bg-brand-amber selection:text-black flex flex-col">
      <ScrollManager />

      {/* Interactive canvas starfield & neural network particles */}
      <ParticlesBackground />

      {/* Sticky Translucent Blur Header */}
      <Header onOpenSponsorModal={() => setSponsorModalOpen(true)} />

      {/* Page Routes */}
      <main className="flex-1">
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
          <Route
            path="/sponsors"
            element={<Sponsors onOpenSponsorModal={() => setSponsorModalOpen(true)} />}
          />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      {/* Connect With Us (Footer) */}
      <Footer onOpenSponsorModal={() => setSponsorModalOpen(true)} />

      {/* Floating Scroll to Top button with progress ring */}
      <ScrollToTop />

      {/* Sponsorship Form Modal */}
      <SponsorshipModal
        isOpen={sponsorModalOpen}
        onClose={() => setSponsorModalOpen(false)}
      />
    </div>
  );
}
