import Link from "next/link";
import { ArrowRight, CheckCircle2, ChevronRight } from "lucide-react";
import { APP_APPLY_URL, buildBreadcrumbJsonLd } from "@/lib/site";

export interface FeaturePageProps {
  path: string;
  breadcrumbLabel: string;
  eyebrow: string;
  eyebrowClass: string;
  headline: string;
  subheadline: string;
  heroMetrics: { value: string; label: string; tone: string }[];
  capabilities: { title: string; description: string }[];
  workflowTitle: string;
  workflowSteps: string[];
  relatedLinks: { href: string; label: string; desc: string }[];
}

export function FeaturePageTemplate(props: FeaturePageProps) {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: props.breadcrumbLabel, path: props.path },
  ]);

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* Breadcrumb & Hero */}
      <section className="border-b border-slate-200/70 bg-gradient-to-br from-white via-[#F4F7F6] to-[#DCF6E8]/60">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
            <Link href="/" className="hover:text-[#237E78]">
              Home
            </Link>
            <ChevronRight size={13} />
            <span className="text-slate-800">{props.breadcrumbLabel}</span>
          </nav>

          <div className="mt-5 max-w-3xl space-y-5">
            <span className={`inline-flex rounded-full px-3.5 py-1 text-xs font-bold ${props.eyebrowClass}`}>
              {props.eyebrow}
            </span>
            <h1 className="text-3xl font-extrabold tracking-tight text-[#0E2F2D] sm:text-5xl sm:leading-[1.1]">
              {props.headline}
            </h1>
            <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
              {props.subheadline}
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={APP_APPLY_URL}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-2xl bg-[#237E78] px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#19635e]"
              >
                Register your care organisation
                <ArrowRight size={15} />
              </a>
              <Link
                href="/contact"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-2xl border border-slate-200 bg-white px-6 py-3 text-sm font-bold text-slate-800 hover:bg-slate-50"
              >
                Book a live demo
              </Link>
            </div>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {props.heroMetrics.map((m) => (
              <div key={m.label} className={`rounded-3xl p-5 shadow-2xs ${m.tone}`}>
                <p className="text-2xl font-extrabold">{m.value}</p>
                <p className="mt-1 text-xs font-medium opacity-85">{m.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities Grid */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-extrabold tracking-tight text-[#0E2F2D] sm:text-3xl">
          Built for real-world UK care workflows
        </h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {props.capabilities.map((cap) => (
            <article
              key={cap.title}
              className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-2xs"
            >
              <h3 className="text-base font-bold text-slate-900">{cap.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{cap.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Operational Checklist */}
      <section className="border-y border-slate-200/70 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-[#F4F7F6] p-7 sm:p-10">
            <h2 className="text-2xl font-extrabold text-[#0E2F2D]">{props.workflowTitle}</h2>
            <ul className="mt-6 grid gap-3.5 sm:grid-cols-2">
              {props.workflowSteps.map((step) => (
                <li
                  key={step}
                  className="flex items-start gap-2.5 rounded-2xl bg-white p-4 text-sm font-medium text-slate-800 shadow-2xs"
                >
                  <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-[#237E78]" />
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Cross-Link Related Features */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <h2 className="text-xl font-extrabold text-[#0E2F2D]">Explore more of EnCare</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {props.relatedLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group rounded-3xl border border-slate-200/80 bg-white p-5 shadow-2xs transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <p className="text-sm font-bold text-slate-900 group-hover:text-[#237E78]">
                {link.label}
              </p>
              <p className="mt-1 text-xs text-slate-600">{link.desc}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#237E78]">
                Learn more <ArrowRight size={13} />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
