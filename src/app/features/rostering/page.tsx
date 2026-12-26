import type { Metadata } from "next";
import { FeaturePageTemplate } from "@/components/feature-page-template";

export const metadata: Metadata = {
  title: "Domiciliary Care Rostering & 7-Day Staff Matrix Software (UK)",
  description:
    "Plan UK home care rotas in minutes with EnCare: hourly staff swimlanes, 7-day weekly matrix, double-up 2-carer visits, continuity-ranked Smart Auto-Fill, and 1-click sick Cover Runs.",
  alternates: { canonical: "/features/rostering" },
};

export default function RosteringFeaturePage() {
  return (
    <FeaturePageTemplate
      path="/features/rostering"
      breadcrumbLabel="Smart Rota & 7-Day Matrix"
      eyebrow="Domiciliary Care Rostering Software"
      eyebrowClass="bg-[#DCF6E8] text-[#146C43]"
      headline="Build Weekly Care Rotas in Minutes — Not Hours"
      subheadline="Switch effortlessly between hourly Staff Swimlanes and a 7-Day Staff × Week Matrix. Drag-and-drop visits, schedule paired double-up calls, auto-fill open shifts, and cover last-minute carer sickness in one click."
      heroMetrics={[
        {
          value: "1-Click Cover Run",
          label: "Move an absent carer's scheduled visits into Open Shifts and trigger Smart Auto-Fill instantly",
          tone: "bg-[#237E78] text-white",
        },
        {
          value: "Double-Up Ready",
          label: "Create paired 1/2 & 2/2 two-carer calls directly from Quick Visit scheduling",
          tone: "bg-[#F18D68] text-slate-950",
        },
        {
          value: "Continuity Ranked",
          label: "Smart carer matching considers client history, postcode area, contracted hours & approved leave",
          tone: "bg-[#7E84B8] text-white",
        },
      ]}
      capabilities={[
        {
          title: "Hourly Day Swimlanes & 7-Day Matrix",
          description:
            "Inspect tight travel gaps on the hourly swimlane view or balance an entire week across every carer on the Staff × 7-Day Matrix with a pinned Open Shifts row.",
        },
        {
          title: "Slide-Over Visit Quick-Edit Drawer",
          description:
            "Click any visit directly on the rota to reassign the carer, adjust start or end times, launch Smart Suggest, or unassign to Open Shifts without leaving the calendar.",
        },
        {
          title: "Unified Fixed Shifts + Domiciliary Calls",
          description:
            "View both client visits and fixed-location shifts (such as waking nights or supported living shifts) on the same carer timeline with combined daily hour totals.",
        },
        {
          title: "Copy Day or Week Forward",
          description:
            "Clone stable runs forward across future days or weeks with automatic conflict checking so coordinators never rebuild repetitive schedules from scratch.",
        },
        {
          title: "Weekly Capacity Bars & Travel Warnings",
          description:
            "Spot carers approaching contracted weekly hours at a glance and receive clear warnings whenever back-to-back calls leave less than 10 minutes travel time.",
        },
        {
          title: "Colour-By Status or Visit Type + Print",
          description:
            "Toggle between Status colours and Visit Type colours, switch Compact vs Comfortable row density, and print clean daily run sheets whenever needed.",
        },
      ]}
      workflowTitle="How UK care coordinators run calmer mornings with EnCare"
      workflowSteps={[
        "Click any empty timeline slot or Matrix cell to add a single or repeating visit with optional Double-Up second carer.",
        "Use 1-click Cover Run when a carer calls in sick to unassign remaining scheduled visits into Open Shifts safely.",
        "Run Smart Auto-Fill to rank available carers by client continuity, postcode match, and remaining weekly hours.",
        "Export completed schedules directly into Payroll & Timesheet CSV packs with zero double entry.",
      ]}
      relatedLinks={[
        {
          href: "/features/emar",
          label: "Digital eMAR & Medications",
          desc: "Link scheduled medication rounds & Controlled Drug witness checks directly to visits.",
        },
        {
          href: "/features/call-monitoring",
          label: "Live GPS Call Monitoring (ECM)",
          desc: "Track live carer arrivals and duration variances against your published rota.",
        },
        {
          href: "/features/cqc-compliance",
          label: "CQC Compliance & Exports",
          desc: "Generate inspection-ready visit, MAR, incident, and audit CSV packs.",
        },
      ]}
    />
  );
}
