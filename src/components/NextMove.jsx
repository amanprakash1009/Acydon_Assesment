import React, { useState } from 'react';
import { Zap, CheckSquare, Square, Clock, ArrowRight, ShieldCheck, HelpCircle } from 'lucide-react';

export default function NextMove() {
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Review JavaScript Event Loop & Microtask Queue execution', completed: false, tag: 'CORE JS' },
    { id: 2, text: 'Practice system-design trade-offs for real-time telemetry streaming', completed: false, tag: 'SYSTEM DESIGN' },
    { id: 3, text: 'Audit past performance optimization case study metrics', completed: true, tag: 'PORTFOLIO' },
  ]);

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const completedCount = tasks.filter(t => t.completed).length;

  return (
    <section id="next-move" className="py-20 bg-[#EFECE6] border-y border-[#E3DDD4] relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* LEFT: Conceptual Philosophy (5 columns) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#F7F5F0] border border-[#E3DDD4] text-xs font-mono text-[#191A1C]">
              <Zap className="w-3.5 h-3.5 text-[#D95338]" />
              <span>SECTION 04 — INTELLIGENT VELOCITY</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#191A1C] leading-tight">
              THE PRODUCT THAT THINKS AHEAD.
            </h2>

            <blockquote className="font-display text-xl text-[#D95338] font-semibold italic border-l-4 border-[#D95338] pl-4 py-1">
              "The product should always tell you what matters next."
            </blockquote>

            <p className="text-base text-[#4A4D55] font-sans leading-relaxed">
              Ordinary application trackers act as passive databases. CareerOS actively analyzes upcoming interviews, follow-up deadlines, and candidate commitments to serve your single highest-leverage action.
            </p>

            <div className="pt-2 flex items-center space-x-3 text-xs font-mono text-[#4A4D55]">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Zero guesswork · Contextual priority engine</span>
            </div>
          </div>

          {/* RIGHT: Interactive "YOUR NEXT MOVE" Command Card (7 columns) */}
          <div className="lg:col-span-7">
            <div className="bg-[#191A1C] text-white rounded-2xl p-6 sm:p-8 border border-[#33363D] shadow-card relative overflow-hidden">
              
              {/* Top Accent Line */}
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#D95338] via-[#C2442B] to-[#38BDF8]" />

              <div className="flex flex-wrap items-center justify-between gap-2 pb-5 mb-6 border-b border-[#33363D]">
                <div className="flex items-center space-x-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#D95338] animate-pulse" />
                  <span className="font-mono text-xs font-bold tracking-wider text-[#D95338] uppercase">
                    YOUR NEXT MOVE
                  </span>
                </div>

                <div className="flex items-center space-x-2 text-xs font-mono text-[#94A3B8] bg-[#222428] px-3 py-1 rounded-md border border-[#33363D]">
                  <Clock className="w-3.5 h-3.5 text-[#38BDF8]" />
                  <span>DUE IN 48 HOURS</span>
                </div>
              </div>

              {/* Main Headline Action Statement */}
              <div className="mb-6">
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-2">
                  <span className="text-[#D95338]">→</span> Prepare for technical interview
                </h3>
                <div className="mt-1 text-xs font-mono text-[#38BDF8]">
                  TARGET MISSION: Staff Frontend Architect @ Vercel Ecosystem
                </div>
              </div>

              {/* WHY NOW? Context Callout */}
              <div className="bg-[#222428] rounded-xl p-4 border border-[#33363D] mb-6">
                <div className="flex items-center space-x-2 text-xs font-mono text-[#D95338] font-bold mb-1">
                  <HelpCircle className="w-3.5 h-3.5" />
                  <span>WHY NOW?</span>
                </div>
                <p className="text-sm text-[#E2E8F0] font-sans">
                  "Your interview is approaching and two preparation tasks remain."
                </p>
              </div>

              {/* Actionable Tasks List */}
              <div className="space-y-3 mb-6">
                <div className="text-xs font-mono text-[#94A3B8] uppercase tracking-wider mb-2 flex items-center justify-between">
                  <span>REQUIRED ACTION ITEMS ({completedCount}/{tasks.length})</span>
                  <span className="text-[#D95338] font-bold">
                    {Math.round((completedCount / tasks.length) * 100)}% COMPLETE
                  </span>
                </div>

                {tasks.map((task) => (
                  <button
                    key={task.id}
                    onClick={() => toggleTask(task.id)}
                    className={`w-full flex items-center justify-between p-3.5 rounded-xl border text-left transition-all ${
                      task.completed
                        ? 'bg-[#222428]/60 border-[#33363D] text-[#64748B] line-through'
                        : 'bg-[#222428] border-[#33363D] text-white hover:border-[#D95338]'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      {task.completed ? (
                        <CheckSquare className="w-5 h-5 text-emerald-500 shrink-0" />
                      ) : (
                        <Square className="w-5 h-5 text-[#D95338] shrink-0" />
                      )}
                      <span className="text-sm font-sans font-medium">{task.text}</span>
                    </div>

                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#191A1C] text-[#94A3B8] border border-[#33363D] shrink-0 ml-2">
                      {task.tag}
                    </span>
                  </button>
                ))}
              </div>

              {/* Action Footer */}
              <div className="pt-4 border-t border-[#33363D] flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-mono text-[#94A3B8]">
                  AUTOSAVED TO MISSION COMMAND
                </span>

                <button className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-[#D95338] hover:bg-[#C2442B] text-white font-display font-medium text-xs shadow-soft transition-all">
                  <span>Launch Preparation Environment</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
