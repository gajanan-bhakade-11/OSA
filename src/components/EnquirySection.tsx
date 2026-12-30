"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ShieldCheck,
  MessageCircle,
  PhoneCall,
} from "lucide-react";
import { CourseItem } from "@/data/academyData";
import { getWhatsAppUrl, siteConfig } from "@/config/siteConfig";
import { FadeInUp, ScientificBackdrop } from "./MotionPrimitives";

interface EnquirySectionProps {
  preselectedCourse?: CourseItem["id"];
}

interface FormState {
  studentName: string;
  parentName: string;
  mobile: string;
  email: string;
  currentClass: string;
  interestedCourse: string;
  preferredBatch: string;
  message: string;
}

const initialFormState: FormState = {
  studentName: "",
  parentName: "",
  mobile: "",
  email: "",
  currentClass: "Class 11",
  interestedCourse: "MHT-CET",
  preferredBatch: "Morning Batch",
  message: "",
};

export function EnquirySection({ preselectedCourse }: EnquirySectionProps) {
  const [form, setForm] = useState<FormState>(initialFormState);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [successRef, setSuccessRef] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedCourse) {
      setForm((prev) => ({ ...prev, interestedCourse: preselectedCourse }));
    }
  }, [preselectedCourse]);

  const validateClient = (): Record<string, string> => {
    const nextErrors: Record<string, string> = {};
    if (form.studentName.trim().length < 2) {
      nextErrors.studentName = "Please enter the student's full name.";
    }
    if (form.parentName.trim().length < 2) {
      nextErrors.parentName = "Please enter the parent/guardian's name.";
    }
    const cleanMobile = form.mobile.replace(/\D/g, "");
    const normalizedMobile =
      cleanMobile.startsWith("91") && cleanMobile.length === 12
        ? cleanMobile.slice(2)
        : cleanMobile;
    if (!/^[6-9]\d{9}$/.test(normalizedMobile)) {
      nextErrors.mobile = "Enter a valid 10-digit Indian mobile number (starting with 6–9).";
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Enter a valid email address or leave blank.";
    }
    return nextErrors;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
    if (submitError) setSubmitError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const payload = await response.json();
      if (!response.ok || !payload.ok) {
        if (payload.fieldErrors) {
          setErrors(payload.fieldErrors);
        }
        setSubmitError(
          payload.error || "Unable to submit enquiry right now. Please try WhatsApp or phone."
        );
        return;
      }

      setSuccessRef(payload.referenceId);
      setForm(initialFormState);
      setErrors({});
    } catch {
      setSubmitError(
        "Network error while connecting to the enquiry server. Please try again or reach us on WhatsApp."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputBase =
    "w-full rounded-xl bg-[#161719] border border-[#303136] px-4 py-3 text-sm text-white placeholder-[#777B84] focus:outline-none focus:border-[#FF7043] focus:ring-2 focus:ring-[#FF7043]/20 transition-all";

  return (
    <section
      id="enquiry"
      className="relative py-20 sm:py-28 bg-gradient-to-b from-[#101114] via-[#161719] to-[#101114] border-y border-[#303136] overflow-hidden"
    >
      <ScientificBackdrop variant="subtle" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#FF7043]/[0.05] blur-[140px]"
      />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Copy & Trust Details */}
          <FadeInUp className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#303136] bg-[#222222] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#FF7043]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF7043]" />
              Admissions &amp; Counselling
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-white leading-[1.15]">
              Your Journey Towards{" "}
              <span className="gradient-text-orange">Success Starts Here.</span>
            </h2>

            <p className="text-base sm:text-lg text-[#A5A7AE] leading-relaxed">
              Take the first step towards your academic goals. Connect with Octopus Science Academy
              and explore the right preparation program for you.
            </p>

            <div className="space-y-4 pt-2">
              <div className="rounded-2xl bg-[#222222] border border-[#303136] p-5 flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#292929] border border-[#303136] text-[#FF7043]">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-sm font-bold text-white">
                    Academic Guidance Session
                  </h3>
                  <p className="text-xs sm:text-sm text-[#A5A7AE] mt-1 leading-relaxed">
                    Speak with our counsellors regarding Class 11 &amp; 12 Science integration,
                    batch schedules, and MHT-CET / JEE / NEET track selection.
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-2xl bg-[#222222] border border-[#FF7043]/40 px-5 py-3.5 text-sm font-semibold text-white hover:bg-[#292929] hover:border-[#FF7043] transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-[#FF7043]" />
                  WhatsApp Enquiry
                </a>
                <a
                  href={siteConfig.contact.phoneHref}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-2xl bg-[#222222] border border-[#303136] px-5 py-3.5 text-sm font-semibold text-white hover:bg-[#292929] hover:border-[#FF7043]/40 transition-colors"
                >
                  <PhoneCall className="h-4 w-4 text-[#FF7043]" />
                  Call Counselling Desk
                </a>
              </div>
            </div>
          </FadeInUp>

          {/* Right Form Card */}
          <FadeInUp delay={0.1} className="lg:col-span-7">
            <div className="rounded-3xl bg-[#222222] border border-[#303136] p-6 sm:p-8 lg:p-10 shadow-[0_25px_70px_rgba(0,0,0,0.5)]">
              {successRef ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-10 text-center space-y-5"
                >
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#292929] border border-[#FF7043]/45 text-[#FF7043]">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-display text-2xl font-bold text-white">
                      Enquiry Submitted Successfully
                    </h3>
                    <p className="text-sm sm:text-base text-[#A5A7AE] max-w-md mx-auto">
                      Thank you for contacting Octopus Science Academy. Our academic counselling team
                      has received your details.
                    </p>
                  </div>
                  <div className="inline-block rounded-xl bg-[#161719] border border-[#303136] px-4 py-2.5 text-xs text-[#A5A7AE]">
                    Reference ID: <span className="font-mono font-bold text-white">{successRef}</span>
                  </div>
                  <div>
                    <button
                      type="button"
                      onClick={() => setSuccessRef(null)}
                      className="rounded-full bg-[#FF7043] hover:bg-[#FF5722] px-6 py-3 text-sm font-semibold text-white transition-colors"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {submitError && (
                    <div
                      role="alert"
                      className="rounded-2xl bg-red-500/10 border border-red-500/35 p-4 flex items-start gap-3 text-sm text-red-200"
                    >
                      <AlertCircle className="h-5 w-5 text-red-400 shrink-0 mt-0.5" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="studentName"
                        className="block text-xs font-semibold uppercase tracking-wider text-white/90 mb-2"
                      >
                        Student Name <span className="text-[#FF7043]">*</span>
                      </label>
                      <input
                        id="studentName"
                        name="studentName"
                        type="text"
                        required
                        value={form.studentName}
                        onChange={handleChange}
                        placeholder="Enter student's full name"
                        aria-invalid={Boolean(errors.studentName)}
                        aria-describedby={errors.studentName ? "studentName-error" : undefined}
                        className={inputBase}
                      />
                      {errors.studentName && (
                        <p id="studentName-error" className="mt-1.5 text-xs text-red-400">
                          {errors.studentName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="parentName"
                        className="block text-xs font-semibold uppercase tracking-wider text-white/90 mb-2"
                      >
                        Parent Name <span className="text-[#FF7043]">*</span>
                      </label>
                      <input
                        id="parentName"
                        name="parentName"
                        type="text"
                        required
                        value={form.parentName}
                        onChange={handleChange}
                        placeholder="Enter parent / guardian name"
                        aria-invalid={Boolean(errors.parentName)}
                        aria-describedby={errors.parentName ? "parentName-error" : undefined}
                        className={inputBase}
                      />
                      {errors.parentName && (
                        <p id="parentName-error" className="mt-1.5 text-xs text-red-400">
                          {errors.parentName}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="mobile"
                        className="block text-xs font-semibold uppercase tracking-wider text-white/90 mb-2"
                      >
                        Mobile Number <span className="text-[#FF7043]">*</span>
                      </label>
                      <input
                        id="mobile"
                        name="mobile"
                        type="tel"
                        inputMode="numeric"
                        required
                        value={form.mobile}
                        onChange={handleChange}
                        placeholder="10-digit mobile number"
                        aria-invalid={Boolean(errors.mobile)}
                        aria-describedby={errors.mobile ? "mobile-error" : undefined}
                        className={inputBase}
                      />
                      {errors.mobile && (
                        <p id="mobile-error" className="mt-1.5 text-xs text-red-400">
                          {errors.mobile}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-semibold uppercase tracking-wider text-white/90 mb-2"
                      >
                        Email Address
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="student@example.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? "email-error" : undefined}
                        className={inputBase}
                      />
                      {errors.email && (
                        <p id="email-error" className="mt-1.5 text-xs text-red-400">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                    <div>
                      <label
                        htmlFor="currentClass"
                        className="block text-xs font-semibold uppercase tracking-wider text-white/90 mb-2"
                      >
                        Current Class <span className="text-[#FF7043]">*</span>
                      </label>
                      <select
                        id="currentClass"
                        name="currentClass"
                        value={form.currentClass}
                        onChange={handleChange}
                        className={inputBase}
                      >
                        <option value="Class 10">Class 10</option>
                        <option value="Class 11">Class 11</option>
                        <option value="Class 12">Class 12</option>
                        <option value="Dropper / Repeat">Dropper / Repeat</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="interestedCourse"
                        className="block text-xs font-semibold uppercase tracking-wider text-white/90 mb-2"
                      >
                        Interested Course <span className="text-[#FF7043]">*</span>
                      </label>
                      <select
                        id="interestedCourse"
                        name="interestedCourse"
                        value={form.interestedCourse}
                        onChange={handleChange}
                        className={inputBase}
                      >
                        <option value="MHT-CET">MHT-CET</option>
                        <option value="JEE">JEE</option>
                        <option value="NEET">NEET</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="preferredBatch"
                        className="block text-xs font-semibold uppercase tracking-wider text-white/90 mb-2"
                      >
                        Preferred Batch <span className="text-[#FF7043]">*</span>
                      </label>
                      <select
                        id="preferredBatch"
                        name="preferredBatch"
                        value={form.preferredBatch}
                        onChange={handleChange}
                        className={inputBase}
                      >
                        <option value="Morning Batch">Morning Batch</option>
                        <option value="Afternoon Batch">Afternoon Batch</option>
                        <option value="Evening Batch">Evening Batch</option>
                        <option value="Weekend Batch">Weekend Batch</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs font-semibold uppercase tracking-wider text-white/90 mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={3}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Any questions regarding subjects, timings, or admissions..."
                      className={inputBase}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full inline-flex items-center justify-center gap-2.5 rounded-2xl bg-[#FF7043] hover:bg-[#FF5722] px-7 py-4 text-sm sm:text-base font-semibold text-white shadow-[0_12px_32px_rgba(255,112,67,0.22)] disabled:opacity-60 disabled:cursor-not-allowed transition-all"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Submitting Enquiry...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Enquiry →</span>
                        <Send className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </FadeInUp>
        </div>
      </div>
    </section>
  );
}
