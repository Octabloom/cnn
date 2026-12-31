import React from "react";
import Link from "next/link";
import { DIPLOMA_INFO } from "@/data/diplomaData";
import { DiplomaConversationForm } from "@/components/forms/DiplomaConversationForm";
import { Phone, Mail, MapPin, ArrowRight, Award, BookOpen } from "lucide-react";

export function DiplomaCTAAndCertificates() {
  return (
    <>
      {/* ====================================================================
          09. FINAL CTA + BOOK A PROGRAM CONVERSATION (Deep Navy Section)
          ==================================================================== */}
      <section
        id="book-conversation"
        data-screen-label="09 Book a Program Conversation"
        className="py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-[#09154C] via-[#071245] to-[#040A28] text-white relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#F6C915]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Copy & Campus Contact (7 cols) */}
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 text-[#F6C915] border border-white/15 text-[11px] sm:text-xs font-black uppercase tracking-widest">
                <span>ADMISSIONS &amp; PROGRAM GUIDANCE</span>
              </div>

              <h2 className="text-2xl sm:text-4xl lg:text-[44px] font-black text-white tracking-tight leading-[1.1]">
                Take the first step towards a healthier, more purposeful future
              </h2>

              <p className="text-sm sm:text-base text-white/85 font-medium leading-relaxed max-w-xl">
                Ask about the program, class schedules and flexible payment
                options. No obligation.
              </p>

              {/* Direct Campus Contact Details matching PDF */}
              <div className="pt-2 space-y-3 text-sm text-white/90 font-semibold">
                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href={`tel:${DIPLOMA_INFO.phoneRaw}`}
                    className="inline-flex items-center gap-2 hover:text-[#F6C915] transition-colors font-black"
                  >
                    <Phone className="w-4 h-4 text-[#F6C915]" />
                    <span>{DIPLOMA_INFO.phoneFormatted}</span>
                  </a>
                  <span className="text-white/30">·</span>
                  <a
                    href={`mailto:${DIPLOMA_INFO.email}`}
                    className="inline-flex items-center gap-2 hover:text-[#F6C915] transition-colors font-black"
                  >
                    <Mail className="w-4 h-4 text-[#F6C915]" />
                    <span>{DIPLOMA_INFO.email}</span>
                  </a>
                </div>

                <div className="flex items-start gap-2 text-xs sm:text-sm text-[#FBECB0]">
                  <MapPin className="w-4 h-4 text-[#F6C915] shrink-0 mt-0.5" />
                  <span>{DIPLOMA_INFO.address}</span>
                </div>
              </div>
            </div>

            {/* Right Conversation Booking Card (5 cols) */}
            <div className="lg:col-span-5">
              <div className="max-w-[460px] mx-auto lg:ml-auto">
                <DiplomaConversationForm
                  formSource="Diploma Bottom Conversation Form"
                  compact
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          10. RELATED CERTIFICATE OPTIONS (Warm Cream Band)
          ==================================================================== */}
      <section
        id="certificates"
        data-screen-label="10 Certificate Options"
        className="py-10 sm:py-14 bg-gradient-to-b from-[#FFFDF5] via-[#FEF9C3]/40 to-[#FFFDF5] border-b border-slate-200/80"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {/* Option 1: Introduction Certificate */}
            <div className="rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-7 shadow-2xs flex flex-col justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-widest text-[#B87503] mb-2">
                  <BookOpen className="w-3.5 h-3.5 text-[#F6C915]" />
                  <span>Diploma Pathway Option</span>
                </div>
                <h3 className="text-lg sm:text-xl font-black text-[#071245]">
                  Introduction Certificate
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
                  36 hours of live theory. The first 2 diploma courses, which may
                  count toward the full program.
                </p>
              </div>
              <a
                href="#book-conversation"
                className="inline-flex items-center gap-1.5 text-xs font-black text-[#071245] hover:text-[#B87503] transition-colors w-fit"
              >
                <span>Ask about the Introduction Certificate</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Option 2: Healthy Eating and Lifestyle Certificate */}
            <div className="rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-7 shadow-2xs flex flex-col justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-widest text-[#B87503] mb-2">
                  <Award className="w-3.5 h-3.5 text-[#F6C915]" />
                  <span>Standalone Certificate</span>
                </div>
                <h3 className="text-lg sm:text-xl font-black text-[#071245]">
                  Healthy Eating and Lifestyle Certificate
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
                  10 classes, 20 hours of instruction over 10 weeks. A
                  standalone course.
                </p>
              </div>
              <Link
                href="/HELC"
                className="inline-flex items-center gap-1.5 text-xs font-black text-[#071245] hover:text-[#B87503] transition-colors w-fit"
              >
                <span>Explore Healthy Eating &amp; Lifestyle Certificate</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
