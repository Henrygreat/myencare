import type { Metadata } from "next";
import { FeaturePageTemplate } from "@/components/feature-page-template";

export const metadata: Metadata = {
  title: "Electronic Call Monitoring (ECM) & Live GPS Visit Tracking UK",
  description:
    "Verify every UK domiciliary care visit in real time with EnCare Live GPS ECM: arrival and duration variance alerts, live monitoring board, and accurate payroll timesheets.",
  alternates: { canonical: "/features/call-monitoring" },
};

export default function CallMonitoringFeaturePage() {
  return (
    <FeaturePageTemplate
      path="/features/call-monitoring"
      breadcrumbLabel="Live GPS Call Monitoring (ECM)"
      eyebrow="Electronic Call Monitoring (ECM)"
      eyebrowClass="bg-[#DCF0FE] text-[#0C4A6E]"
      headline="Live GPS Call Monitoring That Protects Clients & Payroll"
      subheadline="Know the moment a visit starts, finishes, or runs late. EnCare compares live GPS check-in and check-out times against your scheduled rota so coordinators can step in early and payroll stays accurate."
      heroMetrics={[
        {
          value: "Live Ops Board",
          label: "See scheduled, in-progress, completed, late, and missed calls across every branch in real time",
          tone: "bg-[#237E78] text-white",
        },
        {
          value: "Variance Tracking",
          label: "Automatic arrival and duration variance calculation flags short calls and late starts instantly",
          tone: "bg-[#F18D68] text-slate-950",
        },
        {
          value: "Payroll Ready",
          label: "Export scheduled vs actual verified minutes directly to CSV for accurate carer pay & billing",
          tone: "bg-[#7E84B8] text-white",
        },
      ]}
      capabilities={[
        {
          title: "GPS Check-In & Check-Out Coordinates",
          description:
            "Capture check-in and check-out timestamps alongside GPS coordinates to evidence visit delivery for local authority commissioners.",
        },
        {
          title: "Instant Late & Missed Call Visibility",
          description:
            "Spot overdue arrivals before a vulnerable client is left waiting, allowing office coordinators to call ahead or dispatch cover.",
        },
        {
          title: "Scheduled vs Actual Variance Metrics",
          description:
            "Track arrival drift and visit duration variances automatically so managers can investigate short calls and protect care quality.",
        },
        {
          title: "Mobile-First My Day View for Carers",
          description:
            "Frontline care workers see their daily route clearly on mobile, check in with one tap, complete care tasks, and record eMAR rounds.",
        },
        {
          title: "Role-Scoped Attendance Integrity",
          description:
            "Strict role permissions keep attendance records trustworthy and tamper-evident with full audit history on every override or missed-visit reason.",
        },
        {
          title: "1-Click Timesheet & Visit Exports",
          description:
            "Eliminate manual timesheet collection by exporting verified actual visit durations per staff member straight into payroll.",
        },
      ]}
      workflowTitle="From client doorstep to verified payroll in one flow"
      workflowSteps={[
        "Carer opens their My Day schedule and taps Start Visit on arrival with GPS check-in.",
        "Live Monitoring updates instantly for coordinators with green on-time or amber variance badges.",
        "Carer completes care plan tasks, logs eMAR doses, writes care notes, and taps Complete Visit.",
        "Verified actual durations flow directly into your payroll and local authority export packs.",
      ]}
      relatedLinks={[
        {
          href: "/features/rostering",
          label: "Smart Rota & 7-Day Matrix",
          desc: "Publish clean runs with realistic travel gaps between postcodes.",
        },
        {
          href: "/features/cqc-compliance",
          label: "CQC Compliance & Exports",
          desc: "Combine ECM records with care notes, incidents & audit trails.",
        },
        {
          href: "/guides/electronic-call-monitoring-ecm-uk-guide",
          label: "UK ECM Implementation Guide",
          desc: "Learn what local authority commissioners look for in modern ECM.",
        },
      ]}
    />
  );
}
