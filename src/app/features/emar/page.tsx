import type { Metadata } from "next";
import { FeaturePageTemplate } from "@/components/feature-page-template";

export const metadata: Metadata = {
  title: "Digital eMAR & Controlled Drugs Software for UK Home Care",
  description:
    "Eliminate paper MAR errors with EnCare Digital eMAR: live medication rounds, Controlled Drug second-carer witness verification, PRN tracking, and instant CQC MAR exports.",
  alternates: { canonical: "/features/emar" },
};

export default function EmarFeaturePage() {
  return (
    <FeaturePageTemplate
      path="/features/emar"
      breadcrumbLabel="Digital eMAR & Medications"
      eyebrow="Electronic Medication Administration Records"
      eyebrowClass="bg-[#ECE6FE] text-[#5B21B6]"
      headline="Safer Medication Rounds with Real-Time Digital eMAR"
      subheadline="Move beyond paper MAR folders and month-end surprises. Give carers clear dose guidance on every visit while enforcing Controlled Drug second-carer witness verification and instant office visibility."
      heroMetrics={[
        {
          value: "CD Witness Guard",
          label: "Controlled Drugs enforce independent second-carer witness sign-off and block self-witnessing",
          tone: "bg-[#7E84B8] text-white",
        },
        {
          value: "Live PRN Logs",
          label: "Capture 'as required' reasons, dosage, and clinical notes alongside scheduled medication rounds",
          tone: "bg-[#237E78] text-white",
        },
        {
          value: "Instant CQC MAR",
          label: "Export complete timestamped medication administration records in one click for CQC Safe audits",
          tone: "bg-[#F8C572] text-slate-950",
        },
      ]}
      capabilities={[
        {
          title: "Structured Client Medication Profiles",
          description:
            "Record drug name, dosage, route, frequency, instructions, PRN flags, and Controlled Drug status clearly on every client profile.",
        },
        {
          title: "Controlled Drug Second-Carer Witnessing",
          description:
            "EnCare requires a separate staff member witness on Controlled Drug administrations and enforces server-side self-witness prevention.",
        },
        {
          title: "Clear Outcome Tracking",
          description:
            "Log Given, Refused, Omitted, Not Required, or Hospitalised outcomes with mandatory notes whenever a dose is missed or declined.",
        },
        {
          title: "Real-Time Missed Dose Visibility",
          description:
            "Managers and coordinators see medication gaps immediately during the shift rather than discovering missing signatures four weeks later.",
        },
        {
          title: "Linked to Daily Care Visits",
          description:
            "Medication rounds tie directly into each client's scheduled visit timeline, keeping care notes, tasks, and eMAR in one unified record.",
        },
        {
          title: "Inspection-Ready CSV Exports",
          description:
            "Download clean MAR administration histories by date range for CQC Safe inspections, GP reviews, or family/commissioner queries.",
        },
      ]}
      workflowTitle="Built around CQC Safe medicines management standards"
      workflowSteps={[
        "Registered Managers configure active client prescriptions, PRN guidance, and Controlled Drug flags.",
        "Care workers review due medications during the visit and log each dose outcome in real time.",
        "Controlled Drugs prompt for a separate second-carer witness confirmation before submission.",
        "Office managers audit daily MAR completion and export clean CQC evidence packs anytime.",
      ]}
      relatedLinks={[
        {
          href: "/features/rostering",
          label: "Smart Rota & 7-Day Matrix",
          desc: "Ensure time-critical medication calls and double-up visits are always covered.",
        },
        {
          href: "/features/cqc-compliance",
          label: "CQC Compliance & Body Maps",
          desc: "Link medication errors straight into structured safeguarding & incident reviews.",
        },
        {
          href: "/guides/cqc-digital-emar-inspection-checklist",
          label: "CQC Digital eMAR Checklist",
          desc: "Read our practical UK guide to preparing your MAR evidence for inspection.",
        },
      ]}
    />
  );
}
