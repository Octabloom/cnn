import React from "react";
import { DIPLOMA_CAREER_PATHWAYS, CareerPathway } from "@/data/diplomaData";
import {
  Briefcase,
  Stethoscope,
  Sparkles,
  Mic,
  Dumbbell,
  Presentation,
  PenTool,
  Apple,
  Utensils,
  Sprout,
  Award,
  ClipboardCheck,
  Users,
} from "lucide-react";

const iconMap: Record<CareerPathway["iconName"], React.ElementType> = {
  briefcase: Briefcase,
  stethoscope: Stethoscope,
  sparkles: Sparkles,
  mic: Mic,
  dumbbell: Dumbbell,
  presentation: Presentation,
  pen: PenTool,
  apple: Apple,
  utensils: Utensils,
  sprout: Sprout,
};

export function DiplomaPracticalAndCareers() {
  return (
    <>
      {/* ====================================================================
          04. PRACTICAL APPLICATION (Deep Navy Skeuomorphic Section)
          ==================================================================== */}
      <section
        id="practical"
        data-screen-label="04 Practical Application"
        className="py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-[#09154C] via-[#071245] to-[#040A28] text-white relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#F6C915]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-2xl mb-8 sm:mb-10">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-[#F6C915] border border-white/15 text-[11px] sm:text-xs font-black uppercase tracking-widest mb-2.5">
              <ClipboardCheck className="w-3.5 h-3.5" />
              <span>HANDS-ON CLINICAL TRAINING</span>
            </div>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
              Practical application
            </h2>
            <p className="text-sm sm:text-base text-white/80 font-medium mt-2">
              Build real-world clinical confidence through supervised practicals
              and live client case studies.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-7">
            {/* Card 1: Practicals */}
            <div className="p-6 sm:p-8 rounded-2xl sm:rounded-[28px] bg-gradient-to-b from-white/10 via-white/[0.05] to-white/[0.02] border border-white/20 shadow-[inset_0_1.5px_0_rgba(255,255,255,0.25),0_16px_35px_rgba(0,0,0,0.35)] backdrop-blur-md">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-b from-[#FFE46B] to-[#DEAB07] text-[#071245] flex items-center justify-center shadow-md shrink-0">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10.5px] font-black uppercase tracking-widest text-[#F6C915] block">
                    50+ Mandatory Hours
                  </span>
                  <h3 className="text-xl font-black text-white">Practicals</h3>
                </div>
              </div>
              <p className="text-sm sm:text-[15px] text-white/85 leading-relaxed font-medium">
                At least 50 mandatory hours, out of about 100 offered. Case
                studies, role play, group studies and guest speakers, supervised
                by a qualified professional.
              </p>
            </div>

            {/* Card 2: Real-life case studies */}
            <div className="p-6 sm:p-8 rounded-2xl sm:rounded-[28px] bg-gradient-to-b from-white/10 via-white/[0.05] to-white/[0.02] border border-white/20 shadow-[inset_0_1.5px_0_rgba(255,255,255,0.25),0_16px_35px_rgba(0,0,0,0.35)] backdrop-blur-md">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-b from-[#FFE46B] to-[#DEAB07] text-[#071245] flex items-center justify-center shadow-md shrink-0">
                  <ClipboardCheck className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10.5px] font-black uppercase tracking-widest text-[#F6C915] block">
                    250-Hour Clinical Component
                  </span>
                  <h3 className="text-xl font-black text-white">
                    Real-life case studies
                  </h3>
                </div>
              </div>
              <p className="text-sm sm:text-[15px] text-white/85 leading-relaxed font-medium">
                10 live case studies in the 250-hour clinical component. Practise
                food, lifestyle and supplement recommendations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          05. CAREER PATHWAYS (R.H.N. Designation + 10 Career Cards)
          ==================================================================== */}
      <section
        id="careers"
        data-screen-label="05 Career Pathways"
        className="py-12 sm:py-16 lg:py-20 bg-white border-b border-slate-200/80 relative overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl mb-8 sm:mb-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FEF9C3] text-[#854D0E] text-[11px] sm:text-xs font-black tracking-widest uppercase mb-3 border border-[#F6C915]/60 shadow-2xs">
              <Award className="w-3.5 h-3.5 text-[#B87503]" />
              <span>REGISTERED HOLISTIC NUTRITIONIST (R.H.N.)</span>
            </div>

            <h2 className="text-2xl sm:text-4xl lg:text-[42px] font-black text-[#071245] tracking-[-0.025em] leading-[1.1]">
              Turn your passion for wellness into a path with purpose
            </h2>

            <p className="mt-2.5 text-sm sm:text-base text-slate-600 font-semibold leading-relaxed">
              Diploma graduates receive the{" "}
              <strong className="text-[#071245]">
                Registered Holistic Nutritionist (R.H.N.)
              </strong>{" "}
              designation and title, and are eligible for{" "}
              <strong className="text-[#071245]">CANNP</strong> and{" "}
              <strong className="text-[#071245]">CAHN-Pro</strong> membership.
            </p>
          </div>

          {/* 10 Career Cards Grid (5x2 on desktop, 2x5 on mobile) */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4">
            {DIPLOMA_CAREER_PATHWAYS.map((career) => {
              const Icon = iconMap[career.iconName];
              return (
                <div
                  key={career.title}
                  className="group rounded-2xl bg-[#F8FAFC] hover:bg-white border border-slate-200/90 hover:border-[#F6C915] p-4 sm:p-5 shadow-2xs hover:shadow-[0_12px_25px_-8px_rgba(7,18,69,0.12)] hover:-translate-y-0.5 transition-all flex flex-col gap-3"
                >
                  <div className="w-9 h-9 rounded-xl bg-white border border-slate-200 group-hover:bg-[#FEF9C3] group-hover:border-[#F6C915]/60 flex items-center justify-center text-[#071245] group-hover:text-[#B87503] transition-colors shadow-2xs">
                    <Icon className="w-4 h-4" />
                  </div>
                  <p className="text-xs sm:text-[13.5px] font-black text-[#071245] leading-snug">
                    {career.title}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
