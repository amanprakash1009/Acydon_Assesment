import React from 'react';
import { ShieldCheck, Sparkles, CheckCircle2 } from 'lucide-react';

export default function HonestyBanner() {
  return (
    <section className="py-16 bg-[#F7F5F0] relative overflow-hidden">
      
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="bg-[#191A1C] text-white rounded-2xl p-8 sm:p-12 border border-[#33363D] shadow-card relative">
          
          {/* Subtle Ambient Top Line */}
          <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-emerald-500 via-[#D95338] to-sky-500 rounded-t-2xl" />

          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            
            <div className="space-y-4 max-w-2xl">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#222428] border border-[#33363D] text-xs font-mono text-emerald-400">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>SECTION 07 — TRANSPARENT DESIGN COMMITMENT</span>
              </div>

              <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight">
                HONEST BY DESIGN. NO FAKE PROOF.
              </h2>

              <p className="text-base text-[#CBD5E1] font-sans leading-relaxed">
                CareerOS is a concept designed to demonstrate a better way to manage the modern job search.
              </p>

              <p className="text-sm text-[#94A3B8] font-sans">
                You won't find fabricated testimonials, fake customer logos, "10,000+ active users" counters, or inflated success percentages here. We believe software should earn trust through utility and execution, not vanity metrics.
              </p>
            </div>

            {/* Checklist Box */}
            <div className="w-full md:w-auto shrink-0 bg-[#222428] p-6 rounded-xl border border-[#33363D] space-y-3 font-mono text-xs text-[#E2E8F0]">
              <div className="flex items-center space-x-2 text-[#22C55E]">
                <CheckCircle2 className="w-4 h-4" />
                <span>ZERO FABRICATED LOGOS</span>
              </div>
              <div className="flex items-center space-x-2 text-[#22C55E]">
                <CheckCircle2 className="w-4 h-4" />
                <span>ZERO FAKE REVIEWS</span>
              </div>
              <div className="flex items-center space-x-2 text-[#22C55E]">
                <CheckCircle2 className="w-4 h-4" />
                <span>ZERO ARTIFICIAL COUNTDOWNS</span>
              </div>
              <div className="flex items-center space-x-2 text-[#D95338]">
                <Sparkles className="w-4 h-4" />
                <span>100% PRODUCTION READY CODE</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
