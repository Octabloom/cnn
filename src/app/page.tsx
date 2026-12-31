import React from "react";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { HeroSection } from "@/components/sections/HeroSection";
import { DiplomaApproach } from "@/components/sections/diploma/DiplomaApproach";
import { DiplomaCurriculum } from "@/components/sections/diploma/DiplomaCurriculum";
import { DiplomaPracticalAndCareers } from "@/components/sections/diploma/DiplomaPracticalAndCareers";
import { DiplomaWhyAndFaculty } from "@/components/sections/diploma/DiplomaWhyAndFaculty";
import { DiplomaGraduates } from "@/components/sections/diploma/DiplomaGraduates";
import { DiplomaCTAAndCertificates } from "@/components/sections/diploma/DiplomaCTAAndCertificates";
import { Footer } from "@/components/layout/Footer";
import { StickyRegistrationBar } from "@/components/layout/StickyRegistrationBar";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#071245]">
      {/* 00. Top Announcement Bar */}
      <AnnouncementBar />

      {/* 01. Sticky Header Navigation - Stays visible during entire page scroll */}
      <Header />

      {/* 02. Above-The-Fold Diploma Hero Section (keeps original Toronto skyline image) */}
      <div className="w-full flex flex-col relative">
        <HeroSection />
      </div>

      {/* Main Page Content */}
      <main className="flex-1">
        {/* 02. Interconnected Whole-Body Approach & What You Will Discover */}
        <DiplomaApproach />

        {/* 03. What You Will Study (18 Courses across 4 Modules) */}
        <DiplomaCurriculum />

        {/* 04 & 05. Practical Application & R.H.N. Career Pathways */}
        <DiplomaPracticalAndCareers />

        {/* 06 & 07. Why CSNN Toronto & Meet Your Faculty */}
        <DiplomaWhyAndFaculty />

        {/* 08. Hear It From Our Graduates */}
        <DiplomaGraduates />

        {/* 09 & 10. Book a Program Conversation & Certificate Options */}
        <DiplomaCTAAndCertificates />
      </main>

      {/* Global Institutional Footer */}
      <Footer />

      {/* Floating Bottom Action Dock with Dismiss Cross */}
      <StickyRegistrationBar />
    </div>
  );
}
