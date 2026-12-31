import React from "react";
import Image from "next/image";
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
  Check,
  ArrowRight,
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

export function DiplomaPractical() {
  return (
    <>
      {/* ====================================================================
          04. PRACTICAL APPLICATION (Clean Cardless Editorial Layout)
          ==================================================================== */}
      <section
        id="practical"
        data-screen-label="04 Practical Application"
        className="py-9 sm:py-11 bg-[#071245] text-white border-y border-[#F6C915]/25 relative overflow-hidden"
      >
        {/* Subtle Clinical Consultation Background Image + Deep Navy Gradient */}
        <div className="absolute inset-0 z-0 pointer-events-none select-none">
          <Image
            src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=80"
            alt="Clinical nutrition consultation and practical training"
            fill
            sizes="100vw"
            className="object-cover object-center opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#071245]/92 via-[#09154C]/85 to-[#040A28]/92" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Compact Editorial Section Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-white/15">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-white/10 backdrop-blur-md border border-[#F6C915]/40 text-[#F6C915] text-[10.5px] font-black uppercase tracking-widest mb-2">
                <ClipboardCheck className="w-3 h-3" />
                <span>HANDS-ON CLINICAL TRAINING</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-black text-white tracking-[-0.025em] leading-tight">
                Practical application
              </h2>
            </div>

            <a
              href="#book-conversation"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F6C915]/15 hover:bg-[#F6C915] border border-[#F6C915]/45 text-xs font-black text-[#F6C915] hover:text-[#071245] transition-all w-fit shrink-0 shadow-xs"
            >
              <span>Ask about hours</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Minimal Cardless 2-Column Editorial Split */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7 md:gap-10 pt-6 sm:pt-7">
            {/* Column 1: Practicals */}
            <div className="group space-y-3">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <span className="text-4xl sm:text-[44px] font-black text-[#F6C915] tracking-tighter tabular-nums leading-none">
                    50+
                  </span>
                  <div className="border-l-2 border-[#F6C915]/50 pl-3.5">
                    <h3 className="text-lg sm:text-xl font-black text-white tracking-tight leading-snug">
                      Practicals
                    </h3>
                    <span className="text-[11px] font-bold text-[#FBECB0]/85 uppercase tracking-wider">
                      Mandatory Hours (of ~100 Offered)
                    </span>
                  </div>
                </div>
                <span className="w-9 h-9 rounded-xl bg-[#F6C915]/15 border border-[#F6C915]/35 group-hover:bg-[#F6C915] group-hover:text-[#071245] flex items-center justify-center text-[#F6C915] shrink-0 transition-colors">
                  <Users className="w-4 h-4" />
                </span>
              </div>

              <p className="text-xs sm:text-sm text-white/85 leading-relaxed font-medium">
                At least 50 mandatory hours, out of about 100 offered. Case
                studies, role play, group studies and guest speakers, supervised
                by a qualified professional.
              </p>

              <ul className="flex flex-wrap gap-2 pt-0.5 text-[11px] font-bold text-[#FBECB0]">
                <li className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.07] border border-white/15">
                  <Check className="w-3 h-3 text-[#F6C915]" />
                  <span>Case studies &amp; role play</span>
                </li>
                <li className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.07] border border-white/15">
                  <Check className="w-3 h-3 text-[#F6C915]" />
                  <span>Qualified supervision</span>
                </li>
              </ul>
            </div>

            {/* Column 2: Real-life case studies */}
            <div className="group space-y-3 md:border-l md:border-white/15 md:pl-10">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <span className="text-4xl sm:text-[44px] font-black text-[#F6C915] tracking-tighter tabular-nums leading-none">
                    250
                  </span>
                  <div className="border-l-2 border-[#F6C915]/50 pl-3.5">
                    <h3 className="text-lg sm:text-xl font-black text-white tracking-tight leading-snug">
                      Real-life case studies
                    </h3>
                    <span className="text-[11px] font-bold text-[#FBECB0]/85 uppercase tracking-wider">
                      Clinical Hours · 10 Live Studies
                    </span>
                  </div>
                </div>
                <span className="w-9 h-9 rounded-xl bg-[#F6C915]/15 border border-[#F6C915]/35 group-hover:bg-[#F6C915] group-hover:text-[#071245] flex items-center justify-center text-[#F6C915] shrink-0 transition-colors">
                  <ClipboardCheck className="w-4 h-4" />
                </span>
              </div>

              <p className="text-xs sm:text-sm text-white/85 leading-relaxed font-medium">
                10 live case studies in the 250-hour clinical component. Practise
                food, lifestyle and supplement recommendations.
              </p>

              <ul className="flex flex-wrap gap-2 pt-0.5 text-[11px] font-bold text-[#FBECB0]">
                <li className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.07] border border-white/15">
                  <Check className="w-3 h-3 text-[#F6C915]" />
                  <span>10 live client case studies</span>
                </li>
                <li className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.07] border border-white/15">
                  <Check className="w-3 h-3 text-[#F6C915]" />
                  <span>Food &amp; supplement plans</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Compact Summary Footer Line */}
          <div className="mt-6 pt-4 border-t border-white/15 flex flex-wrap items-center justify-center gap-x-6 gap-y-1.5 text-[11px] font-bold text-white/80">
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#F6C915]" />
              <span>300+ Combined Practical &amp; Clinical Hours</span>
            </span>
            <span className="hidden sm:inline text-white/25">·</span>
            <span>Supervised by Qualified R.H.N. Mentors</span>
            <span className="hidden sm:inline text-white/25">·</span>
            <span>Real-World Client Readiness</span>
          </div>
        </div>
      </section>
    </>
  );
}

export function DiplomaCareers() {
  return (
    <>
      {/* ====================================================================
          05. CAREER PATHWAYS (R.H.N. Designation + 10 Unsplash Career Cards)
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

          {/* 10 Career Cards Grid with Copyright-Free Unsplash Backgrounds */}
          <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4">
            {DIPLOMA_CAREER_PATHWAYS.map((career) => {
              const Icon = iconMap[career.iconName];
              return (
                <div
                  key={career.title}
                  className="group relative rounded-2xl overflow-hidden border border-slate-200/90 hover:border-[#F6C915] min-h-[155px] sm:min-h-[175px] p-4 sm:p-5 shadow-sm hover:shadow-[0_14px_30px_-8px_rgba(7,18,69,0.28)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between text-white bg-[#071245]"
                >
                  {/* Unsplash Background Image */}
                  <Image
                    src={career.image}
                    alt={career.title}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />

                  {/* Deep Navy Gradient Overlay for Crisp Readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071245]/95 via-[#071245]/75 to-[#071245]/45 group-hover:from-[#071245]/90 group-hover:via-[#071245]/65 transition-all pointer-events-none" />

                  <div className="relative z-10 w-9 h-9 rounded-xl bg-white/15 backdrop-blur-md border border-white/25 group-hover:bg-[#F6C915] group-hover:border-[#F6C915] flex items-center justify-center text-[#F6C915] group-hover:text-[#071245] transition-colors shadow-xs">
                    <Icon className="w-4 h-4" />
                  </div>

                  <p className="relative z-10 text-xs sm:text-[13.5px] font-black text-white leading-snug drop-shadow-xs">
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
