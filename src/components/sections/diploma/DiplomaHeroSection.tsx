"use client";

import React from "react";
import Image from "next/image";
import { DiplomaConversationForm } from "@/components/forms/DiplomaConversationForm";
import { TrustMarquee } from "@/components/ui/TrustMarquee";
import { CheckCircle2, Sparkles, ArrowRight, BookOpen } from "lucide-react";

export function DiplomaHeroSection() {
  return (
    <section
      id="about"
      data-screen-label="01 Diploma Hero"
      className="w-full flex-1 relative bg-sky-50 overflow-x-clip flex flex-col justify-between min-h-[calc(100vh-138px)] min-h-[calc(100dvh-138px)]"
    >
      {/* ==============================================================
          TORONTO LANDMARK SKYLINE BACKDROP (Preserved as requested):
          Iconic CN Tower, Rogers Centre & Lake Ontario Waterfront
          ============================================================== */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none">
        <Image
          src="/images/toronto-hero-skyline.jpg"
          alt="Toronto Landmark Skyline CN Tower Waterfront"
          fill
          priority
          quality={100}
          sizes="100vw"
          className="object-cover object-[center_28%]"
        />
        {/* Soft atmospheric gradient for pristine text contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/55 via-white/25 to-transparent pointer-events-none" />
      </div>

      {/* Main Hero Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full py-3 sm:py-4 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 xl:gap-10 items-center">
          
          {/* ==============================================================
              LEFT COLUMN (7 cols): Natural Nutrition Diploma Program
              ============================================================== */}
          <div className="lg:col-span-7 xl:col-span-7 flex flex-col gap-2.5 sm:gap-3 text-left relative z-10 pb-2 lg:pb-0">
            
            {/* Top Diploma Status Pill */}
            <div className="flex items-center gap-2">
              <div className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-full bg-[#071245] text-white text-[11px] sm:text-xs font-bold border-2 border-[#F6C915]/80 w-fit shadow-xs hover:scale-[1.02] transition-transform">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F6C915] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#F6C915]"></span>
                </span>
                <span>
                  Natural Nutrition <strong className="text-[#F6C915]">Diploma Program</strong> · Teaching Since 1994
                </span>
              </div>
            </div>

            {/* Hero Text Stack */}
            <div className="flex flex-col gap-2 max-w-xl">
              <div className="flex flex-col">
                <span className="font-serif italic font-black text-3xl sm:text-4xl lg:text-[46px] xl:text-[52px] text-[#071245] leading-[1.05] tracking-tight">
                  Beyond Nutrition.
                </span>
                <span className="font-serif italic font-black text-2xl sm:text-3xl lg:text-[36px] xl:text-[42px] text-[#071245] leading-[1.05] tracking-tight">
                  Whole-Body Approach.
                </span>
              </div>

              <h1 className="text-xl sm:text-2xl lg:text-[26px] xl:text-[30px] font-black text-[#B87503] sm:text-[#C4880B] tracking-tight leading-snug">
                Embrace a Whole-Body Approach
              </h1>

              {/* Lead Paragraph Card */}
              <div className="relative rounded-2xl bg-white/85 backdrop-blur-md border border-white/90 p-3.5 sm:p-4 max-w-xl z-20 shadow-[0_8px_30px_rgba(7,18,69,0.06)]">
                <div className="absolute left-0 top-3 bottom-3 w-1.5 bg-gradient-to-b from-[#F6C915] to-[#DEAB07] rounded-r-full" />
                <p className="pl-3 text-xs sm:text-sm text-[#071245] font-bold leading-relaxed">
                  Health is more than what is on your plate. Understand how nutrition, body systems and lifestyle together shape overall well-being — and earn your Registered Holistic Nutritionist (R.H.N.) designation.
                </p>
              </div>

              {/* Dual Action Buttons matching PDF + Enhanced Style */}
              <div className="flex flex-wrap items-center gap-2.5 pt-0.5">
                <a
                  href="#book-conversation"
                  className="btn-skeuo-gold animate-shimmer inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-black text-[#071245] shadow-md hover:scale-[1.02] transition-all"
                >
                  <span>Book a Program Conversation</span>
                  <ArrowRight className="w-4 h-4 stroke-[3]" />
                </a>
                <a
                  href="#courses"
                  className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full bg-white/90 hover:bg-white text-[#071245] border-2 border-[#071245]/20 hover:border-[#071245] text-xs sm:text-sm font-black shadow-sm transition-all"
                >
                  <BookOpen className="w-4 h-4 text-[#B87503]" />
                  <span>See the 18 Courses</span>
                </a>
              </div>

              {/* Benefit Chips */}
              <div className="flex flex-wrap gap-2 pt-0.5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/85 backdrop-blur-md border border-white/90 text-xs font-black text-[#071245] shadow-2xs hover:bg-white transition-colors">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#1B7A42] shrink-0" />
                  <span>18 Courses · 250 Clinical Hours</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/85 backdrop-blur-md border border-white/90 text-xs font-black text-[#071245] shadow-2xs hover:bg-white transition-colors">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#1B7A42] shrink-0" />
                  <span>Full-Time &amp; Part-Time</span>
                </span>
              </div>
            </div>

            {/* Quick Micro-Highlight Strip */}
            <div className="flex items-center gap-2 flex-wrap text-[11px] sm:text-xs font-bold text-[#071245]">
              <span className="inline-flex items-center gap-1.5 bg-white/85 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/90 shadow-2xs font-black">
                <Sparkles className="w-3 h-3 text-[#F6C915]" />
                <span>Approved by CAHN-Pro, CANNP &amp; NANP</span>
              </span>
              <span className="inline-flex items-center gap-1.5 bg-white/85 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/90 shadow-2xs font-black">
                <span>No Science Background Needed</span>
              </span>
            </div>

          </div>

          {/* ==============================================================
              RIGHT COLUMN (5 cols): Program Conversation Form
              ============================================================== */}
          <div id="form-1" className="lg:col-span-5 xl:col-span-5 w-full relative z-20 flex flex-col justify-center lg:items-end">
            <div className="w-full max-w-[440px] lg:max-w-[440px] xl:max-w-[460px] mx-auto lg:mx-0 lg:ml-auto">
              <DiplomaConversationForm formSource="Diploma Hero Conversation Form" />
            </div>
          </div>

        </div>
      </div>

      {/* Running Marquee Attached Directly at the Base of the Hero Window */}
      <div className="w-full shrink-0 relative z-20 mt-auto">
        <TrustMarquee variant="diploma" />
      </div>
    </section>
  );
}
