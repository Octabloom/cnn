import React from "react";
import { DIPLOMA_DISCOVER_POINTS } from "@/data/diplomaData";
import { CheckCircle2, Sparkles, HeartPulse } from "lucide-react";

export function DiplomaApproach() {
  const pillars = [
    "Nutrition",
    "Hormones",
    "Digestion",
    "Breathing",
    "Sleep",
    "Stress",
    "Activity",
  ];

  return (
    <section
      id="approach"
      data-screen-label="02 Whole-Body Approach"
      className="py-12 sm:py-16 lg:py-20 bg-white border-b border-slate-200/80 relative overflow-hidden"
    >
      {/* Subtle ambient glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#F6C915]/8 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-50 text-[#B87503] text-[11px] sm:text-xs font-black tracking-widest uppercase border border-slate-200 shadow-2xs">
              <HeartPulse className="w-3.5 h-3.5 text-[#F6C915]" />
              <span>FUNCTIONAL HOLISTIC NUTRITION</span>
            </div>

            <h2 className="text-2xl sm:text-4xl lg:text-[42px] font-black text-[#071245] tracking-[-0.025em] leading-[1.12]">
              The human body is interconnected. Your understanding of health
              should be too.
            </h2>

            <p className="text-sm sm:text-base text-slate-600 font-medium leading-relaxed max-w-2xl">
              Functional Holistic Nutrition combines the principles of functional
              medicine and holistic nutrition. Nutrition, hormones, digestion,
              breathing, sleep, stress and activity all affect well-being.
            </p>

            {/* Interconnected System Chips */}
            <div className="flex flex-wrap gap-2 pt-2">
              {pillars.map((pillar) => (
                <span
                  key={pillar}
                  className="px-3 py-1.5 rounded-full bg-[#F8FAFC] border border-slate-200 text-xs font-black text-[#071245] shadow-2xs"
                >
                  {pillar}
                </span>
              ))}
            </div>
          </div>

          {/* Right Column (5 cols): What You Will Discover Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#FFFDF2] via-[#FEF9C3]/55 to-[#FFFBEB] border border-[#F6C915]/50 p-6 sm:p-8 shadow-[inset_0_1.5px_0_#FFFFFF,0_15px_35px_-10px_rgba(7,18,69,0.08)]">
              <div className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-widest text-[#B87503] mb-2">
                <Sparkles className="w-3.5 h-3.5 text-[#F6C915]" />
                <span>Program Focus</span>
              </div>

              <h3 className="text-xl sm:text-2xl font-black text-[#071245] mb-4">
                What you will discover
              </h3>

              <ul className="space-y-3.5">
                {DIPLOMA_DISCOVER_POINTS.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-white border border-[#F6C915]/60 flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                      <CheckCircle2 className="w-4 h-4 text-[#1B7A42]" />
                    </div>
                    <span className="text-sm sm:text-[15px] font-bold text-[#071245] leading-snug">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
