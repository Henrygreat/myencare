import type { Metadata } from "next";
import { PricingCalculator } from "@/components/pricing-calculator";
import { buildBreadcrumbJsonLd } from "@/lib/site";

export const metadata: Metadata = {
  title: "Pricing — Transparent UK Domiciliary Care Software Plans",
  description:
    "Simple, transparent monthly and annual pricing for UK domiciliary care providers — including Smart Rota Matrix, Digital eMAR, Live GPS ECM, and CQC exports with no hidden add-ons.",
  alternates: { canonical: "/pricing" },
};

export default function PricingPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Pricing", path: "/pricing" },
  ]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div className="mx-auto max-w-2xl text-center">
        <span className="inline-flex rounded-full bg-[#DCF6E8] px-3.5 py-1 text-xs font-bold text-[#146C43]">
          Simple UK Pricing · No Per-Module Surprise Fees
        </span>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0E2F2D] sm:text-5xl">
          Every core care tool included on every plan
        </h1>
        <p className="mt-3 text-base text-slate-600">
          Rostering, Digital eMAR, GPS Call Monitoring, Care Plans, Safeguarding Body Maps, and CQC
          exports are included out of the box.
        </p>
      </div>

      <div className="mt-10">
        <PricingCalculator />
      </div>
    </div>
  );
}
