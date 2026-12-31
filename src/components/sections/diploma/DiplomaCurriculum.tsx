"use client";

import React, { useState } from "react";
import Image from "next/image";
import { DIPLOMA_MODULES, CourseIconName } from "@/data/diplomaData";
import {
  BookOpen,
  ArrowRight,
  GraduationCap,
  Clock,
  Sparkles,
  Apple,
  Utensils,
  HeartPulse,
  ClipboardList,
  MessageSquareHeart,
  Activity,
  Brain,
  Sun,
  Briefcase,
  Dna,
  Stethoscope,
  Baby,
  Dumbbell,
  Hourglass,
  Sprout,
  ShieldAlert,
  FileSearch,
  Leaf,
} from "lucide-react";

const courseIconMap: Record<CourseIconName, React.ElementType> = {
  apple: Apple,
  utensils: Utensils,
  heartPulse: HeartPulse,
  clipboardList: ClipboardList,
  messageHeart: MessageSquareHeart,
  activity: Activity,
  brain: Brain,
  sun: Sun,
  briefcase: Briefcase,
  dna: Dna,
  stethoscope: Stethoscope,
  baby: Baby,
  dumbbell: Dumbbell,
  hourglass: Hourglass,
  sprout: Sprout,
  shieldAlert: ShieldAlert,
  fileSearch: FileSearch,
  leaf: Leaf,
};

export function DiplomaCurriculum() {
  const [activeModuleId, setActiveModuleId] = useState<string>("all");

  const modulesWithOffsets = DIPLOMA_MODULES.reduce<
    Array<(typeof DIPLOMA_MODULES)[number] & { startIndex: number }>
  >((acc, mod) => {
    const prev = acc[acc.length - 1];
    const startIndex = prev ? prev.startIndex + prev.courses.length : 1;
    acc.push({ ...mod, startIndex });
    return acc;
  }, []);

  const visibleModules =
    activeModuleId === "all"
      ? modulesWithOffsets
      : modulesWithOffsets.filter((m) => m.id === activeModuleId);

  return (
    <section
      id="courses"
      data-screen-label="03 18-Course Curriculum"
      className="py-14 sm:py-18 lg:py-20 bg-gradient-to-b from-[#FFFDF5] via-[#FEF9C3]/25 to-[#FFFDF5] border-b border-slate-200/80 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white text-[#B87503] text-[11px] sm:text-xs font-black tracking-widest uppercase mb-3 border border-[#F6C915]/60 shadow-2xs">
              <BookOpen className="w-3.5 h-3.5 text-[#F6C915]" />
              <span>18 COMPREHENSIVE COURSES · 4 MODULES</span>
            </div>

            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-[#071245] tracking-[-0.03em] leading-[1.06]">
              What you will study
            </h2>

            <p className="mt-2.5 text-sm sm:text-base text-slate-600 font-medium leading-relaxed">
              A structured, progressive curriculum spanning foundational
              nutrition, clinical assessment, biochemistry, pathology, lifecycle
              nutrition and holistic practice.
            </p>
          </div>

          {/* Segmented Filter Control */}
          <div
            role="tablist"
            aria-label="Filter diploma modules"
            className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl sm:rounded-full bg-white border border-slate-200/90 shadow-xs self-start lg:self-end"
          >
            <button
              type="button"
              onClick={() => setActiveModuleId("all")}
              className={`px-3.5 py-2 rounded-xl sm:rounded-full text-xs font-black transition-all cursor-pointer ${
                activeModuleId === "all"
                  ? "bg-[#071245] text-[#F6C915] shadow-sm"
                  : "text-slate-600 hover:text-[#071245] hover:bg-slate-50"
              }`}
            >
              All Modules (18)
            </button>
            {modulesWithOffsets.map((mod) => (
              <button
                type="button"
                key={mod.id}
                onClick={() => setActiveModuleId(mod.id)}
                className={`px-3.5 py-2 rounded-xl sm:rounded-full text-xs font-black transition-all cursor-pointer ${
                  activeModuleId === mod.id
                    ? "bg-[#071245] text-[#F6C915] shadow-sm"
                    : "text-slate-600 hover:text-[#071245] hover:bg-slate-50"
                }`}
              >
                {mod.number}
              </button>
            ))}
          </div>
        </div>

        {/* Clean Professional 2x2 Module Cards with Photographic Header Images */}
        <div
          className={`grid grid-cols-1 ${
            visibleModules.length === 1
              ? "lg:grid-cols-1 max-w-4xl mx-auto"
              : "lg:grid-cols-2"
          } gap-6 sm:gap-7`}
        >
          {visibleModules.map((mod) => {
            const modNumStr = mod.number.replace("Module ", "").padStart(2, "0");
            return (
              <div
                key={mod.id}
                className="group/card relative rounded-3xl bg-white border border-slate-200/90 hover:border-[#F6C915]/80 shadow-[0_12px_32px_-12px_rgba(7,18,69,0.08)] hover:shadow-[0_20px_45px_-14px_rgba(7,18,69,0.14)] transition-all duration-300 flex flex-col overflow-hidden"
              >
                {/* Photographic Card Header Image */}
                <div className="relative h-44 sm:h-48 w-full overflow-hidden shrink-0 bg-[#071245]">
                  <Image
                    src={mod.bgImage}
                    alt={`${mod.number} ${mod.title}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className={`object-cover ${
                      mod.bgPosition ?? "object-center"
                    } brightness-110 contrast-[1.04] group-hover/card:scale-105 transition-transform duration-700`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071245]/85 via-[#071245]/30 to-transparent" />

                  <div className="relative z-10 h-full p-5 sm:p-6 flex flex-col justify-between">
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#071245]/60 backdrop-blur-md border border-white/20 text-[11px] font-black uppercase tracking-widest text-[#F6C915]">
                        <span>{mod.number}</span>
                        <span className="text-white/40">·</span>
                        <span className="text-white/95 font-bold normal-case tracking-normal">
                          {mod.courses.length} Courses
                        </span>
                      </span>

                      <div className="shrink-0 w-9 h-9 rounded-xl bg-[#F6C915] text-[#071245] flex items-center justify-center text-sm font-black shadow-sm tabular-nums">
                        {modNumStr}
                      </div>
                    </div>

                    <div>
                      <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight leading-snug">
                        {mod.title}
                      </h3>
                      <p className="text-xs sm:text-[13px] text-slate-200 font-medium mt-1 leading-relaxed line-clamp-2">
                        {mod.subtitle}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Card Content */}
                <div className="relative z-10 flex-1 flex flex-col justify-between p-6 sm:p-7">
                  <div>
                    {/* Clean Course Rows with Subtle Hover Elevation */}
                    <div className="space-y-1">
                      {mod.courses.map((course, idx) => {
                        const globalNumber = String(
                          mod.startIndex + idx
                        ).padStart(2, "0");
                        const CourseIcon = courseIconMap[course.iconName];
                        return (
                          <div
                            key={course.title}
                            className="group/item flex items-start gap-3.5 py-2.5 px-3 -mx-3 rounded-2xl border border-transparent hover:bg-slate-50/90 hover:border-[#F6C915]/60 hover:shadow-[0_6px_18px_-6px_rgba(7,18,69,0.08)] transition-all duration-200"
                          >
                            <span className="w-9 h-9 rounded-xl bg-[#FEF9C3]/90 group-hover/item:bg-[#071245] border border-[#F6C915]/50 group-hover/item:border-[#071245] flex items-center justify-center text-[#854D0E] group-hover/item:text-[#F6C915] shrink-0 mt-0.5 transition-colors shadow-2xs">
                              <CourseIcon className="w-4 h-4" />
                            </span>

                            <div className="min-w-0 flex-1">
                              <div className="flex items-center justify-between gap-2">
                                <h4 className="text-sm sm:text-[15px] font-black text-[#071245] leading-snug group-hover/item:text-[#0B1A5A]">
                                  {course.title}
                                </h4>
                                <span className="text-[11px] font-black text-slate-400 group-hover/item:text-[#B87503] tabular-nums shrink-0 transition-colors">
                                  {globalNumber}
                                </span>
                              </div>
                              <p className="text-xs sm:text-[13px] text-slate-600 font-medium leading-relaxed mt-0.5">
                                {course.description}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Balanced Pathway Callout for 4-Course Modules */}
                    {mod.courses.length === 4 && (
                      <div className="mt-4 rounded-xl bg-[#071245]/[0.03] border border-[#071245]/10 px-4 py-3 flex items-start gap-2.5">
                        <Sparkles className="w-4 h-4 text-[#B87503] shrink-0 mt-0.5" />
                        <p className="text-xs text-[#071245]/85 font-semibold leading-relaxed">
                          {mod.id === "module-1"
                            ? "Builds your core foundation in nutrients, anatomy and client case report assessment."
                            : "Integrates sustainability, allergy prevention, literature research and practical herbalism."}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Subtle Card Footer */}
                  <div className="pt-4 mt-5 border-t border-slate-200/80 flex items-center justify-between text-[11px] font-bold text-slate-500 tabular-nums">
                    <span>
                      Courses{" "}
                      <strong className="text-[#071245]">
                        {String(mod.startIndex).padStart(2, "0")}–
                        {String(
                          mod.startIndex + mod.courses.length - 1
                        ).padStart(2, "0")}
                      </strong>{" "}
                      of 18
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#B87503] font-black">
                      <Sparkles className="w-3 h-3 text-[#F6C915]" />
                      <span>Live Interactive Format</span>
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Summary & Action Strip */}
        <div className="mt-8 sm:mt-10 rounded-2xl sm:rounded-3xl bg-gradient-to-r from-[#071245] via-[#0B1A5A] to-[#071245] text-white p-5 sm:p-7 border border-[#F6C915]/40 shadow-[0_16px_40px_-12px_rgba(7,18,69,0.3)] flex flex-col md:flex-row items-center justify-between gap-5">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 sm:gap-6 text-xs sm:text-sm font-bold tabular-nums">
            <div className="flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[#F6C915]" />
              <span>18 Core Courses</span>
            </div>
            <span className="hidden sm:inline text-white/25">•</span>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#F6C915]" />
              <span>250 Clinical Hours</span>
            </div>
            <span className="hidden sm:inline text-white/25">•</span>
            <div className="flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-[#F6C915]" />
              <span>R.H.N. Designation</span>
            </div>
          </div>

          <a
            href="#book-conversation"
            className="btn-skeuo-gold animate-shimmer inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs sm:text-sm font-black text-[#071245] shadow-md hover:scale-[1.02] transition-all shrink-0"
          >
            <span>Book a Program Conversation</span>
            <ArrowRight className="w-4 h-4 stroke-[3]" />
          </a>
        </div>
      </div>
    </section>
  );
}
