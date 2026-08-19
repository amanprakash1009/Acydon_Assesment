import React from 'react';
import { Layers, Zap, TrendingUp, BookOpen, Compass } from 'lucide-react';

export default function FeatureShowcase() {
  return (
    <section id="features" className="py-20 bg-[#F7F5F0] relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#EFECE6] border border-[#E3DDD4] text-xs font-mono text-[#191A1C] mb-3">
            <Layers className="w-3.5 h-3.5 text-[#D95338]" />
            <span>SECTION 05 — EDITORIAL PRODUCT SHOWCASE</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#191A1C]">
            BUILT WITH PURPOSE.<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#191A1C] to-[#D95338]">
              DEMONSTRATED IN CODE.
            </span>
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#4A4D55] font-sans">
            Every module in CareerOS is designed to eliminate context-switching and provide actionable momentum.
          </p>
        </div>

        {/* 4 Feature Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* FEATURE 01: SEE THE WHOLE MISSION */}
          <div className="bg-[#191A1C] text-white rounded-2xl p-6 sm:p-8 border border-[#33363D] shadow-card flex flex-col justify-between group">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs text-[#D95338] tracking-wider uppercase font-bold">
                  FEATURE 01
                </span>
                <span className="p-2 rounded-lg bg-[#222428] text-[#D95338] border border-[#33363D]">
                  <Compass className="w-5 h-5" />
                </span>
              </div>

              <h3 className="font-display text-2xl font-bold mb-2 text-white">
                SEE THE WHOLE MISSION
              </h3>
              <p className="text-sm text-[#94A3B8] font-sans mb-6">
                Replace 10 browser tabs with one spatial career map. Track velocity, stage positioning, and next moves across your target pipeline.
              </p>
            </div>

            {/* Visual Demo 01 */}
            <div className="bg-[#222428] rounded-xl p-4 border border-[#33363D]">
              <div className="flex items-center justify-between text-[10px] font-mono text-[#94A3B8] mb-3 pb-2 border-b border-[#33363D]">
                <span>MINIATURE MISSION MAP</span>
                <span>5 ACTIVE NODES</span>
              </div>

              <div className="space-y-2">
                {[
                  { role: 'Staff Frontend Architect', company: 'Vercel', stage: 'INTERVIEW', color: 'bg-[#D95338]' },
                  { role: 'Senior React Engineer', company: 'Scale AI', stage: 'OFFER', color: 'bg-emerald-500' },
                  { role: 'Product Engineer (UI)', company: 'Linear', stage: 'APPLY', color: 'bg-sky-500' },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between p-2 rounded-lg bg-[#191A1C] border border-[#33363D] text-xs">
                    <div className="flex items-center space-x-2">
                      <span className={`w-2 h-2 rounded-full ${item.color}`} />
                      <span className="font-display font-semibold text-slate-200">{item.role}</span>
                      <span className="text-[#64748B]">({item.company})</span>
                    </div>
                    <span className="font-mono text-[10px] text-[#D95338]">{item.stage}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* FEATURE 02: KNOW YOUR NEXT MOVE */}
          <div className="bg-[#191A1C] text-white rounded-2xl p-6 sm:p-8 border border-[#33363D] shadow-card flex flex-col justify-between group">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs text-[#D95338] tracking-wider uppercase font-bold">
                  FEATURE 02
                </span>
                <span className="p-2 rounded-lg bg-[#222428] text-[#D95338] border border-[#33363D]">
                  <Zap className="w-5 h-5" />
                </span>
              </div>

              <h3 className="font-display text-2xl font-bold mb-2 text-white">
                KNOW YOUR NEXT MOVE
              </h3>
              <p className="text-sm text-[#94A3B8] font-sans mb-6">
                Never wonder what to do next. CareerOS dynamically computes high-leverage tasks based on upcoming interview dates and pending follow-ups.
              </p>
            </div>

            {/* Visual Demo 02 */}
            <div className="bg-[#222428] rounded-xl p-4 border border-[#33363D]">
              <div className="flex items-center justify-between text-[10px] font-mono text-[#D95338] mb-2 font-bold">
                <span>PRIORITY COMMAND #01</span>
                <span>AUTOMATED RECOMMENDATION</span>
              </div>
              <div className="p-3 rounded-lg bg-[#191A1C] border border-[#D95338]/40">
                <div className="text-xs font-mono text-[#38BDF8] mb-1">RECOMMENDED TASK</div>
                <div className="text-sm font-bold text-white">"Complete live system-design demo code"</div>
                <div className="mt-2 text-[11px] font-mono text-[#64748B] flex items-center justify-between">
                  <span>IMPACT: CRITICAL</span>
                  <span className="text-[#22C55E]">DUE TOMORROW</span>
                </div>
              </div>
            </div>
          </div>

          {/* FEATURE 03: KEEP EVERY OPPORTUNITY MOVING */}
          <div className="bg-[#191A1C] text-white rounded-2xl p-6 sm:p-8 border border-[#33363D] shadow-card flex flex-col justify-between group">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs text-[#D95338] tracking-wider uppercase font-bold">
                  FEATURE 03
                </span>
                <span className="p-2 rounded-lg bg-[#222428] text-[#D95338] border border-[#33363D]">
                  <TrendingUp className="w-5 h-5" />
                </span>
              </div>

              <h3 className="font-display text-2xl font-bold mb-2 text-white">
                KEEP EVERY OPPORTUNITY MOVING
              </h3>
              <p className="text-sm text-[#94A3B8] font-sans mb-6">
                Track application velocity and stagewise momentum to ensure no candidate opportunity goes cold or stalls silently.
              </p>
            </div>

            {/* Visual Demo 03 */}
            <div className="bg-[#222428] rounded-xl p-4 border border-[#33363D]">
              <div className="flex items-center justify-between text-[10px] font-mono text-[#94A3B8] mb-3">
                <span>PIPELINE VELOCITY INDEX</span>
                <span className="text-emerald-400 font-bold">92% MOMENTUM</span>
              </div>

              <div className="space-y-2">
                <div className="w-full bg-[#191A1C] rounded-full h-2.5 overflow-hidden border border-[#33363D]">
                  <div className="bg-gradient-to-r from-[#D95338] to-[#38BDF8] h-2.5 rounded-full w-[85%]" />
                </div>
                <div className="flex justify-between text-[10px] font-mono text-[#64748B]">
                  <span>DISCOVER (1)</span>
                  <span>APPLY (1)</span>
                  <span>INTERVIEW (2)</span>
                  <span>OFFER (1)</span>
                </div>
              </div>
            </div>
          </div>

          {/* FEATURE 04: PREPARE WITH CONTEXT */}
          <div className="bg-[#191A1C] text-white rounded-2xl p-6 sm:p-8 border border-[#33363D] shadow-card flex flex-col justify-between group">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs text-[#D95338] tracking-wider uppercase font-bold">
                  FEATURE 04
                </span>
                <span className="p-2 rounded-lg bg-[#222428] text-[#D95338] border border-[#33363D]">
                  <BookOpen className="w-5 h-5" />
                </span>
              </div>

              <h3 className="font-display text-2xl font-bold mb-2 text-white">
                PREPARE WITH CONTEXT
              </h3>
              <p className="text-sm text-[#94A3B8] font-sans mb-6">
                Access pinned recruiter notes, architectural trade-offs, and past interviewer feedback directly within the opportunity view.
              </p>
            </div>

            {/* Visual Demo 04 */}
            <div className="bg-[#222428] rounded-xl p-4 border border-[#33363D]">
              <div className="flex items-center justify-between text-[10px] font-mono text-[#38BDF8] mb-2">
                <span>PINNED CONTEXT / VERCEL ROLE</span>
                <span>3 NOTES ATTACHED</span>
              </div>

              <div className="p-3 rounded-lg bg-[#191A1C] border border-[#33363D] text-xs font-sans text-[#CBD5E1]">
                <div className="font-mono text-[10px] text-[#D95338] mb-1">KEY TECHNICAL FOCUS</div>
                "Emphasize React 19 server actions, micro-frontend bundler plugin hooks, and custom hydration metrics."
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
