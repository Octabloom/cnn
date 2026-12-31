"use client";

import React, { useState } from "react";
import { DIPLOMA_MODULES } from "@/data/diplomaData";
import { BookOpen, CheckCircle2, Layers } from "lucide-react";

export function DiplomaCurriculum() {
  const [activeModuleId, setActiveModuleId] = useState<string>("all");

  const visibleModules =
    activeModuleId === "all"
      ? DIPLOMA_MODULES
      : DIPLOMA_MODULES.filter((m) => m.id === activeModuleId);

  return (
    <section
      id="courses"
      data-screen-label="03 18-Course Curriculum"
      className="py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-[#FFFDF5] via-[#FEF9C3]/35 to-[#FFFDF5] border-b border-slate-200/80 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white text-[#B87503] text-[11px] sm:text-xs font-black tracking-widest uppercase mb-3 border border-[#F6C915]/50 shadow-2xs">
              <BookOpen className="w-3.5 h-3.5 text-[#F6C915]" />
              <span>18 COMPREHENSIVE COURSES · 4 MODULES</span>
            </div>

            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-[#071245] tracking-[-0.03em] leading-[1.06]">
              What you will study
            </h2>

            <p className="mt-2.5 text-sm sm:text-base text-slate-600 font-medium leading-relaxed">
              A structured, progressive curriculum spanning foundational nutrition,
              clinical assessment, biochemistry, pathology, lifecycle nutrition
              and holistic practice.
            </p>
          </div>

          {/* Interactive Module Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter diploma modules"
            className="flex flex-wrap gap-2"
          >
            <button
              type="button"
              onClick={() => setActiveModuleId("all")}
              className={`px-3.5 py-2 rounded-full text-xs font-black transition-all cursor-pointer border ${
                activeModuleId === "all"
                  ? "bg-[#071245] text-[#F6C915] border-[#071245] shadow-sm"
                  : "bg-white text-[#071245] border-slate-200 hover:border-[#071245]/40"
              }`}
            >
              All 4 Modules (18)
            </button>
            {DIPLOMA_MODULES.map((mod) => (
              <button
                type="button"
                key={mod.id}
                onClick={() => setActiveModuleId(mod.id)}
                className={`px-3.5 py-2 rounded-full text-xs font-black transition-all cursor-pointer border ${
                  activeModuleId === mod.id
                    ? "bg-[#071245] text-[#F6C915] border-[#071245] shadow-sm"
                    : "bg-white text-[#071245] border-slate-200 hover:border-[#071245]/40"
                }`}
              >
                {mod.number} ({mod.courses.length})
              </button>
            ))}
          </div>
        </div>

        {/* 2x2 Module Cards Grid */}
        <div
          className={`grid grid-cols-1 ${
            visibleModules.length === 1 ? "lg:grid-cols-1 max-w-3xl mx-auto" : "lg:grid-cols-2"
          } gap-5 sm:gap-7`}
        >
          {visibleModules.map((mod) => (
            <div
              key={mod.id}
              className="rounded-2xl sm:rounded-[28px] bg-white border border-slate-200/90 p-5 sm:p-7 shadow-[inset_0_2px_0_#FFFFFF,0_12px_30px_-10px_rgba(7,18,69,0.08)] hover:shadow-[0_18px_40px_-12px_rgba(7,18,69,0.12)] transition-all flex flex-col"
            >
              {/* Module Card Header */}
              <div className="flex items-start justify-between gap-3 pb-4 mb-4 border-b border-slate-100">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-[10.5px] font-black uppercase tracking-widest text-[#B87503] bg-[#FEF9C3] px-2.5 py-0.5 rounded-full border border-[#F6C915]/50 mb-1.5">
                    <Layers className="w-3 h-3" />
                    {mod.number}
                  </span>
                  <h3 className="text-lg sm:text-xl font-black text-[#071245] leading-snug">
                    {mod.number}: {mod.title}
                  </h3>
                  <p className="text-xs text-slate-500 font-semibold mt-0.5">
                    {mod.subtitle}
                  </p>
                </div>

                <span className="shrink-0 text-xs font-black text-[#071245] bg-slate-100 px-3 py-1 rounded-full">
                  {mod.courses.length} Courses
                </span>
              </div>

              {/* Courses List */}
              <ul className="space-y-3.5">
                {mod.courses.map((course) => (
                  <li
                    key={course.title}
                    className="flex items-start gap-3 p-2.5 -mx-2.5 rounded-xl hover:bg-slate-50/90 transition-colors"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#B87503] shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-black text-[#071245] leading-snug">
                        {course.title}
                      </h4>
                      <p className="text-xs sm:text-[13px] text-slate-600 font-medium leading-relaxed mt-0.5">
                        {course.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
