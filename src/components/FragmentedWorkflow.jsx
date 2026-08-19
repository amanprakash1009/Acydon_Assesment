import React, { useState } from 'react';
import { 
  FileText, 
  Calendar as CalendarIcon, 
  Mail, 
  Layers, 
  Table, 
  Globe, 
  Bookmark, 
  StickyNote, 
  ArrowDown, 
  CheckCircle2, 
  Zap, 
  AlertCircle 
} from 'lucide-react';

export default function FragmentedWorkflow() {
  const [isUnified, setIsUnified] = useState(false);

  const fragmentedItems = [
    {
      id: 'linkedin',
      name: 'LinkedIn Tab',
      detail: '32 unread recruiter DMs & ghosted threads',
      icon: Globe,
      color: 'bg-blue-50/80 text-blue-700 border-blue-200',
    },
    {
      id: 'indeed',
      name: 'Indeed Tab',
      detail: '14 saved jobs with expired application links',
      icon: Bookmark,
      color: 'bg-amber-50/80 text-amber-700 border-amber-200',
    },
    {
      id: 'naukri',
      name: 'Naukri Tab',
      detail: 'Duplicate profile alerts & unwanted spam',
      icon: Layers,
      color: 'bg-sky-50/80 text-sky-700 border-sky-200',
    },
    {
      id: 'sheet',
      name: 'Google Sheet',
      detail: 'Rows of outdated status columns & dead links',
      icon: Table,
      color: 'bg-emerald-50/80 text-emerald-700 border-emerald-200',
    },
    {
      id: 'resume',
      name: 'Resume_v4_final.pdf',
      detail: 'Lost in local Downloads folder with zero edit history',
      icon: FileText,
      color: 'bg-orange-50/80 text-orange-700 border-orange-200',
    },
    {
      id: 'notes',
      name: 'Interview Notes',
      detail: 'Scattered Apple Notes & sticky pads',
      icon: StickyNote,
      color: 'bg-purple-50/80 text-purple-700 border-purple-200',
    },
    {
      id: 'calendar',
      name: 'Google Calendar',
      detail: 'Conflicting interview invites across 3 timezones',
      icon: CalendarIcon,
      color: 'bg-red-50/80 text-red-700 border-red-200',
    },
    {
      id: 'email',
      name: 'Email Inbox',
      detail: '40+ automated "application received" confirmations',
      icon: Mail,
      color: 'bg-rose-50/80 text-rose-700 border-rose-200',
    },
  ];

  return (
    <section className="py-20 bg-[#EFECE6] border-y border-[#E3DDD4] relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#F7F5F0] border border-[#E3DDD4] text-xs font-mono text-[#191A1C] mb-3">
            <AlertCircle className="w-3.5 h-3.5 text-[#D95338]" />
            <span>SECTION 02 — THE PROBLEM</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#191A1C]">
            THE OLD WAY IS FRAGMENTED.
          </h2>

          <p className="mt-4 text-base sm:text-lg text-[#4A4D55]">
            The modern job search forces candidates to jump across disjointed tabs, spreadsheets, and sticky notes. CareerOS consolidates the friction into one command view.
          </p>
        </div>

        {/* Interactive Convergence Demo Toggle */}
        <div className="flex justify-center mb-10">
          <button
            onClick={() => setIsUnified(!isUnified)}
            className="flex items-center space-x-3 px-6 py-3 rounded-xl bg-[#191A1C] text-white hover:bg-[#D95338] font-display font-medium text-sm transition-all shadow-soft"
          >
            <Zap className={`w-4 h-4 text-[#D95338] ${isUnified ? 'animate-pulse text-white' : ''}`} />
            <span>{isUnified ? 'Reset Fragmented View' : 'Unify Into CareerOS Stream →'}</span>
          </button>
        </div>

        {/* Fragmented Grid vs Unified View */}
        {!isUnified ? (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {fragmentedItems.map((item) => {
                const IconComponent = item.icon;
                return (
                  <div
                    key={item.id}
                    className={`p-4 rounded-xl border bg-white/90 shadow-sm hover:shadow-md transition-all transform hover:-translate-y-0.5 ${item.color}`}
                  >
                    <div className="flex items-center space-x-3 mb-2">
                      <div className="p-2 rounded-lg bg-white shadow-xs">
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <span className="font-display font-bold text-sm text-[#191A1C]">
                        {item.name}
                      </span>
                    </div>
                    <p className="text-xs text-[#4A4D55] font-sans">
                      {item.detail}
                    </p>
                  </div>
                );
              })}
            </div>

            <p className="text-center font-mono text-xs text-[#4A4D55] pt-2">
              * Workflow examples. Not actual third-party integrations.
            </p>
          </div>
        ) : (
          /* UNIFIED WORKSPACE STATE */
          <div className="bg-[#191A1C] text-white rounded-2xl p-6 sm:p-10 border border-[#33363D] shadow-card animate-fade-in relative">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-6 border-b border-[#33363D]">
              <div>
                <span className="font-mono text-xs text-[#D95338] uppercase tracking-wider">
                  CONVERGED WORKSPACE
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold mt-1 text-white">
                  One mission. One workspace.
                </h3>
              </div>
              <div className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-[#D95338]/15 border border-[#D95338]/40 text-[#D95338] font-mono text-xs font-semibold">
                <CheckCircle2 className="w-4 h-4" />
                <span>8 FRAGMENTED TOOLS UNIFIED</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
              <div className="p-4 rounded-xl bg-[#222428] border border-[#33363D]">
                <div className="font-mono text-xs text-[#38BDF8] mb-1">01 / OPPORTUNITIES</div>
                <div className="font-display font-bold text-white text-base">Unified Discover & Apply</div>
                <p className="text-xs text-[#94A3B8] mt-1">Single stream for roles across all platforms without switching tabs.</p>
              </div>

              <div className="p-4 rounded-xl bg-[#222428] border border-[#33363D]">
                <div className="font-mono text-xs text-[#D95338] mb-1">02 / CONTEXT</div>
                <div className="font-display font-bold text-white text-base">Notes & Preparation Context</div>
                <p className="text-xs text-[#94A3B8] mt-1">Every resume version and interview note pinned directly to the target role.</p>
              </div>

              <div className="p-4 rounded-xl bg-[#222428] border border-[#33363D]">
                <div className="font-mono text-xs text-emerald-400 mb-1">03 / MOMENTUM</div>
                <div className="font-display font-bold text-white text-base">Automated Next Move</div>
                <p className="text-xs text-[#94A3B8] mt-1">No missed follow-ups or dead links. Always know what requires action.</p>
              </div>
            </div>
          </div>
        )}

        {/* Visual Connector */}
        <div className="flex justify-center mt-12">
          <div className="flex items-center space-x-2 text-xs font-mono text-[#4A4D55] bg-[#F7F5F0] px-4 py-2 rounded-full border border-[#E3DDD4]">
            <span>TRANSITION TO COMMAND BOARD</span>
            <ArrowDown className="w-4 h-4 text-[#D95338] animate-bounce" />
          </div>
        </div>

      </div>
    </section>
  );
}
