"use client";

import React, { useState } from "react";
import { DIPLOMA_TESTIMONIALS } from "@/data/testimonialData";
import { Quote, ChevronLeft, ChevronRight, Sparkles, Star } from "lucide-react";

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
      className="py-12 sm:py-16 lg:py-20 bg-white border-b border-slate-200/80 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header + Carousel Controls */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-50 text-[#B87503] text-[11px] sm:text-xs font-black tracking-widest uppercase mb-3 border border-slate-200 shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 text-[#F6C915]" />
              <span>REAL CSNN TORONTO GRADUATES</span>
            </div>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-[#071245] tracking-[-0.03em] leading-tight">
              Hear it from our graduates
            </h2>
          </div>

          <div className="flex items-center gap-2.5 self-start sm:self-end">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous graduate stories"
              className="w-10 h-10 rounded-full bg-white border border-slate-200 hover:border-[#071245] text-[#071245] flex items-center justify-center shadow-2xs transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-xs font-black text-slate-500 px-1">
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
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {visibleTestimonials.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl sm:rounded-3xl bg-[#F8FAFC] border border-slate-200/90 p-5 sm:p-6 shadow-[0_8px_24px_-8px_rgba(7,18,69,0.06)] flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-0.5 text-[#F6C915]">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star key={n} className="w-3.5 h-3.5 fill-[#F6C915]" />
                    ))}
                  </div>
                  <Quote className="w-5 h-5 text-[#071245]/20" />
                </div>

                {item.headline && (
                  <h3 className="text-sm sm:text-base font-black text-[#071245] leading-snug mb-2">
                    &ldquo;{item.headline}&rdquo;
                  </h3>
                )}

                <p className="text-xs sm:text-[13px] text-slate-600 font-medium leading-relaxed line-clamp-6">
                  {item.quote}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-200/80">
                <p className="text-xs sm:text-sm font-black text-[#071245]">
                  {item.name}
                </p>
                <p className="text-[11px] font-bold text-[#B87503]">
                  {item.role}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
