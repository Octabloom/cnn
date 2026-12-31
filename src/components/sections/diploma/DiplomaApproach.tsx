"use client";

import React, { useState } from "react";
import Image from "next/image";
import { DIPLOMA_DISCOVER_POINTS } from "@/data/diplomaData";
import {
  CheckCircle2,
  Sparkles,
  HeartPulse,
  Apple,
  Activity,
  Flame,
  Wind,
  Moon,
  Brain,
  ArrowRight,
} from "lucide-react";

const HOLISTIC_PILLARS = [
  {
    label: "Nutrition",
    icon: Apple,
    detail:
      "Whole foods, micronutrients, hydration and anti-inflammatory eating form the foundation for cellular repair and daily vitality.",
  },
  {
    label: "Hormones",
    icon: Activity,
    detail:
      "Explore how endocrine balance shapes energy, mood, metabolism and weight across every stage of life.",
  },
  {
    label: "Digestion",
    icon: Flame,
    detail:
      "Understand nutrient absorption, the microbiome and the gut-brain connection as central drivers of whole-body health.",
  },
  {
    label: "Breathing",
    icon: Wind,
    detail:
      "See how oxygenation, nervous system regulation and mindful breathing support cellular energy and stress resilience.",
  },
  {
    label: "Sleep",
    icon: Moon,
    detail:
      "Connect restorative sleep cycles with hormonal balance, detoxification, cognitive clarity and immune function.",
  },
  {
    label: "Stress",
    icon: Brain,
    detail:
      "Learn how chronic stress affects digestion, inflammation and mental health—and how holistic strategies restore balance.",
  },
  {
    label: "Activity",
    icon: HeartPulse,
    detail:
      "Integrate movement, sports fuelling, hydration and recovery into sustainable, individualized client recommendations.",
  },
];

export function DiplomaApproach() {
  const [activePillarIdx, setActivePillarIdx] = useState(0);
  const activePillar = HOLISTIC_PILLARS[activePillarIdx];

  return (
    <section
      id="approach"
      data-screen-label="02 Whole-Body Approach"
      className="py-12 sm:py-16 lg:py-20 bg-white border-b border-slate-200/80 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column (6 cols): Interactive Functional Holistic Nutrition Breakdown */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FEF9C3]/80 text-[#854D0E] text-[11px] sm:text-xs font-black tracking-widest uppercase border border-[#F6C915]/60 shadow-2xs w-fit">
                <HeartPulse className="w-3.5 h-3.5 text-[#B87503]" />
                <span>FUNCTIONAL HOLISTIC NUTRITION</span>
              </div>

              <h2 className="text-2xl sm:text-4xl lg:text-[40px] font-black text-[#071245] tracking-[-0.025em] leading-[1.1]">
                The human body is interconnected. Your understanding of health
                should be too.
              </h2>

              <p className="text-sm sm:text-base text-slate-600 font-medium leading-relaxed max-w-xl">
                Functional Holistic Nutrition combines the principles of
                functional medicine and holistic nutrition. Nutrition, hormones,
                digestion, breathing, sleep, stress and activity all affect
                well-being.
              </p>
            </div>

            {/* Interactive 7-Pillar Selector */}
            <div className="space-y-3.5 pt-1">
              <div className="flex flex-wrap gap-2">
                {HOLISTIC_PILLARS.map((pillar, idx) => {
                  const Icon = pillar.icon;
                  const isActive = idx === activePillarIdx;
                  return (
                    <button
                      type="button"
                      key={pillar.label}
                      onClick={() => setActivePillarIdx(idx)}
                      className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full border text-left transition-all cursor-pointer ${
                        isActive
                          ? "bg-[#071245] text-white border-[#071245] shadow-sm"
                          : "bg-[#F8FAFC] hover:bg-white text-[#071245] border-slate-200/90 hover:border-[#F6C915]"
                      }`}
                    >
                      <Icon
                        className={`w-3.5 h-3.5 shrink-0 ${
                          isActive ? "text-[#F6C915]" : "text-[#B87503]"
                        }`}
                      />
                      <span className="text-xs font-black">
                        {pillar.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Dynamic Whole-Body Connection Note */}
              <div className="rounded-2xl bg-white border border-slate-200/90 border-l-4 border-l-[#F6C915] p-4 sm:p-5 flex items-start gap-3.5 shadow-[0_8px_24px_-10px_rgba(7,18,69,0.08)]">
                <div className="w-9 h-9 rounded-xl bg-[#FEF9C3] border border-[#F6C915]/60 flex items-center justify-center shrink-0 mt-0.5">
                  <activePillar.icon className="w-4.5 h-4.5 text-[#B87503]" />
                </div>
                <div>
                  <span className="text-[10.5px] font-black uppercase tracking-widest text-[#B87503] block">
                    {activePillar.label} · Whole-Body Connection
                  </span>
                  <p className="text-xs sm:text-sm text-[#071245] font-semibold leading-relaxed mt-1">
                    {activePillar.detail}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column (6 cols): Image-Backed "What you will discover" Card */}
          <div className="lg:col-span-6 flex">
            <div className="relative w-full rounded-3xl overflow-hidden border border-[#F6C915]/50 shadow-[0_24px_55px_-14px_rgba(7,18,69,0.28)] flex flex-col justify-between p-6 sm:p-8 text-white">
              <Image
                src="/images/helc-hero-bg.jpg"
                alt="Fresh holistic nutrition whole foods, greens, herbs and citrus"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />

              <div className="absolute inset-0 bg-gradient-to-br from-[#071245]/85 via-[#071245]/68 to-[#0B1A5A]/72 pointer-events-none" />

              <div className="relative z-10 space-y-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#071245]/55 backdrop-blur-md border border-white/25 text-[#F6C915] text-[11px] font-black uppercase tracking-widest">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Program Focus</span>
                  </span>
                  <span className="text-[11px] font-bold text-[#FBECB0]">
                    Whole-Body Perspective
                  </span>
                </div>

                <div>
                  <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-tight drop-shadow-xs">
                    What you will discover
                  </h3>
                  <p className="text-xs sm:text-sm text-white/90 font-medium mt-1.5 leading-relaxed">
                    Move beyond isolated symptom management and learn how root
                    systems interact.
                  </p>
                </div>

                <ul className="space-y-3 pt-1">
                  {DIPLOMA_DISCOVER_POINTS.map((point, index) => (
                    <li
                      key={point}
                      className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-[#071245]/55 hover:bg-[#071245]/70 backdrop-blur-md border border-white/20 transition-all"
                    >
                      <div className="w-7 h-7 rounded-full bg-gradient-to-b from-[#FFE46B] to-[#DEAB07] text-[#071245] flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                        <CheckCircle2 className="w-4 h-4 stroke-[2.5]" />
                      </div>
                      <div className="min-w-0">
                        <span className="text-[10px] font-black uppercase tracking-widest text-[#F6C915] block">
                          Insight 0{index + 1}
                        </span>
                        <span className="text-sm sm:text-[15px] font-bold text-white leading-snug block">
                          {point}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative z-10 pt-5 mt-5 border-t border-white/15 flex items-center justify-between">
                <span className="text-xs font-bold text-[#FBECB0]">
                  18 Courses · 250 Clinical Hours
                </span>
                <a
                  href="#courses"
                  className="inline-flex items-center gap-1.5 text-xs font-black text-[#F6C915] hover:text-white transition-colors"
                >
                  <span>Explore Curriculum</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
