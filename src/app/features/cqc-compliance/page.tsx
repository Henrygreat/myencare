import type { Metadata } from "next";
import { FeaturePageTemplate } from "@/components/feature-page-template";

export const metadata: Metadata = {
  title: "CQC Compliance Software, Care Plans & Safeguarding Body Maps (UK)",
  description:
    "Stay CQC inspection-ready every day with EnCare: person-centred care plans, interactive safeguarding body maps, RIDDOR/CQC notification flags, and 1-click CSV audit packs.",
  alternates: { canonical: "/features/cqc-compliance" },
};

export default function CqcComplianceFeaturePage() {
  return (
    <FeaturePageTemplate
      path="/features/cqc-compliance"
      breadcrumbLabel="CQC Compliance & Exports"
      eyebrow="CQC Safe, Effective & Well-Led"
      eyebrowClass="bg-[#FEF3C7] text-[#92400E]"
      headline="Stay Inspection-Ready Every Single Day — Not Just Inspection Week"
      subheadline="Unify person-centred care plans, daily care notes, interactive anatomical safeguarding body maps, RIDDOR/CQC flags, and immutable audit logs inside one structured UK care platform."
      heroMetrics={[
        {
          value: "Interactive Body Map",
          label: "Pin exact injury and bruise locations visually on anterior & posterior diagrams during incident logging",
          tone: "bg-[#F18D68] text-slate-950",
        },
        {
          value: "CQC & RIDDOR Flags",
          label: "Track statutory notification requirements, severity, root-cause reviews, and resolution sign-off",
          tone: "bg-[#237E78] text-white",
        },
        {
          value: "1-Click Audit Packs",
          label: "Export visits, eMAR, incidents, timesheets, and immutable audit trails to CSV in seconds",
          tone: "bg-[#7E84B8] text-white",
        },
      ]}
      capabilities={[
        {
          title: "Person-Centred Care Plans & Tasks",
          description:
            "Build clear care plans with daily, weekly, and every-visit task checklists that carers tick off live during every home visit.",
        },
        {
          title: "Interactive Safeguarding Body Maps",
          description:
            "Record falls, skin tears, bruising, or safeguarding concerns with clickable body-map markers, severity levels, and photographic context.",
        },
        {
          title: "CQC & RIDDOR Reportable Tracking",
          description:
            "Flag notifiable incidents clearly so Registered Managers track statutory reporting deadlines and review outcomes without losing sight of open cases.",
        },
        {
          title: "Immutable Governance Audit Trails",
          description:
            "Every schedule change, medication record, incident review, and role update is permanently logged with actor identity and timestamp.",
        },
        {
          title: "Multi-Branch Oversight",
          description:
            "Manage multiple CQC-registered locations and branches cleanly under one parent care organisation with branch-level staff assignments.",
        },
        {
          title: "UK GDPR Tenant Isolation & RBAC",
          description:
            "Strict tenant scoping ensures every care provider's client data stays isolated, with granular permissions across Owners, Managers, Coordinators, and Carers.",
        },
      ]}
      workflowTitle="Built to evidence every CQC Key Question"
      workflowSteps={[
        "Safe: Digital eMAR with CD witnessing, safeguarding body maps, RIDDOR flags & live missed-call alerts.",
        "Effective: Structured person-centred care plans, task completion logs & continuity-focused rostering.",
        "Responsive: Rapid 1-click Cover Runs and flexible visit scheduling when client care needs change.",
        "Well-Led: Immutable audit logs, role-based access control & instant CSV exports for leadership reviews.",
      ]}
      relatedLinks={[
        {
          href: "/features/emar",
          label: "Digital eMAR & Medications",
          desc: "See how EnCare prevents missing MAR signatures and self-witnessing.",
        },
        {
          href: "/security",
          label: "Security & UK GDPR",
          desc: "Review our multi-tenant isolation, encryption & role-based access controls.",
        },
        {
          href: "/guides/cqc-digital-emar-inspection-checklist",
          label: "CQC Digital eMAR Checklist",
          desc: "Download-free weekly governance checklist for Registered Managers.",
        },
      ]}
    />
  );
}
