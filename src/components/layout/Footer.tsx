"use client";

import React, { useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Phone, Mail, Shield, X, MapPin, Sparkles, ArrowRight } from "lucide-react";
import { PROGRAM_INFO } from "@/data/programData";
import { DIPLOMA_INFO } from "@/data/diplomaData";

export function Footer() {
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);
  const pathname = usePathname();
  const isDiplomaPage = pathname?.startsWith("/diploma");
  const isHelcSubPage = pathname === "/HELC" || pathname === "/helc" || pathname === "/thank-you-helc";

  const navLinks = isDiplomaPage
    ? [
        { label: "HELC Home", href: "/" },
        { label: "About HELC", href: "/HELC" },
        { label: "Approach", href: "#approach" },
        { label: "Courses", href: "#courses" },
        { label: "Practical", href: "#practical" },
        { label: "Careers", href: "#careers" },
      ]
    : [
        { label: "About HELC", href: "/HELC" },
        { label: "Curriculum", href: isHelcSubPage ? "/#curriculum" : "#curriculum" },
        { label: "How It Works", href: isHelcSubPage ? "/#how-it-works" : "#how-it-works" },
        { label: "Instructor", href: isHelcSubPage ? "/#instructor" : "#instructor" },
        { label: "Testimonial", href: isHelcSubPage ? "/#testimonial" : "#testimonial" },
        { label: "Diploma", href: "/diploma", noFollow: true },
      ];

  return (
    <footer className="bg-gradient-to-b from-[#071245] to-[#03091F] text-white pt-12 sm:pt-14 pb-24 lg:pb-12 border-t border-[#F6C915]/25 shadow-[inset_0_1.5px_0_rgba(255,255,255,0.12)] relative z-20 overflow-hidden">
      {/* Subtle Top Gold Accent Line */}
      <div className="absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#F6C915]/60 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-8 pb-10 border-b border-white/10">
          
          {/* Brand & Mission (3 cols) */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            {/* CSNN Toronto Brand Lockup */}
            <Link href="/" className="flex items-center gap-2.5 sm:gap-3.5 group focus:outline-none shrink-0 py-0.5 select-none">
              {/* CSNN Toronto Logo Badge */}
              <div className="relative w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-xl overflow-hidden bg-white p-1 border-2 border-[#F6C915] shadow-lg shrink-0 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                <div className="relative w-full h-full">
                  <Image
                    src="/graphics/logo.jpg"
                    alt="CSNN Toronto - Canadian School of Natural Nutrition"
                    fill
                    sizes="(max-width: 640px) 48px, (max-width: 1024px) 56px, 64px"
                    className="object-contain"
                  />
                </div>
              </div>

              {/* Golden Vertical Divider Bar */}
              <div className="w-[2px] h-10 sm:h-12 lg:h-14 bg-gradient-to-b from-[#F6C915]/30 via-[#F6C915] to-[#F6C915]/30 shrink-0 rounded-full" />

              {/* Canadian School of Natural Nutrition, Toronto Lockup */}
              <div className="flex flex-col justify-center">
                <span className="text-[8.5px] sm:text-[9.5px] lg:text-[10.5px] font-black uppercase tracking-[0.14em] text-white/90 leading-tight">
                  CANADIAN SCHOOL OF
                </span>
                <span className="text-[8.5px] sm:text-[9.5px] lg:text-[10.5px] font-black uppercase tracking-[0.14em] text-white/90 leading-tight">
                  NATURAL NUTRITION
                </span>
                <span className="text-xl sm:text-2xl font-black text-white tracking-wider leading-none mt-0.5 group-hover:text-[#F6C915] transition-colors">
                  TORONTO
                </span>
                <span className="text-[8.5px] sm:text-[9.5px] font-semibold text-[#FBECB0] leading-tight mt-0.5 block">
                  {isDiplomaPage ? (
                    <>
                      Natural Nutrition Diploma Program <span className="text-white font-bold">· R.H.N.</span>
                    </>
                  ) : (
                    <>
                      Healthy Eating &amp; Lifestyle Certificate <span className="text-white font-bold">· Live Online</span>
                    </>
                  )}
                </span>
              </div>
            </Link>

            <p className="text-sm text-white/70 leading-relaxed max-w-sm font-normal">
              Canadian School of Natural Nutrition (CSNN) Toronto — teaching since 1994. Registered as a private career college under the Ontario Career Colleges Act, 2005.
            </p>

            <div className="flex items-start gap-2.5 text-xs text-[#FBECB0] font-semibold pt-1">
              <MapPin className="w-4 h-4 text-[#F6C915] shrink-0 mt-0.5" />
              <span>{DIPLOMA_INFO.address}</span>
            </div>
          </div>

          {/* Navigation Links in 2-Column Grid (3 cols) */}
          <div className="lg:col-span-3 flex flex-col gap-3.5">
            <span className="text-xs font-black uppercase tracking-widest text-[#F6C915]">
              Explore Program
            </span>
            <nav aria-label="Footer Navigation" className="grid grid-cols-2 gap-x-4 gap-y-2.5">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  rel={"noFollow" in link && link.noFollow ? "nofollow" : undefined}
                  className="text-[13px] text-white/80 hover:text-[#F6C915] font-semibold transition-colors inline-flex items-center gap-1.5 group w-fit"
                >
                  <ArrowRight className="w-3 h-3 text-[#F6C915]/70 group-hover:translate-x-0.5 group-hover:text-[#F6C915] transition-all shrink-0" />
                  <span>{link.label}</span>
                </Link>
              ))}
            </nav>
            <div className="pt-1">
              <Link
                href={
                  isDiplomaPage
                    ? "#book-conversation"
                    : isHelcSubPage
                      ? "#qualifier-card"
                      : "#register"
                }
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F6C915]/15 hover:bg-[#F6C915] text-[#F6C915] hover:text-[#071245] border border-[#F6C915]/40 text-xs font-black transition-all group"
              >
                <span>{isDiplomaPage ? "Book a Program Conversation" : `Register for ${PROGRAM_INFO.startDate}`}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Program Overview (3 cols) */}
          <div className="lg:col-span-3 flex flex-col gap-3.5">
            <span className="text-xs font-black uppercase tracking-widest text-[#F6C915] flex items-center gap-1.5">
              <Sparkles className="w-3 h-3" />
              This Program
            </span>
            <h4 className="text-base font-black text-white leading-snug">
              {isDiplomaPage ? DIPLOMA_INFO.programName : PROGRAM_INFO.programName}
            </h4>
            <p className="text-xs text-white/75 leading-relaxed font-normal">
              {isDiplomaPage ? (
                <>
                  18 comprehensive courses · 250 clinical hours · Full-time &amp; part-time live online options · Leads to the{" "}
                  <span className="text-[#F6C915] font-bold">R.H.N. designation</span>.
                </>
              ) : (
                <>
                  With Rasha Abu Rabi, BSc., MSc., R.H.N. · 10 live online workshops · 21 hours interactive learning · Starting{" "}
                  <span className="text-[#F6C915] font-bold">{PROGRAM_INFO.startDate}</span>.
                </>
              )}
            </p>
            <div className="pt-1">
              <span className="inline-block text-[11px] font-black px-3 py-1 rounded-full bg-white/10 text-[#FBECB0] border border-[#F6C915]/30 shadow-sm">
                {isDiplomaPage ? "Approved by CAHN-Pro, CANNP & NANP" : "Approved by canfitpro for 4 CECs"}
              </span>
            </div>
          </div>

          {/* Contact Details (3 cols) */}
          <div className="lg:col-span-3 flex flex-col gap-3.5">
            <span className="text-xs font-black uppercase tracking-widest text-[#F6C915]">
              Contact &amp; Inquiries
            </span>
            <a
              href={`tel:${PROGRAM_INFO.phoneRaw}`}
              className="flex items-center gap-2.5 text-sm text-white hover:text-[#F6C915] font-black transition-colors"
            >
              <div className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center border border-white/20">
                <Phone className="w-3.5 h-3.5 text-[#F6C915]" />
              </div>
              <span>{PROGRAM_INFO.phone}</span>
            </a>
            <a
              href={`mailto:${PROGRAM_INFO.email}`}
              className="flex items-center gap-2.5 text-sm text-white hover:text-[#F6C915] font-black transition-colors"
            >
              <div className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center border border-white/20">
                <Mail className="w-3.5 h-3.5 text-[#F6C915]" />
              </div>
              <span>{PROGRAM_INFO.email}</span>
            </a>
            <p className="text-xs text-white/50 mt-1 font-medium">
              Advisors available Monday to Friday during business hours EST.
            </p>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Privacy */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60 font-semibold">
          <p>© 2026 CSNN Toronto — Canadian School of Natural Nutrition. All rights reserved.</p>

          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setShowPrivacyModal(true)}
              className="hover:text-[#F6C915] transition-colors cursor-pointer underline text-xs font-bold"
            >
              Privacy Policy &amp; Terms
            </button>
            <a
              href="#about"
              className="hover:text-white transition-colors font-bold"
            >
              Back to Top ↑
            </a>
          </div>
        </div>

      </div>

      {/* Privacy Policy Frosted Modal */}
      {showPrivacyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-in fade-in duration-200">
          <div className="glass-card-light text-[#0F1F5C] rounded-[36px] max-w-lg w-full p-8 shadow-2xl relative max-h-[85vh] overflow-y-auto border-2 border-white">
            <button
              type="button"
              onClick={() => setShowPrivacyModal(false)}
              aria-label="Close Privacy Policy"
              className="absolute top-5 right-5 p-2 rounded-full hover:bg-gray-100 text-gray-500 hover:text-gray-800 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 text-[#A8780F] font-black text-sm mb-2">
              <Shield className="w-5 h-5 text-[#F6C915]" />
              <span>Privacy &amp; Data Protection</span>
            </div>

            <h3 className="text-2xl font-black text-[#13277A] mb-4">
              CSNN Toronto Privacy Statement
            </h3>

            <div className="space-y-3.5 text-xs sm:text-sm text-[#5B5440] leading-relaxed font-medium">
              <p>
                The Canadian School of Natural Nutrition (CSNN) Toronto respects your personal privacy. Any information submitted regarding the Healthy Eating &amp; Lifestyle Certificate is strictly used for course registration inquiries, advisement, and administrative enrollment communication.
              </p>
              <p>
                <strong>Security &amp; Encryption:</strong> All applicant details submitted through our official forms are safeguarded with industry-standard TLS encryption and delivered directly to the CSNN Toronto admissions office.
              </p>
              <p>
                We do not sell, rent, or share personal contact data with third-party marketers. You may unsubscribe or request removal from program correspondence at any time by contacting{" "}
                <a href={`mailto:${PROGRAM_INFO.email}`} className="text-[#13277A] font-black underline">
                  {PROGRAM_INFO.email}
                </a>.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-gray-200/80 flex justify-end">
              <button
                type="button"
                onClick={() => setShowPrivacyModal(false)}
                className="btn-skeuo-primary px-7 h-11 rounded-full text-white font-black text-xs"
              >
                Close Notice
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
