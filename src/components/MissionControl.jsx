import React, { useState, useEffect } from 'react';
import { CheckCircle2, ChevronRight, Zap, Radio, Compass, ArrowUpRight, Layers } from 'lucide-react';

export default function MissionControl({ isMissionActive, onToggleMission }) {
  const [activeStage, setActiveStage] = useState(2); // 0: Discover, 1: Apply, 2: Interview, 3: Offer
  const [activeTaskIndex, setActiveTaskIndex] = useState(0);

  const stages = [
    { id: 'discover', label: 'DISCOVER' },
    { id: 'apply', label: 'APPLY' },
    { id: 'interview', label: 'INTERVIEW' },
    { id: 'offer', label: 'OFFER' },
  ];

  const tasks = [
    'Prepare system-design answers',
    'Review React concurrency & performance metrics',
    'Audit past architecture case study highlights'
  ];

  // Cycle stage progression when active
  useEffect(() => {
    if (isMissionActive) {
      const interval = setInterval(() => {
        setActiveStage((prev) => (prev + 1) % 4);
      }, 2400);
      return () => clearInterval(interval);
    }
  }, [isMissionActive]);

  return (
    <div className="relative w-full rounded-2xl bg-[#191A1C] text-white p-5 sm:p-7 shadow-card border border-[#33363D] overflow-hidden group">
      
      {/* Background Soft Glow */}
      <div 
        className={`absolute -top-24 -right-24 w-64 h-64 rounded-full bg-[#D95338]/15 blur-3xl transition-opacity duration-700 pointer-events-none ${
          isMissionActive ? 'opacity-100 scale-110' : 'opacity-40'
        }`} 
      />

      {/* Top Header Controls */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-[#33363D]">
        <div className="flex items-center space-x-2.5">
          <div className="w-2.5 h-2.5 rounded-full bg-[#D95338]" />
          <span className="font-mono text-xs font-semibold tracking-wider text-[#94A3B8] uppercase">
            CAREEROS / MISSION CONTROL
          </span>
        </div>

        <button
          onClick={onToggleMission}
          className={`flex items-center space-x-2 px-3 py-1 rounded-full border text-xs font-mono transition-all duration-300 ${
            isMissionActive 
              ? 'bg-[#D95338]/15 border-[#D95338] text-[#D95338]'
              : 'bg-[#222428] border-[#33363D] text-[#94A3B8] hover:border-[#64748B]'
          }`}
        >
          <Radio className={`w-3.5 h-3.5 ${isMissionActive ? 'animate-spin text-[#D95338]' : ''}`} />
          <span className="font-semibold">{isMissionActive ? 'MISSION ACTIVE' : 'MISSION STANDBY'}</span>
        </button>
      </div>

      {/* Current Mission Card */}
      <div className="relative z-10 bg-[#222428] rounded-xl p-4 sm:p-5 border border-[#33363D] mb-5">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center space-x-2 text-xs font-mono text-[#D95338] mb-1">
              <Compass className="w-3.5 h-3.5" />
              <span>CURRENT TARGET MISSION</span>
            </div>
            <h3 className="font-display text-lg sm:text-xl font-bold text-white tracking-tight">
              Frontend Engineer
            </h3>
            <p className="text-xs text-[#94A3B8] font-sans mt-0.5">
              Acme Tech Platform · Target: $160K - $185K
            </p>
          </div>
          <div className="px-2.5 py-1 rounded bg-[#191A1C] text-[11px] font-mono text-[#38BDF8] border border-[#33363D]">
            STAGE 03 / 04
          </div>
        </div>

        {/* Node Pipeline Visualizer */}
        <div className="mt-6 mb-2 relative">
          {/* Connecting Line background */}
          <div className="absolute top-1/2 left-4 right-4 h-0.5 bg-[#33363D] -translate-y-1/2 z-0" />
          
          {/* Active Progress Line */}
          <div 
            className="absolute top-1/2 left-4 h-0.5 bg-gradient-to-r from-[#D95338] to-[#38BDF8] -translate-y-1/2 z-0 transition-all duration-500"
            style={{ width: `${(activeStage / 3) * 88}%` }}
          />

          {/* Node Items */}
          <div className="relative z-10 flex items-center justify-between">
            {stages.map((st, idx) => {
              const isCurrent = idx === activeStage;
              const isPassed = idx < activeStage;

              return (
                <button
                  key={st.id}
                  onClick={() => setActiveStage(idx)}
                  className="flex flex-col items-center group focus:outline-none"
                >
                  <div 
                    className={`w-8 h-8 rounded-full flex items-center justify-center font-mono text-xs transition-all duration-300 ${
                      isCurrent 
                        ? 'bg-[#D95338] text-white ring-4 ring-[#D95338]/25 scale-105'
                        : isPassed 
                          ? 'bg-[#22C55E] text-white' 
                          : 'bg-[#191A1C] text-[#64748B] border border-[#33363D] group-hover:border-[#D95338]'
                    }`}
                  >
                    {isPassed ? (
                      <CheckCircle2 className="w-4 h-4" />
                    ) : (
                      <span>0{idx + 1}</span>
                    )}
                  </div>
                  
                  <span className={`text-[10px] font-mono mt-2 tracking-wider uppercase transition-colors ${
                    isCurrent ? 'text-[#D95338] font-bold' : isPassed ? 'text-[#E2E8F0]' : 'text-[#64748B]'
                  }`}>
                    {st.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Next Move Callout Box */}
      <div className="relative z-10 bg-[#222428] rounded-xl p-4 border border-[#33363D]">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center space-x-2 text-xs font-mono text-[#D95338]">
            <Zap className="w-4 h-4 fill-[#D95338]/20 text-[#D95338]" />
            <span className="font-bold tracking-wider">NEXT STRATEGIC MOVE</span>
          </div>
          <span className="text-[10px] font-mono text-[#94A3B8] bg-[#191A1C] px-2 py-0.5 rounded border border-[#33363D]">
            HIGH PRIORITY
          </span>
        </div>

        <p className="text-sm font-semibold text-white mb-3">
          {tasks[activeTaskIndex]}
        </p>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#33363D]">
          <button 
            onClick={() => setActiveTaskIndex((prev) => (prev + 1) % tasks.length)}
            className="text-xs font-mono text-[#94A3B8] hover:text-white transition-colors"
          >
            Switch task ({activeTaskIndex + 1}/{tasks.length}) →
          </button>

          <button 
            onClick={onToggleMission}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-[#D95338] text-white hover:bg-[#C2442B] text-xs font-display font-medium transition-all"
          >
            <span>Open preparation</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Footer Telemetry */}
      <div className="relative z-10 mt-4 flex items-center justify-between text-[11px] font-mono text-[#94A3B8]">
        <span className="flex items-center gap-1.5">
          <Layers className="w-3.5 h-3.5 text-[#D95338]" />
          5 Active Applications in Pipeline
        </span>
        <span>Status: Clear Momentum</span>
      </div>

    </div>
  );
}
