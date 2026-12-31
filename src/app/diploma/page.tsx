import React from "react";
import type { Metadata } from "next";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { DiplomaHeroSection } from "@/components/sections/diploma/DiplomaHeroSection";
import { DiplomaApproach } from "@/components/sections/diploma/DiplomaApproach";
import { DiplomaCurriculum } from "@/components/sections/diploma/DiplomaCurriculum";
import { DiplomaPractical, DiplomaCareers } from "@/components/sections/diploma/DiplomaPracticalAndCareers";
import { DiplomaWhyAndFaculty } from "@/components/sections/diploma/DiplomaWhyAndFaculty";
import { DiplomaGraduates } from "@/components/sections/diploma/DiplomaGraduates";
import {
  DiplomaCertificateOptions,
  DiplomaAdmissionsCTA,
} from "@/components/sections/diploma/DiplomaCTAAndCertificates";
import { Footer } from "@/components/layout/Footer";
import { StickyRegistrationBar } from "@/components/layout/StickyRegistrationBar";

export const metadata: Metadata = {
  title: "Natural Nutrition Diploma Program (R.H.N.) | CSNN Toronto Campus",
  description:
    "Beyond Nutrition. Embrace a Whole-Body Approach. Explore CSNN Toronto's 18-course, 250-clinical-hour Natural Nutrition Diploma Program and earn your Registered Holistic Nutritionist (R.H.N.) designation.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
};

export default function DiplomaPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#071245]">
      {/* 00. Top Announcement Bar */}
      <AnnouncementBar />

      {/* 01. Sticky Header Navigation */}
      <Header />

      {/* 02. Above-The-Fold Diploma Hero Section */}
      <div className="w-full flex flex-col relative">
        <DiplomaHeroSection />
      </div>

      {/* Main Page Content */}
      <main className="flex-1">
        {/* 02. Interconnected Whole-Body Approach & What You Will Discover */}
        <DiplomaApproach />

        {/* 03. What You Will Study (18 Courses across 4 Modules) */}
        <DiplomaCurriculum />

        {/* 04. Practical Application */}
        <DiplomaPractical />

        {/* 05. Additional Learning Pathways (Certificates) */}
        <DiplomaCertificateOptions />

        {/* 06. R.H.N. Career Pathways */}
        <DiplomaCareers />

        {/* 07 & 08. Why CSNN Toronto & Meet Your Faculty */}
        <DiplomaWhyAndFaculty />

        {/* 09. Hear It From Our Graduates */}
        <DiplomaGraduates />

        {/* 10. Admissions & Program Guidance CTA */}
        <DiplomaAdmissionsCTA />
      </main>

      {/* Global Institutional Footer */}
      <Footer />

      {/* Floating Bottom Action Dock with Dismiss Cross */}
      <StickyRegistrationBar />
    </div>
  );
}
