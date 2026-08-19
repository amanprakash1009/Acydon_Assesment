import React, { useState } from 'react';
import { Filter, CheckCircle2, PauseCircle, Archive, ArrowRight } from 'lucide-react';

export default function DecisionSection() {
  const [selectedCategory, setSelectedCategory] = useState('ALL');

  const decisions = [
    {
      category: 'DO NOW',
      color: 'border-emerald-500 bg-emerald-950/20 text-emerald-400',
      badgeBg: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
      icon: CheckCircle2,
      description: 'Active interviews & high-velocity opportunities that demand your immediate preparation and focus.',
      opportunities: [
        {
          title: 'Staff Frontend Architect',
          company: 'Vercel Ecosystem',
          comp: '$180,000 - $210,000',
          reason: 'Technical round in 2 days. High alignment with career goals.',
          status: 'PREPARATION IN PROGRESS'
        },
        {
          title: 'Senior React Systems Engineer',
          company: 'Scale AI',
          comp: '$195,000 + Equity',
          reason: 'Offer letter active. Requires equity schedule review.',
          status: 'OFFER DECISION PENDING'
        }
      ]
    },
    {
      category: 'WAIT',
      color: 'border-amber-500 bg-amber-950/20 text-amber-400',
      badgeBg: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
      icon: PauseCircle,
      description: 'Ball is in the company’s court. Automated reminders set so you don’t waste energy constantly checking.',
      opportunities: [
        {
          title: 'Product Engineer (UI)',
          company: 'Linear Team',
          comp: '$150,000 - $175,000',
          reason: 'Referral submitted. Scheduled automated follow-up ping for Friday.',
          status: 'AWAITING RECRUITER'
        }
      ]
    },
    {
      category: 'LET GO',
      color: 'border-[#64748B] bg-[#191A1C] text-[#94A3B8]',
      badgeBg: 'bg-[#222428] text-[#94A3B8] border-[#33363D]',
      icon: Archive,
      description: 'Low alignment, bad tech fit, or stagnant compensation. Archived to protect mental clarity.',
      opportunities: [
        {
          title: 'Full Stack Maintenance Engineer',
          company: 'Legacy Enterprise Corp',
          comp: '$110,000',
          reason: 'Role shifted to 80% PHP legacy maintenance. Declined with gratitude.',
          status: 'ARCHIVED WITH CLARITY'
        }
      ]
    }
  ];

  const visibleDecisions = selectedCategory === 'ALL'
    ? decisions
    : decisions.filter(d => d.category === selectedCategory);

  return (
    <section id="decisions" className="py-20 bg-[#EFECE6] border-y border-[#E3DDD4] relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#F7F5F0] border border-[#E3DDD4] text-xs font-mono text-[#191A1C] mb-3">
            <Filter className="w-3.5 h-3.5 text-[#D95338]" />
            <span>SECTION 06 — DECISION ARCHITECTURE</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#191A1C]">
            MORE THAN A TRACKER.
          </h2>

          <p className="mt-3 text-lg sm:text-xl font-display font-semibold text-[#D95338]">
            CareerOS helps you decide what deserves your attention next.
          </p>

          <p className="mt-2 text-sm sm:text-base text-[#4A4D55] font-sans">
            A job search fails when attention is split across 20 lukewarm applications. CareerOS enforces decision buckets so your energy goes to high-impact opportunities.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex p-1 rounded-xl bg-[#F7F5F0] border border-[#E3DDD4] text-xs font-mono">
            {['ALL', 'DO NOW', 'WAIT', 'LET GO'].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#191A1C] text-white shadow-sm'
                    : 'text-[#4A4D55] hover:text-[#191A1C]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* 3 Decision Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {visibleDecisions.map((bucket) => {
            const IconComponent = bucket.icon;
            return (
              <div
                key={bucket.category}
                className="bg-[#191A1C] rounded-2xl p-6 border border-[#33363D] shadow-card flex flex-col justify-between"
              >
                <div>
                  {/* Category Header Badge */}
                  <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#33363D]">
                    <div className="flex items-center space-x-2">
                      <IconComponent className="w-5 h-5 text-[#D95338]" />
                      <span className="font-display font-extrabold text-lg text-white tracking-wider">
                        {bucket.category}
                      </span>
                    </div>

                    <span className={`px-2.5 py-0.5 rounded-md text-[10px] font-mono border ${bucket.badgeBg}`}>
                      {bucket.opportunities.length} ROLES
                    </span>
                  </div>

                  <p className="text-xs text-[#94A3B8] font-sans mb-6">
                    {bucket.description}
                  </p>

                  {/* Opportunities List */}
                  <div className="space-y-4">
                    {bucket.opportunities.map((opp, idx) => (
                      <div
                        key={idx}
                        className="bg-[#222428] rounded-xl p-4 border border-[#33363D] hover:border-[#D95338] transition-all group"
                      >
                        <div className="flex justify-between items-start mb-1">
                          <h4 className="font-display font-bold text-white text-sm group-hover:text-[#D95338] transition-colors">
                            {opp.title}
                          </h4>
                          <span className="text-[10px] font-mono text-[#38BDF8]">
                            {opp.comp}
                          </span>
                        </div>

                        <div className="text-xs text-[#64748B] font-mono mb-2">
                          {opp.company}
                        </div>

                        <p className="text-xs text-[#CBD5E1] bg-[#191A1C] p-2.5 rounded-lg border border-[#33363D] font-sans">
                          "{opp.reason}"
                        </p>

                        <div className="mt-3 flex items-center justify-between text-[10px] font-mono text-[#D95338] font-semibold">
                          <span>{opp.status}</span>
                          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-[#33363D] text-[11px] font-mono text-[#64748B] text-center">
                  DECISION FRAMEWORK ACTIVE
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
