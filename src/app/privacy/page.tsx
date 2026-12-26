import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "UK GDPR privacy notice for myencare.com and EnCare domiciliary care software.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <article className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-2xs sm:p-10">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DCF6E8] px-3 py-1 text-xs font-bold text-[#146C43]">
          <ShieldCheck size={14} /> UK GDPR Notice
        </span>
        <h1 className="mt-3 text-3xl font-extrabold text-[#0E2F2D]">Privacy Policy</h1>
        <p className="mt-1.5 text-xs text-slate-500">Last updated: December 2026</p>

        <div className="mt-6 space-y-5 text-sm leading-6 text-slate-600">
          <section>
            <h2 className="text-base font-bold text-slate-900">1. Who we are</h2>
            <p className="mt-1">
              EnCare operates this marketing website (myencare.com) and the EnCare multi-tenant UK
              domiciliary care management platform (app.myencare.com).
            </p>
          </section>
          <section>
            <h2 className="text-base font-bold text-slate-900">2. Information we collect</h2>
            <p className="mt-1">
              When you request a demo or contact us on myencare.com, we collect your name, work
              email, optional phone number, organisation name, and inquiry details solely to respond
              to your request and coordinate onboarding.
            </p>
          </section>
          <section>
            <h2 className="text-base font-bold text-slate-900">3. Data protection &amp; your rights</h2>
            <p className="mt-1">
              We process personal data in accordance with UK GDPR and the Data Protection Act 2018.
              You may request access, correction, or deletion of your inquiry data at any time via
              our Contact page.
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
