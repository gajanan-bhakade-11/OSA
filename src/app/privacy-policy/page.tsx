import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPolicyPage() {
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
          <h1 className="font-display text-3xl sm:text-4xl font-bold">Privacy Policy</h1>
          <p className="text-sm text-[#777B84]">
            Effective Date: 2026 • Octopus Science Academy (Editable Policy Template)
          </p>
          <div className="space-y-4 text-sm sm:text-base text-[#A5A7AE] leading-relaxed">
            <p>
              Octopus Science Academy respects the privacy of students, parents, and website
              visitors. Information submitted through our admission enquiry form (such as student
              name, parent name, contact number, email address, current class, and course
              preference) is used solely to respond to academic and admission enquiries.
            </p>
            <p>
              We do not sell or rent student or parent contact information to third parties. If you
              wish to update or delete your submitted enquiry details, please reach out to our
              academic counselling office via the contact details listed on our website.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
