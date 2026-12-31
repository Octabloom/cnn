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
          06. WHY CSNN TORONTO (Warm Cream / Gold Band + 6 Cards)
          ==================================================================== */}
      <section
        id="why-csnn"
        data-screen-label="06 Why CSNN Toronto"
        className="py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-[#FFFDF5] via-[#FEF9C3]/35 to-[#FFFDF5] border-b border-slate-200/80 relative overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-2xl mb-8 sm:mb-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white text-[#B87503] text-[11px] sm:text-xs font-black tracking-widest uppercase mb-3 border border-[#F6C915]/50 shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 text-[#F6C915]" />
              <span>ESTABLISHED 1994</span>
            </div>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-[#071245] tracking-[-0.03em] leading-tight">
              Why CSNN Toronto
            </h2>
          </div>

          {/* 6 Feature Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {DIPLOMA_WHY_CSNN.map((item) => {
              const Icon = whyIconMap[item.iconName];
              return (
                <div
                  key={item.title}
                  className="rounded-2xl sm:rounded-[24px] bg-white border border-slate-200/90 p-5 sm:p-6 shadow-[inset_0_2px_0_#FFFFFF,0_10px_25px_-10px_rgba(7,18,69,0.08)] hover:-translate-y-0.5 hover:border-[#F6C915] transition-all flex flex-col gap-2.5"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#FEF9C3] border border-[#F6C915]/60 flex items-center justify-center text-[#B87503] shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base sm:text-lg font-black text-[#071245]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Accreditation Bar */}
          <div className="mt-8 sm:mt-10 rounded-2xl bg-white/90 border border-[#F6C915]/50 px-5 py-4 flex flex-col sm:flex-row items-center justify-center gap-2.5 text-center shadow-2xs">
            <ShieldCheck className="w-5 h-5 text-[#1B7A42] shrink-0" />
            <p className="text-xs sm:text-sm font-bold text-[#071245]">
              {DIPLOMA_INFO.accreditationNote}
            </p>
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
