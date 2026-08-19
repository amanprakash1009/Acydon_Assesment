import React from 'react';
import { Compass } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#191A1C] text-[#94A3B8] border-t border-[#33363D] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-[#33363D]">
          
          {/* Brand & Tagline */}
          <div className="flex flex-col items-center md:items-start space-y-2">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-xl bg-[#D95338] text-white flex items-center justify-center font-bold">
                <Compass className="w-4 h-4" />
              </div>
              <span className="font-display font-bold text-xl text-white tracking-wider">
                CAREEROS
              </span>
            </div>
            <p className="text-sm font-sans text-[#64748B]">
              "Your career deserves a command center."
            </p>
          </div>

          {/* Minimal Links */}
          <nav className="flex items-center space-x-8 text-xs font-mono text-[#CBD5E1]">
            <a href="#mission" className="hover:text-[#D95338] transition-colors">Mission</a>
            <a href="#career-map" className="hover:text-[#D95338] transition-colors">Career Map</a>
            <a href="#next-move" className="hover:text-[#D95338] transition-colors">Next Move</a>
            <a href="#features" className="hover:text-[#D95338] transition-colors">Features</a>
            <a href="#decisions" className="hover:text-[#D95338] transition-colors">Decisions</a>
          </nav>

        </div>

        {/* Footer Meta */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-[#64748B] gap-4">
          <div>
            CareerOS Frontend Challenge Submission · Acdyon Technologies
          </div>

          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>SYSTEM OPERATIONAL (v1.0)</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
