import React from 'react';
import { ArrowRight, Command } from 'lucide-react';

export default function FinalCTA({ onActivateMission }) {
  return (
    <section className="py-24 bg-[#F7F5F0] relative overflow-hidden text-center">
      
      {/* Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] bg-[#D95338]/8 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-8">
        
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-[#191A1C] text-[#D95338] text-xs font-mono font-semibold tracking-wider uppercase">
          <Command className="w-3.5 h-3.5" />
          <span>COMMAND CENTER READY</span>
        </div>

        <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold text-[#191A1C] tracking-tight leading-tight">
          YOUR NEXT MOVE<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#191A1C] via-[#D95338] to-[#C2442B]">
            IS WAITING.
          </span>
        </h2>

        <p className="text-lg sm:text-xl text-[#4A4D55] font-sans max-w-2xl mx-auto">
          Bring the scattered pieces of your job search into one clear mission.
        </p>

        <div className="pt-4 flex flex-col items-center justify-center space-y-4">
          <button
            onClick={onActivateMission}
            onMouseEnter={onActivateMission}
            className="group inline-flex items-center space-x-3 px-8 py-4 rounded-xl bg-[#191A1C] text-white hover:bg-[#D95338] text-base font-display font-bold shadow-soft hover:shadow-rust-glow transition-all duration-300 transform hover:-translate-y-0.5"
          >
            <span>Enter CareerOS</span>
            <ArrowRight className="w-5 h-5 text-[#D95338] group-hover:text-white group-hover:translate-x-1 transition-all" />
          </button>

          <p className="font-mono text-xs text-[#4A4D55] pt-2">
            No noise. No scattered spreadsheets. Just your next move.
          </p>
        </div>

      </div>
    </section>
  );
}
