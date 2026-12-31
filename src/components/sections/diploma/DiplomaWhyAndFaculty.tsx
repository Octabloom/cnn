import React from "react";
import Image from "next/image";
import {
  DIPLOMA_INFO,
  DIPLOMA_WHY_CSNN,
  DIPLOMA_FACULTY,
  WhyCSNNItem,
} from "@/data/diplomaData";
import {
  Video,
  Users,
  Clock,
  BookOpen,
  HeartHandshake,
  Award,
  ShieldCheck,
  GraduationCap,
  Sparkles,
} from "lucide-react";

const whyIconMap: Record<WhyCSNNItem["iconName"], React.ElementType> = {
  video: Video,
  users: Users,
  clock: Clock,
  book: BookOpen,
  heart: HeartHandshake,
  award: Award,
};

export function DiplomaWhyAndFaculty() {
  return (
    <>
      {/* ====================================================================
          06. WHY CSNN TORONTO (Compact Cardless Layout with Background Image)
          ==================================================================== */}
      <section
        id="why-csnn"
        data-screen-label="06 Why CSNN Toronto"
        className="py-10 sm:py-12 bg-[#071245] text-white border-b border-white/10 relative overflow-hidden"
      >
        {/* Serene Wellness Background Image + Balanced Navy Overlay */}
        <div className="absolute inset-0 z-0 pointer-events-none select-none">
          <Image
            src="/images/helc-meditation-bg.jpg"
            alt="CSNN Toronto holistic wellness lifestyle background"
            fill
            sizes="100vw"
            className="object-cover object-center opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#071245]/82 via-[#09154C]/65 to-[#040A28]/78" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Balanced Editorial Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b border-white/20">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-[#F6C915]/45 text-[#F6C915] text-[11px] font-black tracking-widest uppercase mb-2 shadow-xs">
                <Sparkles className="w-3.5 h-3.5" />
                <span>ESTABLISHED 1994</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-[38px] font-black text-white tracking-[-0.03em] leading-tight drop-shadow-xs">
                Why CSNN Toronto
              </h2>
            </div>

            <p className="text-xs sm:text-sm text-white/90 font-medium max-w-md leading-relaxed drop-shadow-2xs">
              Over three decades of holistic nutrition leadership—combining live
              interactive education with flexible scheduling and lifelong alumni
              support.
            </p>
          </div>

          {/* 6 Well-Proportioned Cardless Editorial Feature Blocks */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 lg:gap-x-10 gap-y-5 py-6">
            {DIPLOMA_WHY_CSNN.map((item, idx) => {
              const Icon = whyIconMap[item.iconName];
              return (
                <div
                  key={item.title}
                  className="group flex flex-col gap-2 pt-3 border-t border-white/25 hover:border-[#F6C915] transition-colors"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="w-9 h-9 rounded-xl bg-[#F6C915]/15 backdrop-blur-sm border border-[#F6C915]/35 group-hover:bg-[#F6C915] group-hover:border-[#F6C915] flex items-center justify-center shrink-0 transition-colors text-[#F6C915] group-hover:text-[#071245]">
                        <Icon className="w-4 h-4" />
                      </span>
                      <h3 className="text-base font-black text-white tracking-tight">
                        {item.title}
                      </h3>
                    </div>
                    <span className="text-xs font-black text-white/45 group-hover:text-[#F6C915] transition-colors tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>

                  <p className="text-xs sm:text-[13px] text-white/90 font-medium leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Accreditation Strip */}
          <div className="pt-1 flex justify-center">
            <div className="inline-flex flex-col sm:flex-row items-center justify-center gap-2 text-center px-4 py-2 rounded-2xl sm:rounded-full bg-[#071245]/60 backdrop-blur-md border border-white/20 shadow-sm">
              <ShieldCheck className="w-4.5 h-4.5 text-[#4ADE80] shrink-0" />
              <p className="text-xs font-bold text-[#FBECB0]">
                {DIPLOMA_INFO.accreditationNote}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          07. MEET YOUR FACULTY (4 Cards)
          ==================================================================== */}
      <section
        id="faculty"
        data-screen-label="07 Meet Your Faculty"
        className="py-12 sm:py-16 lg:py-20 bg-white border-b border-slate-200/80 relative overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-2xl mb-8 sm:mb-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-50 text-[#B87503] text-[11px] sm:text-xs font-black tracking-widest uppercase mb-3 border border-slate-200 shadow-2xs">
              <GraduationCap className="w-3.5 h-3.5 text-[#F6C915]" />
              <span>EXPERT EDUCATORS &amp; PRACTITIONERS</span>
            </div>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-[#071245] tracking-[-0.03em] leading-tight">
              Meet your faculty
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 font-medium">
              Learn directly from Registered Holistic Nutritionists, scientists,
              and clinical supervisors dedicated to your growth.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {DIPLOMA_FACULTY.map((member) => (
              <div
                key={member.name}
                className="rounded-2xl sm:rounded-3xl bg-[#F8FAFC] border border-slate-200/90 overflow-hidden shadow-[0_8px_24px_-8px_rgba(7,18,69,0.08)] hover:-translate-y-1 transition-all flex flex-col"
              >
                {/* Portrait / Visual Header */}
                <div className="relative aspect-[4/4] w-full bg-gradient-to-br from-[#071245] via-[#0E226B] to-[#040A28] overflow-hidden flex items-center justify-center">
                  {member.image ? (
                    <Image
                      src={member.image}
                      alt={`${member.name}, ${member.designation}`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover object-top"
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center text-center p-6">
                      <div className="w-20 h-20 rounded-full bg-white/10 border-2 border-[#F6C915]/60 flex items-center justify-center mb-3 shadow-inner">
                        <span className="text-2xl font-black text-[#F6C915] tracking-wider">
                          {member.initials}
                        </span>
                      </div>
                      <span className="text-[11px] font-black uppercase tracking-widest text-white/70">
                        CSNN Toronto Faculty
                      </span>
                    </div>
                  )}
                  <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#071245]/80 to-transparent pointer-events-none" />
                </div>

                {/* Member Details */}
                <div className="p-4 sm:p-5 flex-1 flex flex-col gap-1 bg-white">
                  <h3 className="text-base font-black text-[#071245] leading-snug">
                    {member.name}
                  </h3>
                  <span className="text-xs font-black text-[#B87503]">
                    {member.designation}
                  </span>
                  <p className="text-xs text-slate-600 font-medium leading-relaxed mt-1">
                    {member.specialty}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
