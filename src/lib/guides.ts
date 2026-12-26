export interface CareGuide {
  slug: string;
  title: string;
  description: string;
  category: string;
  readTime: string;
  publishedAt: string;
  badgeClass: string;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
}

export const CARE_GUIDES: CareGuide[] = [
  {
    slug: "cqc-digital-emar-inspection-checklist",
    title: "How to Pass a CQC Safe & Well-Led Inspection with Digital eMAR",
    description:
      "A practical UK domiciliary care checklist covering Controlled Drug witness sign-offs, PRN protocols, missed-dose escalation, and instant CQC MAR exports.",
    category: "CQC & eMAR",
    readTime: "6 min read",
    publishedAt: "2026-12-18",
    badgeClass: "bg-[#ECE6FE] text-[#5B21B6]",
    sections: [
      {
        heading: "Why paper MAR charts cause avoidable CQC Safe findings",
        paragraphs: [
          "During a CQC Safe inspection, medicines management is one of the fastest areas where minor recording gaps become formal improvement actions. Paper MAR sheets frequently suffer from missing signatures, illegible initials, delayed office audits at month-end, and missing PRN ('as required') outcome notes.",
          "Switching to a real-time digital eMAR platform closes that gap immediately: every scheduled dose is visible to the office the minute a visit ends, not four weeks later when folders return from clients' homes.",
        ],
      },
      {
        heading: "5 eMAR checks every Registered Manager should audit weekly",
        paragraphs: [
          "Inspectors look for proactive governance rather than reactive firefighting. Run these five checks inside your digital eMAR workspace every week:",
        ],
        bullets: [
          "Verify zero unexplained blank slots — every medication must be logged as Given, Refused, Omitted, or Not Required with a clear note.",
          "Confirm Controlled Drug administrations carry an independent second-carer witness signature (your system should block self-witnessing automatically).",
          "Review PRN medication entries to ensure the reason for administration and effectiveness follow-up are captured.",
          "Cross-check missed or late visits against time-critical medications such as Parkinson's or insulin rounds.",
          "Export a timestamped MAR audit CSV monthly and store or present it directly during inspection.",
        ],
      },
      {
        heading: "How EnCare prepares your MAR evidence in one click",
        paragraphs: [
          "EnCare links every client's active medication schedule directly to their daily visits, enforces second-carer witness validation on Controlled Drugs, and generates clean CQC inspection CSV packs alongside incident and care-note histories.",
        ],
      },
    ],
  },
  {
    slug: "domiciliary-care-rota-efficiency-guide",
    title: "How to Cut Domiciliary Care Rota Admin Time in Half",
    description:
      "Learn how UK care coordinators eliminate spreadsheet chaos using staff swimlanes, 7-day weekly matrix views, continuity-ranked Smart Auto-Fill, and week-forward copying.",
    category: "Rostering",
    readTime: "5 min read",
    publishedAt: "2026-12-14",
    badgeClass: "bg-[#DCF6E8] text-[#146C43]",
    sections: [
      {
        heading: "Where coordinator hours actually disappear each week",
        paragraphs: [
          "Most UK domiciliary agencies lose 8–15 coordinator hours every week rebuilding recurring runs, checking who is on annual leave, calling carers to fill gaps, and manually verifying contracted weekly hours.",
          "The root cause is usually fragmented tools: one spreadsheet for staff hours, another calendar for client visits, and WhatsApp threads for shift cover.",
        ],
      },
      {
        heading: "Four high-leverage rota habits that save hours every week",
        paragraphs: [
          "High-performing branches combine four simple operational practices in a single rota workspace:",
        ],
        bullets: [
          "Use repeat visit templates and Copy Week Forward so stable client runs take seconds instead of hours.",
          "Switch between an hourly Day Swimlane (to spot tight travel gaps) and a 7-Day Staff × Week Matrix (to balance weekly contracted hours at a glance).",
          "Rely on continuity-ranked Smart Suggestions that automatically exclude staff on approved leave and prioritise carers who already know the client and postcode area.",
          "Edit visits inline from a slide-over quick-edit drawer instead of bouncing between five separate screens.",
        ],
      },
      {
        heading: "Protecting carer wellbeing and continuity of care",
        paragraphs: [
          "Faster rostering isn't just about office efficiency. Visible weekly capacity bars stop accidental overtime burnout, while travel-gap alerts give carers realistic time between calls — directly improving staff retention and client satisfaction.",
        ],
      },
    ],
  },
  {
    slug: "handling-double-up-visits-and-carer-sickness",
    title: "Managing Double-Up Visits & Last-Minute Carer Sickness Without Missed Calls",
    description:
      "How to pair 2-carer domiciliary calls safely and reassign an entire morning run in under 60 seconds when a carer calls in sick.",
    category: "Operations",
    readTime: "5 min read",
    publishedAt: "2026-12-10",
    badgeClass: "bg-[#FEF3C7] text-[#92400E]",
    sections: [
      {
        heading: "Why 7am sick calls are the ultimate stress test for any care agency",
        paragraphs: [
          "When a carer calls in unwell at 6:45am, coordinators face an immediate cascade: 6 to 10 scheduled visits, potentially including time-critical medication calls and double-up moving-and-handling visits that cannot proceed safely with a single carer.",
        ],
      },
      {
        heading: "A 60-second Cover Run playbook",
        paragraphs: [
          "Instead of manually editing each visit one by one, modern care teams follow a three-step workflow:",
        ],
        bullets: [
          "Trigger a 1-click Cover Run on the absent carer's row to move all remaining scheduled visits for that day into Open Shifts in one atomic action.",
          "Launch Smart Auto-Fill to match each open call to the highest-scoring available carer based on continuity, nearby postcodes, and remaining weekly hours.",
          "Review double-up pairs immediately so both Carer 1/2 and Carer 2/2 arrive synchronised for safe hoisting and personal care.",
        ],
      },
      {
        heading: "Full audit trail for commissioners and CQC",
        paragraphs: [
          "Every cover run and schedule change in EnCare is automatically audit-logged with who moved the visit and when — giving Registered Managers complete traceability without extra paperwork.",
        ],
      },
    ],
  },
  {
    slug: "electronic-call-monitoring-ecm-uk-guide",
    title: "Electronic Call Monitoring (ECM) Explained for UK Home Care Providers",
    description:
      "Everything UK care agencies need to know about GPS visit verification, arrival variance alerts, accurate payroll timesheets, and local authority commissioning requirements.",
    category: "Live ECM",
    readTime: "6 min read",
    publishedAt: "2026-12-05",
    badgeClass: "bg-[#DCF0FE] text-[#0C4A6E]",
    sections: [
      {
        heading: "What local authorities and CQC expect from modern ECM",
        paragraphs: [
          "Local authority commissioners across the UK increasingly require real-time Electronic Call Monitoring (ECM) to verify that scheduled domiciliary visits took place at the agreed time and for the full commissioned duration.",
          "Beyond compliance, live ECM protects vulnerable clients by surfacing late arrivals or missed calls immediately — while there is still time for the office to intervene.",
        ],
      },
      {
        heading: "Key metrics to watch on your Live Monitoring board",
        paragraphs: [
          "A calm, actionable monitoring dashboard focuses coordinator attention on genuine exceptions rather than noisy tables:",
        ],
        bullets: [
          "Arrival variance: flag visits starting more than 15 minutes past scheduled time.",
          "Short-call / duration variance: highlight visits finishing significantly earlier than commissioned.",
          "GPS check-in & check-out verification against the client's recorded address.",
          "Instant reconciliation into payroll and billing CSV exports so carers are paid accurately for every minute worked.",
        ],
      },
    ],
  },
];

export function getGuideBySlug(slug: string): CareGuide | undefined {
  return CARE_GUIDES.find((g) => g.slug === slug);
}
