import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { CARE_GUIDES } from "@/lib/guides";
import { buildBreadcrumbJsonLd } from "@/lib/site";

export const metadata: Metadata = {
  title: "UK Domiciliary Care Guides & CQC Playbooks",
  description:
    "Practical guides for UK home care Registered Managers and Care Coordinators covering CQC digital eMAR inspections, rota efficiency, double-up visits, and GPS call monitoring.",
  alternates: { canonical: "/guides" },
};

export default function GuidesIndexPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "UK Care Guides", path: "/guides" },
  ]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div className="max-w-2xl">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DCF6E8] px-3.5 py-1 text-xs font-bold text-[#146C43]">
          <BookOpen size={13} /> UK Care Operations Library
        </span>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0E2F2D] sm:text-5xl">
          Practical guides for UK domiciliary care teams
        </h1>
        <p className="mt-3 text-base text-slate-600">
          Actionable checklists and playbooks for CQC inspections, digital eMAR, faster weekly
          rostering, and live GPS call monitoring.
        </p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {CARE_GUIDES.map((guide) => (
          <Link
            key={guide.slug}
            href={`/guides/${guide.slug}`}
            className="group flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-7 shadow-2xs transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className={`rounded-full px-3 py-1 text-xs font-bold ${guide.badgeClass}`}>
                  {guide.category}
                </span>
                <span className="text-xs font-medium text-slate-400">{guide.readTime}</span>
              </div>
              <h2 className="mt-4 text-xl font-bold text-slate-900 group-hover:text-[#237E78]">
                {guide.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{guide.description}</p>
            </div>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#237E78]">
              Read full guide <ArrowRight size={15} />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
