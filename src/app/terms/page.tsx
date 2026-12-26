import type { Metadata } from "next";
import { FileText } from "lucide-react";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Website and platform terms for EnCare (myencare.com).",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <article className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-2xs sm:p-10">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DCF0FE] px-3 py-1 text-xs font-bold text-[#0C4A6E]">
          <FileText size={14} /> Website &amp; Platform Terms
        </span>
        <h1 className="mt-3 text-3xl font-extrabold text-[#0E2F2D]">Terms of Service</h1>
        <p className="mt-1.5 text-xs text-slate-500">Last updated: December 2026</p>

        <div className="mt-6 space-y-5 text-sm leading-6 text-slate-600">
          <section>
            <h2 className="text-base font-bold text-slate-900">1. About myencare.com</h2>
            <p className="mt-1">
              This website provides product information, UK care operations guides, and demo booking
              for EnCare domiciliary care software.
            </p>
          </section>
          <section>
            <h2 className="text-base font-bold text-slate-900">2. Verified organisation access</h2>
            <p className="mt-1">
              Production access to app.myencare.com is granted to verified UK care providers
              following Platform Admin review and approval of an organisation application.
            </p>
          </section>
          <section>
            <h2 className="text-base font-bold text-slate-900">3. Clinical &amp; regulatory responsibility</h2>
            <p className="mt-1">
              Each registered care organisation remains the data controller for its service users
              and staff and is responsible for CQC regulatory compliance in its care delivery.
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
