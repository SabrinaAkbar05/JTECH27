import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Team from './components/Team';
import Sponsors from './components/Sponsors';
import SponsorshipModal from './components/SponsorshipModal';
import Gallery from './components/Gallery';
import Projects from './components/Projects';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import ParticlesBackground from './components/ParticlesBackground';

export default function App() {
  const [sponsorModalOpen, setSponsorModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0b0b1a] text-slate-100 relative selection:bg-brand-amber selection:text-black">
      {/* Interactive canvas starfield & neural network particles */}
      <ParticlesBackground />

      {/* Sticky Translucent Blur Header */}
      <Header onOpenSponsorModal={() => setSponsorModalOpen(true)} />

      {/* Main Content Sections (exact required order) */}
      <main>
        {/* 1. HOME */}
        <Hero onOpenSponsorModal={() => setSponsorModalOpen(true)} />

        {/* 2. OUR TEAM */}
        <Team />

        {/* 3. SPONSORS & PARTNERS */}
        <Sponsors onOpenSponsorModal={() => setSponsorModalOpen(true)} />

        {/* 4. GALLERY */}
        <Gallery />

        {/* 5. PROJECTS / TECHNOLOGY HIGHLIGHTS */}
        <Projects />

        {/* 6. TESTIMONIALS & ACADEMIA */}
        <Testimonials />
      </main>

      {/* 7. CONNECT WITH US (Footer) */}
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
