function resolveOrigin(
  raw: string | undefined,
  fallback: string,
  misconfiguredHosts: string[] = [],
): string {
  if (!raw?.trim()) return fallback;
  try {
    const parsed = new URL(raw.trim());
    if (misconfiguredHosts.includes(parsed.hostname.toLowerCase())) {
      return fallback;
    }
    return parsed.origin;
  } catch {
    return fallback;
  }
}

export const SITE_URL = resolveOrigin(process.env.NEXT_PUBLIC_SITE_URL, "https://myencare.com", [
  "encare.com",
  "www.encare.com",
  "app.myencare.com",
]);

export const APP_URL = resolveOrigin(process.env.NEXT_PUBLIC_APP_URL, "https://app.myencare.com", [
  "encare.com",
  "www.encare.com",
  "app.encare.com",
  "myencare.com",
  "www.myencare.com",
]);

export const APP_LOGIN_URL = `${APP_URL}/login`;
export const APP_APPLY_URL = `${APP_URL}/apply`;

export const SITE_META = {
  name: "EnCare",
  tagline: "Care, connected.",
  title: "EnCare — UK Domiciliary Care Software for Rostering, eMAR & CQC Compliance",
  description:
    "Modern UK domiciliary care management software built for home care agencies. Smart staff swimlane & 7-day matrix rotas, digital eMAR with Controlled Drug witness checks, live GPS call monitoring (ECM), care plans, and 1-click CQC exports.",
  keywords: [
    "domiciliary care software UK",
    "home care management software",
    "CQC compliant care software",
    "care rostering software UK",
    "domiciliary care rota software",
    "digital eMAR software UK",
    "electronic call monitoring ECM UK",
    "home care agency software",
    "double up care visit scheduling",
    "supported living care software UK",
    "EnCare",
  ],
};

export const HOME_FAQS = [
  {
    question: "Is EnCare built specifically for UK CQC-regulated domiciliary care providers?",
    answer:
      "Yes. EnCare is designed from the ground up for UK home care and supported living agencies. It includes person-centred care plans, digital eMAR with Controlled Drug witness verification, interactive safeguarding body maps with CQC/RIDDOR reporting flags, immutable audit logs, and 1-click CQC inspection CSV exports.",
  },
  {
    question: "How quickly can coordinators handle last-minute carer sickness?",
    answer:
      "With EnCare's 1-click Cover Run, coordinators can move an absent carer's remaining scheduled visits into Open Shifts in seconds, then run Smart Auto-Fill — which ranks available carers by client continuity, postcode proximity, contracted weekly hours, and zero leave conflicts.",
  },
  {
    question: "Does EnCare support double-up (2-carer) visits and fixed shifts?",
    answer:
      "Yes. You can create paired double-up visits directly from the Quick Visit drawer, view both domiciliary visits and fixed-location shifts on the same staff swimlane or 7-day weekly matrix, and drag-and-drop visits across carers and days with live travel-gap and clash warnings.",
  },
  {
    question: "How does Digital eMAR work for Controlled Drugs and PRN medication?",
    answer:
      "Every scheduled medication round appears clearly inside the visit workflow. Carers record Given, Refused, Omitted, or PRN outcomes with reason notes, while Controlled Drugs require a separate second-carer witness sign-off — preventing self-witnessing automatically.",
  },
  {
    question: "How does onboarding and approval work for new care organisations?",
    answer:
      "Register your care agency at app.myencare.com/apply in under 3 minutes. Our Platform Admin team verifies your provider details, approves your isolated multi-branch workspace, and emails your Account Owner a secure setup link so you can start rostering the same day.",
  },
  {
    question: "Can we manage multiple branches and different staff access levels?",
    answer:
      "Yes. EnCare supports multi-branch care organisations with granular role-based access control for Account Owners, Registered Care Managers, Care Coordinators, and Care Workers — all isolated inside UK GDPR-aligned workspaces.",
  },
] as const;

export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_META.name,
    url: SITE_URL,
    logo: `${SITE_URL}/icon-512.png`,
    description: SITE_META.description,
    areaServed: { "@type": "Country", name: "United Kingdom" },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      url: `${SITE_URL}/contact`,
      availableLanguage: "en-GB",
    },
  };
}

export function buildWebsiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_META.name,
    url: SITE_URL,
    inLanguage: "en-GB",
  };
}

export function buildSoftwareApplicationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: SITE_META.name,
    applicationCategory: "HealthApplication",
    applicationSubCategory: "UK Domiciliary Care Management Software",
    operatingSystem: "Web, iOS, Android",
    url: SITE_URL,
    description: SITE_META.description,
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "GBP",
      lowPrice: "79",
      highPrice: "349",
      offerCount: "3",
    },
    featureList: [
      "Hourly Staff Swimlanes & 7-Day Weekly Matrix Rota",
      "Smart Carer Matching, Continuity Scoring & 1-Click Sick Cover Runs",
      "Double-Up (2-Carer) Calls & Unified Fixed Shifts",
      "Digital eMAR with Controlled Drug Second-Carer Witness Verification",
      "Live GPS Electronic Call Monitoring (ECM) & Variance Alerts",
      "Care Plans, Safeguarding Incident Body Maps & RIDDOR/CQC Flags",
      "1-Click CQC Inspection, Timesheet & Audit Trail CSV Exports",
    ],
  };
}

export function buildFaqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HOME_FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildBreadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}
