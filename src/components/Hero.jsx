import React from 'react';
import { ArrowRight, Compass, Command } from 'lucide-react';
import MissionControl from './MissionControl';

export default function Hero({ isMissionActive, onActivateMission, onToggleMission }) {
  return (
    <section id="mission" className="relative pt-12 pb-20 md:pt-20 md:pb-28 overflow-hidden bg-[#F7F5F0]">
      
      {/* Background Radial Warm Glow */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#D95338]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Concept Pill */}
        <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-[#EFECE6] border border-[#E3DDD4] text-xs font-mono text-[#191A1C] mb-8">
          <Command className="w-3.5 h-3.5 text-[#D95338]" />
          <span className="font-semibold tracking-wide uppercase">CAREER COMMAND CENTER</span>
          <span className="text-[#94A3B8]">|</span>
          <span className="text-[#4A4D55]">v1.0 Production Architecture</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* LEFT: Editorial Headline & CTAs (7 columns) */}
          <div className="lg:col-span-7 space-y-8">
            
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-[#191A1C] leading-[1.05]">
              STOP CHASING JOBS.<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#191A1C] via-[#D95338] to-[#C2442B]">
                START NAVIGATING
              </span><br />
              YOUR CAREER.
            </h1>

            <p className="text-lg sm:text-xl text-[#4A4D55] font-sans font-normal max-w-2xl leading-relaxed">
              One command center for the opportunities, applications, interviews and decisions that move your career forward.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 pt-2">
              <button
                onClick={onActivateMission}
                onMouseEnter={onActivateMission}
                className="group relative inline-flex items-center justify-center space-x-3 px-8 py-4 rounded-xl bg-[#191A1C] text-white hover:bg-[#D95338] text-base font-display font-semibold shadow-soft hover:shadow-rust-glow transition-all duration-300 transform hover:-translate-y-0.5"
              >
                <span>Enter CareerOS</span>
                <ArrowRight className="w-5 h-5 text-[#D95338] group-hover:text-white group-hover:translate-x-1 transition-all" />
              </button>

              <a
                href="#career-map"
                className="inline-flex items-center justify-center space-x-2 px-6 py-4 rounded-xl bg-[#EFECE6] hover:bg-[#E3DDD4] text-[#191A1C] text-base font-display font-medium border border-[#E3DDD4] transition-all"
              >
                <Compass className="w-4 h-4 text-[#4A4D55]" />
                <span>Explore command map</span>
              </a>
            </div>

            {/* Micro Feature Indicators */}
            <div className="pt-6 border-t border-[#E3DDD4] grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
              <div>
                <div className="font-mono text-xs text-[#4A4D55] uppercase tracking-wider">STRUCTURE</div>
                <div className="font-display font-bold text-sm text-[#191A1C] mt-0.5">Single Visual Board</div>
              </div>
              <div>
                <div className="font-mono text-xs text-[#4A4D55] uppercase tracking-wider">FOCUS</div>
                <div className="font-display font-bold text-sm text-[#191A1C] mt-0.5">Prioritized Next Moves</div>
              </div>
              <div>
                <div className="font-mono text-xs text-[#4A4D55] uppercase tracking-wider">HONESTY</div>
                <div className="font-display font-bold text-sm text-[#191A1C] mt-0.5">Zero Noise / Fake Stats</div>
              </div>
            </div>

          </div>

          {/* RIGHT: Interactive Mission Control Preview (5 columns) */}
          <div className="lg:col-span-5 w-full">
            <div className="relative">
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-[#D95338]/20 to-[#191A1C]/10 blur-sm pointer-events-none" />
              
              <MissionControl 
                isMissionActive={isMissionActive} 
                onToggleMission={onToggleMission} 
              />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
