import React, { useState } from 'react';
import { Target, Menu, X, ArrowRight, Compass } from 'lucide-react';

export default function Navbar({ onActivateMission, isMissionActive }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Mission', href: '#mission' },
    { name: 'Career Map', href: '#career-map' },
    { name: 'Next Move', href: '#next-move' },
    { name: 'Features', href: '#features' },
    { name: 'Decisions', href: '#decisions' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#F7F5F0]/90 backdrop-blur-md border-b border-[#E3DDD4] transition-all duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Logo Brandmark */}
          <a href="#" className="flex items-center space-x-3 group">
            <div className="w-9 h-9 rounded-xl bg-[#191A1C] text-[#D95338] flex items-center justify-center shadow-sm group-hover:bg-[#D95338] group-hover:text-white transition-colors duration-200">
              <Compass className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-lg tracking-wider text-[#191A1C] flex items-center gap-1.5">
                CAREEROS
                <span className="inline-block w-2 h-2 rounded-full bg-[#D95338]" />
              </span>
              <span className="font-mono text-[10px] text-[#4A4D55] tracking-wider uppercase -mt-1">
                Career Command Center
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-[#4A4D55] hover:text-[#191A1C] transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-[#D95338] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-left"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Right Action Button & Telemetry Indicator */}
          <div className="hidden md:flex items-center space-x-4">
            <div className="flex items-center space-x-2 px-3 py-1 rounded-full bg-[#EFECE6] border border-[#E3DDD4] text-xs font-mono text-[#4A4D55]">
              <span className={`w-2 h-2 rounded-full ${isMissionActive ? 'bg-emerald-500 animate-pulse' : 'bg-[#D95338]'}`} />
              <span>{isMissionActive ? 'Workspace: Active' : 'Workspace: Standby'}</span>
            </div>

            <button
              onClick={onActivateMission}
              onMouseEnter={onActivateMission}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#191A1C] text-white hover:bg-[#D95338] text-xs sm:text-sm font-medium font-display tracking-wide shadow-soft transition-all duration-200 transform hover:-translate-y-0.5"
            >
              <span>Enter CareerOS</span>
              <ArrowRight className="w-4 h-4 text-[#D95338] group-hover:text-white" />
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex md:hidden items-center space-x-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-[#EFECE6] text-[#191A1C] hover:bg-[#E3DDD4] transition-colors focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Navigation Drawer (390px responsive target) */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-[#E3DDD4] bg-[#F7F5F0] px-4 pt-3 pb-6 space-y-3 animate-fade-in shadow-lg">
          <div className="flex items-center justify-between pb-2 border-b border-[#E3DDD4]/60 text-xs font-mono text-[#4A4D55]">
            <span>STATUS: {isMissionActive ? 'WORKSPACE ACTIVE' : 'WORKSPACE READY'}</span>
          </div>
          
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-base font-medium text-[#191A1C] hover:bg-[#EFECE6] transition-colors"
            >
              {link.name}
            </a>
          ))}

          <div className="pt-2">
            <button
              onClick={() => {
                onActivateMission();
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#191A1C] text-white hover:bg-[#D95338] font-medium text-sm transition-all"
            >
              <span>Enter CareerOS →</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
