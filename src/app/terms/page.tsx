import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Terms & Conditions",
};

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[#101114] text-white py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl space-y-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-[#FF7043] hover:text-[#FF5722] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
        <div className="rounded-3xl bg-[#222222] border border-[#303136] p-8 sm:p-10 space-y-6">
          <h1 className="font-display text-3xl sm:text-4xl font-bold">Terms &amp; Conditions</h1>
          <p className="text-sm text-[#777B84]">
            Effective Date: 2026 • Octopus Science Academy (Editable Policy Template)
          </p>
          <div className="space-y-4 text-sm sm:text-base text-[#A5A7AE] leading-relaxed">
            <p>
              By accessing the Octopus Science Academy website and submitting admission enquiries,
              you agree to provide accurate contact information for academic counselling and
              batch scheduling communication.
            </p>
            <p>
              Course schedules, batch availability, assessment calendars, and institute policies
              are subject to periodic updates announced directly by the academy administration.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
