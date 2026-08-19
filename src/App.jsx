import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FragmentedWorkflow from './components/FragmentedWorkflow';
import CareerMap from './components/CareerMap';
import NextMove from './components/NextMove';
import FeatureShowcase from './components/FeatureShowcase';
import DecisionSection from './components/DecisionSection';
import HonestyBanner from './components/HonestyBanner';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import EasterEgg from './components/EasterEgg';

export default function App() {
  const [isMissionActive, setIsMissionActive] = useState(false);

  const handleActivateMission = () => {
    setIsMissionActive(true);
  };

  const handleToggleMission = () => {
    setIsMissionActive((prev) => !prev);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#121316] selection:bg-[#F97316] selection:text-white font-sans antialiased overflow-x-hidden">
      {/* Top Navbar */}
      <Navbar 
        onActivateMission={handleActivateMission} 
        isMissionActive={isMissionActive} 
      />

      {/* Main Content Sections */}
      <main>
        {/* Hero Section with Interactive Mission Control Preview */}
        <Hero 
          isMissionActive={isMissionActive}
          onActivateMission={handleActivateMission}
          onToggleMission={handleToggleMission}
        />

        {/* Section 2: The Problem (Fragmented Workflow -> Unified Stream) */}
        <FragmentedWorkflow />

        {/* Section 3: The Career Map (Spatial Connected Pipeline) */}
        <CareerMap />

        {/* Section 4: Next Move (Predictive Action Engine) */}
        <NextMove />

        {/* Section 5: Editorial Feature Demonstrations */}
        <FeatureShowcase />

        {/* Section 6: Designed for Decisions (DO NOW, WAIT, LET GO) */}
        <DecisionSection />

        {/* Section 7: Honest Design Commitment */}
        <HonestyBanner />

        {/* Final CTA Section */}
        <FinalCTA onActivateMission={handleActivateMission} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Easter Egg Listener (Konami Code: ↑ ↑ ↓ ↓ ← → ← →) */}
      <EasterEgg />
    </div>
  );
}
