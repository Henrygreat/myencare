import type { Metadata } from "next";
import { ArrowRight, Building2, CheckCircle2, Clock } from "lucide-react";
import { DemoRequestForm } from "@/components/demo-request-form";
import { APP_APPLY_URL, buildBreadcrumbJsonLd } from "@/lib/site";

export const metadata: Metadata = {
  title: "Book a Demo or Contact EnCare",
  description:
    "Arrange a 15-minute live walkthrough of EnCare UK domiciliary care software — see Smart Rostering, Digital eMAR, Live GPS ECM, and CQC exports in action.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Book a Demo", path: "/contact" },
  ]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div className="grid gap-10 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DCF6E8] px-3.5 py-1 text-xs font-bold text-[#146C43]">
            <Clock size={13} /> 15-Minute Tailored Walkthrough
          </span>
          <h1 className="text-3xl font-extrabold tracking-tight text-[#0E2F2D] sm:text-4xl">
            See EnCare tailored to your care agency
          </h1>
          <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
            We&apos;ll walk you through live rota scheduling, 1-click sick cover runs, digital eMAR
            witnessing, GPS call monitoring, and CQC exports — with zero sales pressure.
          </p>

          <ul className="space-y-3 text-sm font-medium text-slate-700">
            {[
              "Live demo of hourly swimlanes & 7-day staff matrix",
              "How Controlled Drug witness sign-offs work on mobile & web",
              "Transparent migration plan from spreadsheets or legacy software",
              "Same-day Platform Admin approval when you're ready to launch",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-[#237E78]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="rounded-3xl border border-emerald-200/80 bg-[#DCF6E8]/60 p-5">
            <div className="flex items-center gap-2.5 text-sm font-bold text-[#0E2F2D]">
              <Building2 size={18} className="text-[#237E78]" />
              Ready to register right away?
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
              Skip the demo queue and submit your care provider registration directly for Platform
              Admin verification.
            </p>
            <a
              href={APP_APPLY_URL}
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#146C43] hover:underline"
            >
              Go to app.myencare.com/apply <ArrowRight size={13} />
            </a>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
          <h2 className="text-lg font-extrabold text-slate-900">Book your live demo</h2>
          <p className="mt-1 text-xs text-slate-500">
            Tell us a little about your care agency and we&apos;ll reply within 1 UK business day.
          </p>
          <div className="mt-5">
            <DemoRequestForm />
          </div>
        </div>
      </div>
    </div>
  );
}
