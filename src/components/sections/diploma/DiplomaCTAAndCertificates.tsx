import React from "react";
import Image from "next/image";
import Link from "next/link";
import { DIPLOMA_INFO } from "@/data/diplomaData";
import { DiplomaConversationForm } from "@/components/forms/DiplomaConversationForm";
import {
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  Award,
  BookOpen,
  CalendarClock,
  CreditCard,
  MessageSquareHeart,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

export function DiplomaCertificateOptions() {
  return (
    <>
      {/* ====================================================================
          ADDITIONAL LEARNING PATHWAYS (Certificate Options)
          ==================================================================== */}
      <section
        id="certificates"
        data-screen-label="09 Certificate Options"
        className="py-14 sm:py-18 bg-gradient-to-b from-[#FFFDF5] via-[#FEF9C3]/40 to-[#FFFDF5] border-b border-slate-200/80 relative overflow-hidden"
      >
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#F6C915]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Section Header */}
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white text-[#B87503] text-[11px] sm:text-xs font-black tracking-widest uppercase mb-3 border border-[#F6C915]/60 shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 text-[#F6C915]" />
              <span>ADDITIONAL LEARNING PATHWAYS</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#071245] tracking-tight leading-tight">
              Prefer to start with a certificate?
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-slate-600 font-medium">
              Explore our shorter live online certificate options designed for
              personal wellness or stepping into the full diploma.
            </p>
          </div>

          {/* 2 Image-Backed Luxury Certificate Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {/* Option 1: Introduction Certificate */}
            <div className="group relative rounded-3xl overflow-hidden border border-[#071245]/20 hover:border-[#F6C915] p-6 sm:p-8 shadow-[0_18px_45px_-14px_rgba(7,18,69,0.28)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between gap-6 min-h-[300px] text-white bg-[#071245]">
              <Image
                src="https://images.unsplash.com/photo-1453928582365-b6ad33cbcf64?auto=format&fit=crop&w=1000&q=80"
                alt="Online nutrition study desk with notebook and laptop"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-[#071245]/94 via-[#071245]/84 to-[#0B1A5A]/76 backdrop-blur-[1px] pointer-events-none" />

              <div className="relative z-10">
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-2xl bg-white/15 backdrop-blur-md border border-white/25 text-[#F6C915] flex items-center justify-center shrink-0 shadow-md">
                      <BookOpen className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10.5px] font-black uppercase tracking-widest text-[#F6C915] block">
                        Diploma Pathway Option
                      </span>
                      <h3 className="text-lg sm:text-xl font-black text-white leading-snug">
                        Introduction Certificate
                      </h3>
                    </div>
                  </div>
                </div>

                <p className="text-sm text-white/85 font-medium leading-relaxed mb-4">
                  36 hours of live theory. The first 2 diploma courses, which
                  may count toward the full program.
                </p>

                <div className="flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-black text-white bg-white/10 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#F6C915]" />
                    36 Hours Live Theory
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-black text-white bg-white/10 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#F6C915]" />
                    Counts Toward Diploma
                  </span>
                </div>
              </div>

              <a
                href="#book-conversation"
                className="relative z-10 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white hover:bg-[#FEF9C3] text-[#071245] text-xs sm:text-sm font-black shadow-md hover:scale-[1.01] transition-all w-full sm:w-fit"
              >
                <span>Ask about Introduction Certificate</span>
                <ArrowRight className="w-4 h-4 text-[#071245]" />
              </a>
            </div>

            {/* Option 2: Healthy Eating and Lifestyle Certificate */}
            <div className="group relative rounded-3xl overflow-hidden border border-[#F6C915]/60 hover:border-[#F6C915] p-6 sm:p-8 shadow-[0_18px_45px_-14px_rgba(7,18,69,0.28)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between gap-6 min-h-[300px] text-white bg-[#071245]">
              <Image
                src="https://images.unsplash.com/photo-1653233797467-1a528819fd4f?auto=format&fit=crop&w=1000&q=80"
                alt="Healthy whole-food kitchen preparation with fresh vegetables"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-[#071245]/94 via-[#071245]/82 to-[#0B1A5A]/72 backdrop-blur-[1px] pointer-events-none" />

              <div className="relative z-10">
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-b from-[#FFE46B] to-[#DEAB07] text-[#071245] flex items-center justify-center shrink-0 shadow-md">
                      <Award className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10.5px] font-black uppercase tracking-widest text-[#F6C915] block">
                        Standalone Certificate
                      </span>
                      <h3 className="text-lg sm:text-xl font-black text-white leading-snug">
                        Healthy Eating and Lifestyle Certificate
                      </h3>
                    </div>
                  </div>
                </div>

                <p className="text-sm text-white/85 font-medium leading-relaxed mb-4">
                  10 classes, 20 hours of instruction over 10 weeks. A
                  standalone course.
                </p>

                <div className="flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-black text-[#FFE875] bg-white/10 backdrop-blur-md px-3 py-1 rounded-full border border-[#F6C915]/40">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#F6C915]" />
                    10 Classes · 20 Hours
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-black text-[#FFE875] bg-white/10 backdrop-blur-md px-3 py-1 rounded-full border border-[#F6C915]/40">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#F6C915]" />
                    10-Week Standalone
                  </span>
                </div>
              </div>

              <Link
                href="/HELC"
                className="relative z-10 btn-skeuo-gold animate-shimmer inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-xs sm:text-sm font-black text-[#071245] shadow-md hover:scale-[1.01] transition-all w-full sm:w-fit"
              >
                <span>Explore Healthy Eating &amp; Lifestyle Certificate</span>
                <ArrowRight className="w-4 h-4 stroke-[3]" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function DiplomaAdmissionsCTA() {
  const guidanceHighlights = [
    {
      icon: CalendarClock,
      title: "Flexible Study Schedules",
      desc: "Compare full-time daytime and part-time evening EST cohorts.",
    },
    {
      icon: CreditCard,
      title: "Flexible Payment Options",
      desc: "Learn about tuition breakdowns and installment plans.",
    },
    {
      icon: MessageSquareHeart,
      title: "Zero-Obligation Guidance",
      desc: "Speak directly with CSNN Toronto admissions before deciding.",
    },
  ];

  return (
    <>
      {/* ====================================================================
          10. ADMISSIONS & PROGRAM GUIDANCE (Pre-Footer CTA - Clean Light Theme)
          ==================================================================== */}
      <section
        id="book-conversation"
        data-screen-label="10 Book a Program Conversation"
        className="py-14 sm:py-16 bg-gradient-to-b from-[#FFFDF5] via-white to-[#F8FAFC] text-[#071245] border-t border-slate-200/80 relative"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Left Copy, Highlights & Campus Contact (7 cols) - Bottom-aligned with Form Card */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-6">
              <div className="space-y-3.5">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FEF9C3] text-[#854D0E] border border-[#F6C915]/60 text-[11px] sm:text-xs font-black tracking-widest uppercase shadow-2xs w-fit">
                  <Sparkles className="w-3.5 h-3.5 text-[#B87503]" />
                  <span>ADMISSIONS &amp; PROGRAM GUIDANCE</span>
                </div>

                <h2 className="text-2xl sm:text-4xl lg:text-[40px] font-black text-[#071245] tracking-[-0.03em] leading-[1.1]">
                  Take the first step towards a healthier, more purposeful
                  future
                </h2>

                <p className="text-sm sm:text-base text-slate-600 font-medium leading-relaxed max-w-xl">
                  Ask about the program, class schedules and flexible payment
                  options. No obligation.
                </p>
              </div>

              {/* Clean Structured Guidance Highlights */}
              <div className="rounded-2xl bg-white border border-slate-200/90 p-5 shadow-[0_8px_24px_-12px_rgba(7,18,69,0.06)] grid grid-cols-1 sm:grid-cols-3 gap-5">
                {guidanceHighlights.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="space-y-2">
                      <span className="w-9 h-9 rounded-xl bg-[#FEF9C3] border border-[#F6C915]/60 flex items-center justify-center text-[#854D0E] shadow-2xs">
                        <Icon className="w-4 h-4" />
                      </span>
                      <h3 className="text-xs sm:text-sm font-black text-[#071245] leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-xs text-slate-600 font-medium leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Direct Campus Contact Bar (Anchored flush at bottom) */}
              <div className="rounded-2xl bg-white border border-slate-200/90 p-4 sm:px-5 shadow-[0_8px_24px_-12px_rgba(7,18,69,0.06)] flex flex-col gap-3 text-sm text-[#071245]">
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5">
                  <a
                    href={`tel:${DIPLOMA_INFO.phoneRaw}`}
                    className="inline-flex items-center gap-2.5 hover:text-[#B87503] transition-colors font-black group"
                  >
                    <span className="w-8 h-8 rounded-lg bg-[#FEF9C3] border border-[#F6C915]/60 group-hover:bg-[#F6C915] flex items-center justify-center transition-colors shrink-0">
                      <Phone className="w-3.5 h-3.5 text-[#854D0E]" />
                    </span>
                    <span>{DIPLOMA_INFO.phoneFormatted}</span>
                  </a>

                  <a
                    href={`mailto:${DIPLOMA_INFO.email}`}
                    className="inline-flex items-center gap-2.5 hover:text-[#B87503] transition-colors font-black group"
                  >
                    <span className="w-8 h-8 rounded-lg bg-[#FEF9C3] border border-[#F6C915]/60 group-hover:bg-[#F6C915] flex items-center justify-center transition-colors shrink-0">
                      <Mail className="w-3.5 h-3.5 text-[#854D0E]" />
                    </span>
                    <span>{DIPLOMA_INFO.email}</span>
                  </a>
                </div>

                <div className="pt-2.5 border-t border-slate-100 flex items-center gap-2.5 text-xs sm:text-sm text-slate-600 font-semibold">
                  <span className="w-8 h-8 rounded-lg bg-[#FEF9C3] border border-[#F6C915]/60 flex items-center justify-center shrink-0">
                    <MapPin className="w-3.5 h-3.5 text-[#854D0E]" />
                  </span>
                  <span>{DIPLOMA_INFO.address}</span>
                </div>
              </div>
            </div>

            {/* Right Conversation Booking Form (5 cols) - Bottom-aligned */}
            <div className="lg:col-span-5 flex flex-col justify-end">
              <div className="w-full max-w-[460px] mx-auto lg:ml-auto">
                <DiplomaConversationForm
                  formSource="Diploma Bottom Conversation Form"
                  compact
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

