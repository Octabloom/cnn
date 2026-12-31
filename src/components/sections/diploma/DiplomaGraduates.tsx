"use client";

import React, { useState } from "react";
import { DIPLOMA_TESTIMONIALS } from "@/data/testimonialData";
import {
  Quote,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Star,
  CheckCircle2,
} from "lucide-react";

function getInitials(name: string): string {
  const clean = name.replace(/,.*$/, "").trim();
  const parts = clean.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "CS";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export function DiplomaGraduates() {
  const [page, setPage] = useState(0);
  const pageSize = 3;
  const totalPages = Math.ceil(DIPLOMA_TESTIMONIALS.length / pageSize);

  const visibleTestimonials = DIPLOMA_TESTIMONIALS.slice(
    page * pageSize,
    page * pageSize + pageSize
  );

  const handlePrev = () => {
    setPage((prev) => (prev - 1 + totalPages) % totalPages);
  };

  const handleNext = () => {
    setPage((prev) => (prev + 1) % totalPages);
  };

  return (
    <section
      id="testimonials"
      data-screen-label="08 Hear It From Our Graduates"
      className="py-14 sm:py-16 lg:py-20 bg-gradient-to-b from-slate-50/70 via-white to-slate-50/60 border-b border-slate-200/80 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header + Carousel Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-9 sm:mb-11">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FEF9C3]/80 text-[#854D0E] text-[11px] sm:text-xs font-black tracking-widest uppercase mb-3 border border-[#F6C915]/60 shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 text-[#B87503]" />
              <span>REAL CSNN TORONTO GRADUATES</span>
            </div>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-[#071245] tracking-[-0.03em] leading-tight">
              Hear it from our graduates
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600 font-medium leading-relaxed">
              Discover how CSNN Toronto&apos;s live online community, faculty
              mentorship and holistic curriculum shaped real careers.
            </p>
          </div>

          <div className="flex items-center gap-3 self-start lg:self-end">
            <div className="hidden sm:flex items-center gap-1.5 mr-1">
              {Array.from({ length: totalPages }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setPage(idx)}
                  aria-label={`View graduate stories page ${idx + 1}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    page === idx
                      ? "w-6 bg-[#071245]"
                      : "w-2 bg-slate-300 hover:bg-slate-400"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous graduate stories"
              className="w-10 h-10 rounded-full bg-white border border-slate-200 hover:border-[#071245] text-[#071245] flex items-center justify-center shadow-2xs transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-xs font-black text-slate-500 px-1 tabular-nums">
              {page + 1} / {totalPages}
            </span>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next graduate stories"
              className="w-10 h-10 rounded-full bg-[#071245] hover:bg-[#0E257E] text-[#F6C915] flex items-center justify-center shadow-sm transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 3-Column Graduate Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {visibleTestimonials.map((item) => (
            <article
              key={item.id}
              className="group rounded-3xl bg-white border border-slate-200/90 hover:border-[#F6C915]/80 p-6 sm:p-7 shadow-[0_10px_30px_-12px_rgba(7,18,69,0.07)] hover:shadow-[0_18px_40px_-14px_rgba(7,18,69,0.13)] hover:-translate-y-0.5 transition-all duration-300 flex flex-col justify-between gap-5"
            >
              <div>
                {/* Top Rating + Highlight Chip */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-0.5 text-[#F6C915]">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star key={n} className="w-3.5 h-3.5 fill-[#F6C915]" />
                    ))}
                  </div>
                  {item.highlightChip ? (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#FEF9C3]/80 border border-[#F6C915]/50 text-[10px] font-black text-[#854D0E] tracking-wide truncate max-w-[180px]">
                      {item.highlightChip}
                    </span>
                  ) : (
                    <Quote className="w-5 h-5 text-[#071245]/20" />
                  )}
                </div>

                {item.headline && (
                  <h3 className="text-base sm:text-[17px] font-black text-[#071245] leading-snug mb-2.5 flex items-start gap-2">
                    <Quote className="w-4 h-4 text-[#F6C915] shrink-0 mt-1" />
                    <span>{item.headline}</span>
                  </h3>
                )}

                <p className="text-xs sm:text-[13.5px] text-slate-600 font-medium leading-relaxed line-clamp-6">
                  {item.quote}
                </p>
              </div>

              {/* Author Footer with Monogram Avatar */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-full bg-[#071245] text-[#F6C915] flex items-center justify-center text-xs font-black shrink-0 shadow-2xs">
                    {getInitials(item.name)}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs sm:text-sm font-black text-[#071245] truncate">
                      {item.name}
                    </p>
                    <p className="text-[11px] font-bold text-[#B87503] truncate">
                      {item.role}
                    </p>
                  </div>
                </div>
                <CheckCircle2 className="w-4 h-4 text-[#1B7A42] shrink-0" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
