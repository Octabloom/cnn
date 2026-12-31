"use client";

import React, { useState } from "react";
import { DIPLOMA_INFO, DIPLOMA_STUDY_OPTIONS } from "@/data/diplomaData";
import { isValidEmail, isValidPhone, isValidName } from "@/lib/validation";
import { submitLeadToAdmin } from "@/lib/leadSubmission";
import {
  ShieldCheck,
  AlertCircle,
  ChevronDown,
  ArrowRight,
  Check,
  Phone,
  RotateCcw,
  Loader2,
} from "lucide-react";

export function DiplomaConversationForm({
  formSource = "Diploma Hero Conversation Form",
  compact = false,
}: {
  formSource?: string;
  compact?: boolean;
}) {
  const [studyPreference, setStudyPreference] = useState<string>("");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState<{
    studyPreference?: string;
    fullName?: string;
    email?: string;
    phone?: string;
  }>({});
  const [attemptedSubmit, setAttemptedSubmit] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    const newErrors: {
      studyPreference?: string;
      fullName?: string;
      email?: string;
      phone?: string;
    } = {};
    if (!studyPreference) {
      newErrors.studyPreference = "Please select your preferred study format.";
    }
    if (!isValidName(fullName)) {
      newErrors.fullName = "Please enter your full name.";
    }
    if (!isValidEmail(email)) {
      newErrors.email = "Please enter a valid email address.";
    }
    if (!isValidPhone(phone)) {
      newErrors.phone = "Please enter a valid phone number.";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAttemptedSubmit(true);
    if (validate()) {
      setIsSubmitting(true);
      await submitLeadToAdmin({
        formSource,
        fullName,
        email,
        phone,
        motivation: studyPreference,
        certificateType: "Natural Nutrition Diploma Program (R.H.N.)",
        readyOctober14: "Natural Nutrition Diploma · Full-Time / Part-Time (EST)",
      });
      setIsSubmitting(false);
      setIsSubmitted(true);
    }
  };

  if (isSubmitted) {
    return (
      <div className="bg-white/95 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-5 sm:p-6 border border-white shadow-[inset_0_1.5px_0_#FFFFFF,0_15px_40px_-10px_rgba(7,18,69,0.18)] relative text-left flex flex-col gap-3.5 animate-in fade-in zoom-in-95 duration-300">
        <div className="flex flex-col items-center text-center pb-3 border-b border-slate-200/80 pt-2">
          <div
            className="w-14 h-14 rounded-full flex items-center justify-center mb-2.5 shadow-[0_12px_25px_-5px_rgba(22,163,74,0.55),inset_-4px_-6px_12px_rgba(3,44,22,0.85),inset_2px_2px_5px_rgba(255,255,255,0.7)]"
            style={{
              background:
                "radial-gradient(circle at 35% 28%, #86EFAC 0%, #22C55E 30%, #16A34A 58%, #15803D 80%, #064E3B 100%)",
            }}
          >
            <Check className="w-7 h-7 text-white stroke-[3.5]" />
          </div>

          <h3 className="text-base sm:text-lg font-black text-[#071245] leading-tight">
            Thank You{fullName ? `, ${fullName}` : ""}!
          </h3>
          <p className="text-[11px] sm:text-xs text-[#071245]/80 font-bold mt-1">
            Your Program Conversation request has been received.
          </p>
        </div>

        <div className="bg-slate-50 rounded-2xl p-3.5 border border-slate-200/80 space-y-2 text-xs">
          <div className="flex justify-between items-center text-[11px] pb-1.5 border-b border-slate-200/60">
            <span className="text-slate-500 font-bold">Program:</span>
            <span className="text-[#071245] font-black">Natural Nutrition Diploma</span>
          </div>
          <div className="flex justify-between items-center text-[11px] pb-1.5 border-b border-slate-200/60">
            <span className="text-slate-500 font-bold">Study Format:</span>
            <span className="text-[#071245] font-black truncate max-w-[190px]">{studyPreference}</span>
          </div>
          <div className="flex justify-between items-center text-[11px] pb-1.5 border-b border-slate-200/60">
            <span className="text-slate-500 font-bold">Confirmation Email:</span>
            <span className="text-[#071245] font-black truncate max-w-[190px]">{email}</span>
          </div>
          <div className="flex justify-between items-center text-[11px]">
            <span className="text-slate-500 font-bold">Phone:</span>
            <span className="text-[#071245] font-black">{phone}</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-slate-200/80">
          <a
            href={`tel:${DIPLOMA_INFO.phoneRaw}`}
            className="text-[11px] font-black text-[#071245] hover:text-[#B87503] flex items-center gap-1 transition-colors"
          >
            <Phone className="w-3 h-3 text-[#B87503]" />
            <span>Call {DIPLOMA_INFO.phoneFormatted}</span>
          </a>

          <button
            type="button"
            onClick={() => {
              setIsSubmitted(false);
              setAttemptedSubmit(false);
              setErrors({});
              setFullName("");
              setEmail("");
              setPhone("");
              setStudyPreference("");
            }}
            className="text-[11px] font-bold text-slate-400 hover:text-[#071245] flex items-center gap-1 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Send another</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`bg-white/95 backdrop-blur-xl rounded-2xl sm:rounded-3xl ${
        compact ? "p-4 sm:p-5" : "p-4 sm:p-6"
      } border border-white shadow-[inset_0_1.5px_0_#FFFFFF,0_15px_40px_-10px_rgba(7,18,69,0.2)] relative text-left`}
    >
      {/* Top Status Badges */}
      <div className="flex items-center justify-between gap-1.5 mb-2 sm:mb-2.5">
        <span className="inline-flex items-center gap-1.5 text-[10.5px] sm:text-xs font-black uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full border border-emerald-200/80 shadow-2xs">
          <ShieldCheck className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-emerald-700" />
          <span>No Obligation</span>
        </span>
        <span className="text-[9.5px] sm:text-xs font-black px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full text-[#8A6208] bg-amber-50 border border-amber-200/80 flex items-center gap-1.5 shadow-2xs">
          <span className="w-1.5 h-1.5 rounded-full bg-[#DEAB07] animate-pulse" />
          <span>R.H.N. Pathway</span>
        </span>
      </div>

      <h3 className="text-base sm:text-xl font-black text-[#071245] leading-tight mb-0.5 sm:mb-1">
        Book a Program Conversation
      </h3>
      <p className="text-[11px] sm:text-[12.5px] text-slate-600 font-semibold mb-2.5 sm:mb-3">
        Ask about the 18 courses, schedules &amp; flexible payment options.
      </p>

      <form onSubmit={handleSubmit} className="space-y-2.5 sm:space-y-3">
        {/* Study Format Dropdown */}
        <div>
          <label
            htmlFor={`${formSource}-study`}
            className="block text-[10px] sm:text-[11px] font-black uppercase tracking-wider text-[#071245] mb-1"
          >
            Preferred Study Format
          </label>
          <div className="relative">
            <select
              id={`${formSource}-study`}
              value={studyPreference}
              onChange={(e) => {
                setStudyPreference(e.target.value);
                if (errors.studyPreference)
                  setErrors({ ...errors, studyPreference: undefined });
              }}
              className={`w-full appearance-none rounded-xl border bg-slate-50/90 px-3.5 py-2 sm:py-2.5 pr-9 text-xs sm:text-sm font-bold text-[#071245] transition-all focus:outline-none focus:bg-white focus:ring-2 ${
                attemptedSubmit && errors.studyPreference
                  ? "border-red-500 ring-red-200"
                  : "border-slate-300/90 focus:border-[#071245] focus:ring-[#F6C915]/40"
              }`}
            >
              <option value="" disabled>
                Select full-time or part-time...
              </option>
              {DIPLOMA_STUDY_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.title}>
                  {opt.title}
                </option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 text-[#071245] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
          {attemptedSubmit && errors.studyPreference && (
            <p className="text-[11px] text-red-600 font-bold mt-1 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> {errors.studyPreference}
            </p>
          )}
        </div>

        {/* Full Name */}
        <div>
          <input
            type="text"
            placeholder="Your Full Name"
            aria-label="Your Full Name"
            value={fullName}
            onChange={(e) => {
              setFullName(e.target.value);
              if (errors.fullName) setErrors({ ...errors, fullName: undefined });
            }}
            className={`w-full rounded-xl border bg-slate-50/90 px-3.5 py-2 sm:py-2.5 text-xs sm:text-sm font-bold text-[#071245] placeholder:text-slate-400 transition-all focus:outline-none focus:bg-white focus:ring-2 ${
              attemptedSubmit && errors.fullName
                ? "border-red-500 ring-red-200"
                : "border-slate-300/90 focus:border-[#071245] focus:ring-[#F6C915]/40"
            }`}
          />
          {attemptedSubmit && errors.fullName && (
            <p className="text-[11px] text-red-600 font-bold mt-1 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> {errors.fullName}
            </p>
          )}
        </div>

        {/* Email & Phone */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div>
            <input
              type="email"
              placeholder="Email Address"
              aria-label="Email Address"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) setErrors({ ...errors, email: undefined });
              }}
              className={`w-full rounded-xl border bg-slate-50/90 px-3.5 py-2 sm:py-2.5 text-xs sm:text-sm font-bold text-[#071245] placeholder:text-slate-400 transition-all focus:outline-none focus:bg-white focus:ring-2 ${
                attemptedSubmit && errors.email
                  ? "border-red-500 ring-red-200"
                  : "border-slate-300/90 focus:border-[#071245] focus:ring-[#F6C915]/40"
              }`}
            />
            {attemptedSubmit && errors.email && (
              <p className="text-[11px] text-red-600 font-bold mt-1 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" /> {errors.email}
              </p>
            )}
          </div>

          <div>
            <input
              type="tel"
              placeholder="Phone Number"
              aria-label="Phone Number"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                if (errors.phone) setErrors({ ...errors, phone: undefined });
              }}
              className={`w-full rounded-xl border bg-slate-50/90 px-3.5 py-2 sm:py-2.5 text-xs sm:text-sm font-bold text-[#071245] placeholder:text-slate-400 transition-all focus:outline-none focus:bg-white focus:ring-2 ${
                attemptedSubmit && errors.phone
                  ? "border-red-500 ring-red-200"
                  : "border-slate-300/90 focus:border-[#071245] focus:ring-[#F6C915]/40"
              }`}
            />
            {attemptedSubmit && errors.phone && (
              <p className="text-[11px] text-red-600 font-bold mt-1 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" /> {errors.phone}
              </p>
            )}
          </div>
        </div>

        {/* Gold CTA Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="btn-skeuo-gold animate-shimmer w-full py-3 sm:py-3.5 rounded-2xl text-[#071245] font-black text-xs sm:text-sm tracking-wide flex items-center justify-center gap-2 shadow-md hover:scale-[1.01] active:scale-[0.99] transition-all cursor-pointer disabled:opacity-70"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Sending Request...</span>
            </>
          ) : (
            <>
              <span>Book a Program Conversation</span>
              <ArrowRight className="w-4 h-4 stroke-[3]" />
            </>
          )}
        </button>

        {/* Footer Micro Trust */}
        <div className="flex items-center justify-center gap-3 text-[10px] sm:text-[11px] text-slate-500 font-bold pt-0.5">
          <span className="flex items-center gap-1 text-emerald-700">
            <Check className="w-3 h-3 stroke-[3]" /> No Obligation
          </span>
          <span>•</span>
          <span>Flexible Payment Options</span>
        </div>
      </form>
    </div>
  );
}
