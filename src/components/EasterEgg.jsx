import React, { useState, useEffect } from 'react';
import { Terminal, ShieldCheck, X, Zap } from 'lucide-react';

const KONAMI_CODE = [
  'ArrowUp', 'ArrowUp', 
  'ArrowDown', 'ArrowDown', 
  'ArrowLeft', 'ArrowRight', 
  'ArrowLeft', 'ArrowRight'
];

export default function EasterEgg() {
  const [inputSequence, setInputSequence] = useState([]);
  const [isOverrideActive, setIsOverrideActive] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      const nextSequence = [...inputSequence, e.key].slice(-KONAMI_CODE.length);
      setInputSequence(nextSequence);

      if (nextSequence.join(',') === KONAMI_CODE.join(',')) {
        setIsOverrideActive(true);
        setInputSequence([]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [inputSequence]);

  if (!isOverrideActive) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-lg rounded-2xl bg-[#191A1C] text-white border border-[#D95338]/50 p-6 shadow-card font-sans">
        
        {/* Header Bar */}
        <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#33363D] text-xs font-mono">
          <div className="flex items-center space-x-2 text-[#D95338]">
            <Terminal className="w-4 h-4" />
            <span className="font-bold tracking-wider uppercase">
              DEVELOPER OVERRIDE UNLOCKED
            </span>
          </div>

          <button
            onClick={() => setIsOverrideActive(false)}
            className="p-1.5 rounded-lg bg-[#222428] text-[#94A3B8] hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="space-y-4 text-xs">
          <div className="flex items-center space-x-2 text-[#D95338]">
            <ShieldCheck className="w-5 h-5 shrink-0" />
            <span className="font-bold text-sm font-display">KONAMI CODE DETECTED</span>
          </div>

          <p className="text-slate-300 font-sans text-sm leading-relaxed">
            Nice find! You triggered the easter egg. All target role nodes have been set to maximum momentum mode.
          </p>

          <div className="p-3 bg-[#222428] rounded-xl border border-[#33363D] space-y-1 font-mono text-[11px]">
            <div className="text-slate-400">&gt; STATUS: DEVELOPER_MODE_ACTIVE</div>
            <div className="text-slate-400">&gt; RECRUITER_GHOSTING: DISABLED</div>
            <div className="text-slate-400">&gt; PREPARATION_CONFIDENCE: 100%</div>
            <div className="text-[#D95338] font-bold">&gt; CAREER_VELOCITY: UNSTOPPABLE</div>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              onClick={() => setIsOverrideActive(false)}
              className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-[#D95338] text-white font-bold text-xs hover:bg-[#C2442B] transition-colors"
            >
              <Zap className="w-3.5 h-3.5" />
              <span>RETURN TO WORKSPACE</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
