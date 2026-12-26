import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CalendarRange,
  Check,
  CheckCircle2,
  ClipboardCheck,
  FileSpreadsheet,
  MapPin,
  Pill,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import { WorkspacePreview } from "@/components/workspace-preview";
import { CARE_GUIDES } from "@/lib/guides";
import { APP_APPLY_URL, buildFaqJsonLd, HOME_FAQS } from "@/lib/site";

const CORE_PILLARS = [
  {
    href: "/features/rostering",
    icon: CalendarRange,
    eyebrow: "Smart Rostering",
    title: "Hourly Swimlanes & 7-Day Staff Matrix",
    description:
      "Drag-and-drop visits across carers and days, pair double-up 2-carer calls in one click, auto-fill open shifts by continuity & postcode, and handle 7am sick calls with 1-click Cover Runs.",
    highlights: [
      "Day swimlane & 7-day weekly matrix views",
      "Unified domiciliary visits + fixed shifts",
      "Weekly capacity bars & travel-gap alerts",
    ],
    badge: "bg-[#DCF6E8] text-[#146C43]",
    border: "border-emerald-200/80",
  },
  {
    href: "/features/emar",
    icon: Pill,
    eyebrow: "Medicines Safety",
    title: "Digital eMAR & Controlled Drug Witnessing",
    description:
      "Eliminate missing MAR signatures and month-end folder audits. Record scheduled and PRN rounds live, enforce independent second-carer witness checks on Controlled Drugs, and flag missed doses instantly.",
    highlights: [
      "Given, Refused, Omitted & PRN reason logs",
      "Built-in self-witness prevention for CDs",
      "Instant CQC-ready MAR CSV exports",
    ],
    badge: "bg-[#ECE6FE] text-[#5B21B6]",
    border: "border-violet-200/80",
  },
  {
    href: "/features/call-monitoring",
    icon: MapPin,
    eyebrow: "Real-Time Verification",
    title: "Live GPS Electronic Call Monitoring (ECM)",
    description:
      "See every active visit across every branch in real time. Verify GPS check-in and check-out times, catch late arrivals or short calls early, and turn verified minutes straight into payroll timesheets.",
    highlights: [
      "Live arrival & duration variance alerts",
      "GPS check-in/out audit timestamps",
      "Automatic reconciliation into timesheets",
    ],
    badge: "bg-[#DCF0FE] text-[#0C4A6E]",
    border: "border-sky-200/80",
  },
  {
    href: "/features/cqc-compliance",
    icon: ShieldCheck,
    eyebrow: "Inspection Ready",
    title: "Care Plans, Body Maps & CQC Export Packs",
    description:
      "Keep person-centred care plans, daily notes, interactive safeguarding body maps, and RIDDOR/CQC notification flags organised in one place — exportable in seconds when inspectors arrive.",
    highlights: [
      "Interactive anatomical injury body map",
      "CQC & RIDDOR reportable incident flags",
      "Immutable multi-role governance audit trail",
    ],
    badge: "bg-[#FEF3C7] text-[#92400E]",
    border: "border-amber-200/80",
  },
];

const SWITCH_COMPARISON = [
  {
    topic: "Handling a 7am carer sick call",
    before: "60+ minutes manually editing visits and texting WhatsApp groups",
    after: "1-click Cover Run + continuity-ranked Smart Auto-Fill in under 60 seconds",
  },
  {
    topic: "Medication (MAR) auditing",
    before: "Waiting until month-end when paper folders return to the office",
    after: "Real-time digital eMAR with Controlled Drug second-carer witness checks",
  },
  {
    topic: "Double-up (2-carer) calls",
    before: "Duplicate manual entries that drift out of sync when times move",
    after: "Native Double-Up toggle creating paired 1/2 & 2/2 carer slots together",
  },
  {
    topic: "CQC inspection & payroll packs",
    before: "Hours merging spreadsheets, notes, and paper timesheets",
    after: "1-click CSV exports for timesheets, visits, MAR, incidents & audit logs",
  },
];

export default function HomePage() {
  const faqJsonLd = buildFaqJsonLd();

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-200/70 bg-gradient-to-br from-white via-[#F4F7F6] to-[#DCF6E8]/70">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-22">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-6">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DCF6E8] px-3.5 py-1 text-xs font-bold text-[#146C43]">
                <Sparkles size={14} aria-hidden="true" />
                UK Domiciliary Care &amp; Supported Living Software
              </span>

              <h1 className="text-4xl font-extrabold tracking-tight text-[#0E2F2D] sm:text-5xl sm:leading-[1.08]">
                Calm, CQC-Ready Care Management for UK Home Care Teams
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                Replace spreadsheets and paper MAR charts with one colourful platform. EnCare
                connects <strong>smart staff rostering</strong>, <strong>digital eMAR</strong>,{" "}
                <strong>live GPS call monitoring</strong>, and <strong>1-click CQC exports</strong>.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={APP_APPLY_URL}
                  className="inline-flex min-h-[50px] items-center gap-2 rounded-2xl bg-[#237E78] px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#19635e]"
                >
                  <Building2 size={17} aria-hidden="true" />
                  Register your care organisation
                </a>
                <Link
                  href="/contact"
                  className="inline-flex min-h-[50px] items-center gap-2 rounded-2xl border border-slate-200 bg-white px-6 py-3 text-sm font-bold text-slate-800 shadow-2xs transition hover:bg-slate-50"
                >
                  Book a live demo
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>

              <ul className="flex flex-wrap gap-x-5 gap-y-2 pt-2 text-xs font-semibold text-slate-600">
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 size={15} className="text-[#237E78]" aria-hidden="true" />
                  Built for CQC Safe &amp; Well-Led
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 size={15} className="text-[#237E78]" aria-hidden="true" />
                  UK GDPR multi-tenant workspaces
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 size={15} className="text-[#237E78]" aria-hidden="true" />
                  Web + Mobile ready
                </li>
              </ul>
            </div>

            {/* Interactive Live Product Preview */}
            <div className="lg:col-span-6">
              <WorkspacePreview />
            </div>
          </div>
        </div>
      </section>

      {/* 4 Signature Colourful Outcomes Strip */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-3xl bg-[#237E78] p-6 text-white shadow-xs">
            <p className="text-xs font-semibold text-white/75">Smart Scheduling</p>
            <p className="mt-2 text-3xl font-extrabold">Day + Matrix</p>
            <p className="mt-1.5 text-xs leading-relaxed text-white/85">
              Drag-and-drop swimlanes, 7-day staff grid, double-up calls &amp; 1-click sick Cover
              Runs.
            </p>
          </div>
          <div className="rounded-3xl bg-[#F18D68] p-6 text-slate-950 shadow-xs">
            <p className="text-xs font-semibold text-slate-900/75">Medicines Governance</p>
            <p className="mt-2 text-3xl font-extrabold">Digital eMAR</p>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-900/80">
              Real-time medication rounds with PRN protocols and Controlled Drug witness sign-off.
            </p>
          </div>
          <div className="rounded-3xl bg-[#F8C572] p-6 text-slate-950 shadow-xs">
            <p className="text-xs font-semibold text-slate-900/75">Call Verification</p>
            <p className="mt-2 text-3xl font-extrabold">Live GPS ECM</p>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-900/80">
              Instant arrival and duration variance alerts feeding directly into payroll exports.
            </p>
          </div>
          <div className="rounded-3xl bg-[#7E84B8] p-6 text-white shadow-xs">
            <p className="text-xs font-semibold text-white/80">Multi-Branch Control</p>
            <p className="mt-2 text-3xl font-extrabold">CQC Ready</p>
            <p className="mt-1.5 text-xs leading-relaxed text-white/90">
              Body-map safeguarding reports, RIDDOR flags, role permissions &amp; immutable audit
              trails.
            </p>
          </div>
        </div>
      </section>

      {/* 4 Deep Feature Pillars */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-widest text-[#237E78]">
            One Connected Platform
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0E2F2D] sm:text-4xl">
            Everything your UK domiciliary care team needs — without clunky legacy screens
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Designed with coordinators, registered managers, and frontline carers so daily care
            delivery feels calm, fast, and inspection-ready.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {CORE_PILLARS.map(({ href, icon: Icon, eyebrow, title, description, highlights, badge, border }) => (
            <article
              key={href}
              className={`flex flex-col justify-between rounded-3xl border ${border} bg-white p-7 shadow-2xs transition hover:-translate-y-0.5 hover:shadow-md`}
            >
              <div>
                <div className="flex items-center gap-3">
                  <span className={`grid size-12 place-items-center rounded-2xl ${badge}`}>
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <span className={`rounded-full px-3 py-1 text-xs font-bold ${badge}`}>
                    {eyebrow}
                  </span>
                </div>
                <h3 className="mt-5 text-xl font-bold text-slate-900">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{description}</p>
                <ul className="mt-4 space-y-2">
                  {highlights.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                      <Check size={14} className="shrink-0 text-[#237E78]" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-6 border-t border-slate-100 pt-4">
                <Link
                  href={href}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#237E78] hover:text-[#19635e]"
                >
                  Explore {eyebrow.toLowerCase()}
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Why UK Care Agencies Switch Comparison */}
      <section className="border-y border-slate-200/70 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#237E78]">
              Before &amp; After EnCare
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0E2F2D]">
              Why UK domiciliary agencies leave spreadsheets and legacy systems behind
            </h2>
          </div>

          <div className="mt-8 overflow-hidden rounded-3xl border border-slate-200/80">
            <div className="hidden grid-cols-12 bg-[#0E2F2D] px-6 py-4 text-xs font-bold uppercase tracking-wider text-white md:grid">
              <div className="col-span-3">Daily Workflow</div>
              <div className="col-span-4 text-rose-200">Paper &amp; Legacy Tools</div>
              <div className="col-span-5 text-emerald-200">With EnCare</div>
            </div>
            <div className="divide-y divide-slate-100 bg-white">
              {SWITCH_COMPARISON.map((row) => (
                <div
                  key={row.topic}
                  className="grid gap-3 px-5 py-5 md:grid-cols-12 md:items-center md:px-6"
                >
                  <div className="text-sm font-bold text-slate-900 md:col-span-3">{row.topic}</div>
                  <div className="flex items-start gap-2 text-xs text-slate-500 md:col-span-4">
                    <X size={15} className="mt-0.5 shrink-0 text-rose-500" aria-hidden="true" />
                    <span>{row.before}</span>
                  </div>
                  <div className="flex items-start gap-2 rounded-2xl bg-[#DCF6E8]/60 px-3.5 py-2.5 text-xs font-semibold text-[#0E2F2D] md:col-span-5">
                    <Check size={15} className="mt-0.5 shrink-0 text-[#1B8754]" aria-hidden="true" />
                    <span>{row.after}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Role-Based Teams + Onboarding Steps */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="rounded-3xl border border-slate-200/80 bg-white p-7 shadow-2xs lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ECE6FE] px-3 py-1 text-xs font-bold text-[#5B21B6]">
              <Users size={13} /> Built for Every Role
            </span>
            <h2 className="mt-4 text-2xl font-extrabold text-[#0E2F2D]">
              Tailored views for owners, managers, coordinators &amp; carers
            </h2>
            <ul className="mt-5 space-y-3.5 text-sm">
              {[
                {
                  role: "Account Owners & Directors",
                  desc: "Multi-branch oversight, user permissions, CQC packs & payroll CSVs.",
                },
                {
                  role: "Registered Care Managers",
                  desc: "Care plans, safeguarding body maps, eMAR audits & incident sign-off.",
                },
                {
                  role: "Care Coordinators",
                  desc: "Drag-and-drop swimlanes, 7-day matrix, Smart Auto-Fill & live ECM.",
                },
                {
                  role: "Frontline Care Workers",
                  desc: "Clear mobile My Day schedule, GPS check-in, task checklists & eMAR.",
                },
              ].map((item) => (
                <li key={item.role} className="rounded-2xl bg-[#F4F7F6] p-3.5">
                  <p className="font-bold text-slate-900">{item.role}</p>
                  <p className="mt-0.5 text-xs text-slate-600">{item.desc}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-slate-200/80 bg-white p-7 shadow-2xs lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DCF6E8] px-3 py-1 text-xs font-bold text-[#146C43]">
              <ClipboardCheck size={13} /> Verified Provider Onboarding
            </span>
            <h2 className="mt-4 text-2xl font-extrabold text-[#0E2F2D]">
              Go live with your care agency in four simple steps
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {[
                {
                  n: "01",
                  title: "Submit agency registration",
                  text: "Share your company name, service types, and primary contact on app.myencare.com/apply.",
                },
                {
                  n: "02",
                  title: "Platform Admin approval",
                  text: "Our UK team verifies your care organisation and activates your isolated multi-tenant workspace.",
                },
                {
                  n: "03",
                  title: "Set up branches & roles",
                  text: "Accept your secure owner invitation, add branches, and invite managers, coordinators, and carers.",
                },
                {
                  n: "04",
                  title: "Roster, monitor & export",
                  text: "Start building 7-day rotas, logging digital eMAR rounds, and exporting CQC packs.",
                },
              ].map((step) => (
                <div key={step.n} className="rounded-2xl bg-[#F4F7F6] p-4">
                  <span className="inline-flex rounded-xl bg-white px-2.5 py-1 text-xs font-extrabold text-[#237E78] shadow-2xs">
                    Step {step.n}
                  </span>
                  <h3 className="mt-2.5 text-sm font-bold text-slate-900">{step.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{step.text}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={APP_APPLY_URL}
                className="inline-flex items-center gap-2 rounded-2xl bg-[#237E78] px-5 py-3 text-sm font-bold text-white hover:bg-[#19635e]"
              >
                Register your organisation now
                <ArrowRight size={15} />
              </a>
              <Link
                href="/pricing"
                className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-800 hover:bg-slate-50"
              >
                View pricing plans
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured UK Care Guides */}
      <section className="border-t border-slate-200/70 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#237E78]">
                UK Care Operations Guides
              </p>
              <h2 className="mt-2 text-2xl font-extrabold text-[#0E2F2D] sm:text-3xl">
                Practical playbooks for Registered Managers &amp; Coordinators
              </h2>
            </div>
            <Link
              href="/guides"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#237E78] hover:underline"
            >
              Read all guides
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {CARE_GUIDES.map((guide) => (
              <Link
                key={guide.slug}
                href={`/guides/${guide.slug}`}
                className="group flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-[#F4F7F6]/60 p-5 transition hover:-translate-y-0.5 hover:bg-white hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${guide.badgeClass}`}>
                      {guide.category}
                    </span>
                    <span className="text-[11px] font-medium text-slate-400">{guide.readTime}</span>
                  </div>
                  <h3 className="mt-3 text-sm font-bold leading-snug text-slate-900 group-hover:text-[#237E78]">
                    {guide.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">{guide.description}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#237E78]">
                  Read guide <ArrowRight size={13} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-[#237E78]">
            Frequently Asked Questions
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0E2F2D]">
            Answers for UK domiciliary care providers
          </h2>
        </div>

        <div className="mt-8 space-y-3">
          {HOME_FAQS.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-slate-900">
                <span>{faq.question}</span>
                <span className="text-lg font-normal text-slate-400 transition group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Final CTA Banner */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-[#0E2F2D] via-[#1C5753] to-[#237E78] p-8 text-white shadow-lg sm:p-12">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-emerald-200">
                <FileSpreadsheet size={13} /> Switch without disruption
              </span>
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-4xl">
                Ready to give your care team a calmer, CQC-ready workspace?
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-white/85 sm:text-base">
                Register your care organisation today for Platform Admin verification or book a
                15-minute live walkthrough of EnCare.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={APP_APPLY_URL}
                className="inline-flex min-h-[50px] items-center gap-2 rounded-2xl bg-white px-6 py-3 text-sm font-bold text-[#0E2F2D] shadow-sm transition hover:bg-emerald-50"
              >
                Register organisation
                <ArrowRight size={16} />
              </a>
              <Link
                href="/contact"
                className="inline-flex min-h-[50px] items-center gap-2 rounded-2xl border border-white/30 bg-white/10 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/20"
              >
                Book a demo
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
