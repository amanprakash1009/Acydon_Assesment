import React, { useState } from 'react';
import { Compass, ChevronRight, X, Sparkles, Building2, Calendar, Target, ExternalLink } from 'lucide-react';

export default function CareerMap() {
  const [selectedOpportunity, setSelectedOpportunity] = useState(null);
  const [activeFilter, setActiveFilter] = useState('ALL');

  const opportunities = [
    {
      id: 'opp-1',
      title: 'Staff Frontend Architect',
      company: 'Vercel Ecosystem',
      stage: 'INTERVIEW',
      nextMove: 'Complete system-design & state telemetry prep',
      location: 'Remote · San Francisco',
      comp: '$180,000 - $210,000',
      velocity: 'HIGH',
      x: '54%',
      y: '30%',
      details: {
        recruiter: 'Sarah Jenkins (Engineering Lead)',
        lastActivity: '2 days ago (Passed Technical Round 1)',
        notes: 'Emphasize past experience with Vite plugins, custom AST parsers, and component performance budgeting.',
        actionRequired: 'Submit live system-design demo by Thursday.'
      }
    },
    {
      id: 'opp-2',
      title: 'Senior React Systems Engineer',
      company: 'Scale AI Platform',
      stage: 'OFFER',
      nextMove: 'Evaluate equity structure & compensation package',
      location: 'New York, NY (Hybrid)',
      comp: '$195,000 + 0.15% Equity',
      velocity: 'MAXIMUM',
      x: '85%',
      y: '50%',
      details: {
        recruiter: 'David Chen (VP of Eng)',
        lastActivity: 'Yesterday (Received Written Offer)',
        notes: 'Offer letter active for 5 days. Benchmark salary against tier 1 market data.',
        actionRequired: 'Schedule follow-up call with VP on equity vesting schedule.'
      }
    },
    {
      id: 'opp-3',
      title: 'Product Engineer (UI)',
      company: 'Linear Team',
      stage: 'APPLY',
      nextMove: 'Tailor portfolio case study on keyboard shortcuts',
      location: 'Remote · Worldwide',
      comp: '$150,000 - $175,000',
      velocity: 'MEDIUM',
      x: '30%',
      y: '65%',
      details: {
        recruiter: 'Inbound Portal',
        lastActivity: 'Applied 3 days ago',
        notes: 'Application submitted via referral link. High aesthetic standard required.',
        actionRequired: 'Send subtle follow-up DM to hiring manager.'
      }
    },
    {
      id: 'opp-4',
      title: 'Design Engineer',
      company: 'Figma Systems',
      stage: 'FOLLOW UP',
      nextMove: 'Send post-interview design system recap',
      location: 'San Francisco, CA',
      comp: '$170,000 - $190,000',
      velocity: 'HIGH',
      x: '70%',
      y: '75%',
      details: {
        recruiter: 'Maya Lin (Design Director)',
        lastActivity: 'Completed Panel Interview 4 days ago',
        notes: 'Panel went exceptionally well. Shared Figma token sync demo.',
        actionRequired: 'Send thank you note with token sync repo link.'
      }
    },
    {
      id: 'opp-5',
      title: 'Lead UI Systems Architect',
      company: 'Stripe Payments',
      stage: 'DISCOVER',
      nextMove: 'Audit tech stack & prepare warm intro request',
      location: 'Remote · US/Canada',
      comp: '$200,000 - $230,000',
      velocity: 'NEW',
      x: '14%',
      y: '35%',
      details: {
        recruiter: 'Sourcing Team',
        lastActivity: 'Added to command map today',
        notes: 'Target role for Q3. Shared connection identified in alumni network.',
        actionRequired: 'Reach out to Alex for mutual intro.'
      }
    }
  ];

  const filteredOpps = activeFilter === 'ALL' 
    ? opportunities 
    : opportunities.filter(o => o.stage === activeFilter);

  return (
    <section id="career-map" className="py-20 bg-[#F7F5F0] relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-6 border-b border-[#E3DDD4]">
          <div>
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#EFECE6] border border-[#E3DDD4] text-xs font-mono text-[#191A1C] mb-3">
              <Compass className="w-3.5 h-3.5 text-[#D95338]" />
              <span>SECTION 03 — SPATIAL CAREER MAP</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#191A1C]">
              THE CAREER MAP.
            </h2>
            <p className="mt-2 text-base text-[#4A4D55] max-w-xl font-sans">
              Every opportunity mapped spatially across discovery, application, interview, and offer nodes.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="mt-4 md:mt-0 flex flex-wrap items-center gap-1.5 font-mono text-xs">
            {['ALL', 'DISCOVER', 'APPLY', 'INTERVIEW', 'FOLLOW UP', 'OFFER'].map((stage) => (
              <button
                key={stage}
                onClick={() => setActiveFilter(stage)}
                className={`px-3.5 py-1.5 rounded-xl border transition-all ${
                  activeFilter === stage
                    ? 'bg-[#191A1C] text-white border-[#191A1C] shadow-sm'
                    : 'bg-[#EFECE6] text-[#4A4D55] border-[#E3DDD4] hover:bg-[#E3DDD4]'
                }`}
              >
                {stage}
              </button>
            ))}
          </div>
        </div>

        {/* DESKTOP SPATIAL MAP CANVAS (Hidden on Mobile <768px) */}
        <div className="hidden md:block relative w-full h-[520px] rounded-2xl bg-[#191A1C] text-white border border-[#33363D] p-6 shadow-card overflow-hidden">
          
          {/* Subtle Background Dots */}
          <div className="absolute inset-0 bg-dark-grid opacity-30 pointer-events-none" />

          {/* Stage Columns */}
          <div className="absolute inset-x-8 top-6 bottom-14 grid grid-cols-5 gap-4 pointer-events-none">
            {[
              { title: 'DISCOVER' },
              { title: 'APPLY' },
              { title: 'INTERVIEW' },
              { title: 'FOLLOW UP' },
              { title: 'OFFER' },
            ].map((col, idx) => (
              <div key={col.title} className="border-r border-[#33363D]/50 pr-2 flex flex-col justify-between">
                <div className="text-[11px] font-mono text-[#94A3B8]">
                  0{idx + 1} / {col.title}
                </div>
                <div className="text-[10px] font-mono text-[#64748B] text-right">
                  STAGE ZONE
                </div>
              </div>
            ))}
          </div>

          {/* Connected Vector Path */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
            <path
              d="M 140 180 L 320 330 L 560 150 L 730 390 L 890 260"
              stroke="#D95338"
              strokeWidth="2"
              strokeDasharray="5 5"
              opacity="0.5"
              fill="none"
            />
          </svg>

          {/* Opportunity Interactive Nodes */}
          {filteredOpps.map((opp) => {
            const isSelected = selectedOpportunity?.id === opp.id;
            return (
              <div
                key={opp.id}
                style={{ left: opp.x, top: opp.y }}
                className="absolute -translate-x-1/2 -translate-y-1/2 z-10 group"
              >
                <button
                  onClick={() => setSelectedOpportunity(opp)}
                  onMouseEnter={() => setSelectedOpportunity(opp)}
                  className={`relative flex items-center space-x-2.5 px-3.5 py-2 rounded-xl border text-xs font-mono transition-all duration-300 transform group-hover:scale-105 ${
                    isSelected
                      ? 'bg-[#D95338] text-white border-white shadow-rust-glow scale-105 z-20'
                      : 'bg-[#222428] text-slate-200 border-[#33363D] hover:border-[#D95338]'
                  }`}
                >
                  <span className={`w-2 h-2 rounded-full ${isSelected ? 'bg-white' : 'bg-[#D95338]'}`} />
                  <span className="font-display font-semibold">{opp.company}</span>
                  <span className="opacity-60">· {opp.stage}</span>
                </button>
              </div>
            );
          })}

          {/* Bottom Telemetry Legend */}
          <div className="absolute bottom-4 left-6 right-6 flex items-center justify-between text-xs font-mono text-[#94A3B8] border-t border-[#33363D] pt-3 z-10">
            <div className="flex items-center space-x-4">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#D95338]" />
                HOVER OR CLICK ANY OPPORTUNITY NODE TO INSPECT
              </span>
            </div>
            <span>* Demo product interface data. Illustrative representation.</span>
          </div>

        </div>

        {/* MOBILE VERTICAL JOURNEY TIMELINE (<768px Viewport Adapt) */}
        <div className="block md:hidden space-y-4">
          <div className="text-xs font-mono text-[#4A4D55] mb-2">
            MOBILE JOURNEY TIMELINE (390px RESPONSIVE ADAPT)
          </div>

          <div className="space-y-3">
            {filteredOpps.map((opp, idx) => (
              <div
                key={opp.id}
                onClick={() => setSelectedOpportunity(opp)}
                className={`p-4 rounded-xl border transition-all ${
                  selectedOpportunity?.id === opp.id
                    ? 'bg-[#191A1C] text-white border-[#D95338] shadow-card'
                    : 'bg-white text-[#191A1C] border-[#E3DDD4] hover:border-[#CEC5B7]'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="px-2.5 py-0.5 rounded-md text-[10px] font-mono bg-[#D95338]/10 text-[#D95338] border border-[#D95338]/30 font-bold">
                    STAGE 0{idx + 1}: {opp.stage}
                  </span>
                  <span className="text-[11px] font-mono text-[#64748B]">{opp.velocity} VELOCITY</span>
                </div>

                <h3 className="font-display text-base font-bold">{opp.title}</h3>
                <p className="text-xs text-[#64748B] font-sans mt-0.5">{opp.company} · {opp.location}</p>

                <div className="mt-3 pt-2 border-t border-[#E3DDD4]/60 flex items-center justify-between text-xs">
                  <span className="text-[#4A4D55] font-mono text-[11px]">
                    NEXT: {opp.nextMove}
                  </span>
                  <button className="text-[#D95338] font-display font-medium flex items-center gap-1">
                    <span>Inspect</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* SELECTED OPPORTUNITY DETAIL DRAWER / MODAL CARD */}
        {selectedOpportunity && (
          <div className="mt-6 bg-[#191A1C] text-white rounded-2xl p-6 border border-[#D95338]/40 shadow-card animate-fade-in relative">
            <button
              onClick={() => setSelectedOpportunity(null)}
              className="absolute top-4 right-4 p-1.5 rounded-lg bg-[#222428] text-[#94A3B8] hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center space-x-2 text-xs font-mono text-[#D95338] mb-1">
              <Sparkles className="w-4 h-4" />
              <span>ACTIVE MISSION TELEMETRY</span>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#33363D]">
              <div>
                <h3 className="font-display text-2xl font-bold text-white">
                  {selectedOpportunity.title}
                </h3>
                <p className="text-sm text-[#94A3B8] font-sans">
                  {selectedOpportunity.company} · {selectedOpportunity.location}
                </p>
              </div>

              <div className="flex items-center space-x-3">
                <span className="px-3 py-1 rounded-md bg-[#D95338] text-white text-xs font-mono font-bold">
                  STAGE: {selectedOpportunity.stage}
                </span>
                <span className="px-3 py-1 rounded-md bg-[#222428] text-[#38BDF8] border border-[#33363D] text-xs font-mono">
                  {selectedOpportunity.comp}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
              <div>
                <div className="text-xs font-mono text-[#94A3B8] uppercase mb-1">NEXT STRATEGIC MOVE</div>
                <p className="text-sm font-semibold text-white bg-[#222428] p-3 rounded-xl border border-[#33363D]">
                  "{selectedOpportunity.nextMove}"
                </p>
                <div className="mt-3 text-xs text-[#94A3B8] font-mono">
                  ACTION REQUIRED: <span className="text-[#38BDF8]">{selectedOpportunity.details.actionRequired}</span>
                </div>
              </div>

              <div>
                <div className="text-xs font-mono text-[#94A3B8] uppercase mb-1">STRATEGIC NOTES</div>
                <p className="text-xs text-[#CBD5E1] bg-[#222428] p-3 rounded-xl border border-[#33363D] font-sans">
                  {selectedOpportunity.details.notes}
                </p>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-[11px] font-mono text-[#64748B]">
                    CONTACT: {selectedOpportunity.details.recruiter}
                  </span>

                  <button className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-[#D95338] hover:bg-[#C2442B] text-white font-display font-medium text-xs transition-all">
                    <span>Open mission</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

          </div>
        )}

      </div>
    </section>
  );
}
