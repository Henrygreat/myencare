import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, ChevronRight } from "lucide-react";
import { CARE_GUIDES, getGuideBySlug } from "@/lib/guides";
import { APP_APPLY_URL, buildBreadcrumbJsonLd, SITE_META, SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return CARE_GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return {};
  return {
    title: guide.title,
    description: guide.description,
    alternates: { canonical: `/guides/${guide.slug}` },
    openGraph: {
      type: "article",
      title: `${guide.title} | ${SITE_META.name}`,
      description: guide.description,
      url: `/guides/${guide.slug}`,
      publishedTime: guide.publishedAt,
    },
  };
}

export default async function GuideDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) notFound();

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "UK Care Guides", path: "/guides" },
    { name: guide.title, path: `/guides/${guide.slug}` },
  ]);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    datePublished: guide.publishedAt,
    author: { "@type": "Organization", name: SITE_META.name, url: SITE_URL },
    publisher: {
      "@type": "Organization",
      name: SITE_META.name,
      logo: { "@type": "ImageObject", url: `${SITE_URL}/icon-512.png` },
    },
    mainEntityOfPage: `${SITE_URL}/guides/${guide.slug}`,
  };

  return (
    <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([breadcrumbJsonLd, articleJsonLd]) }}
      />

      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
        <Link href="/" className="hover:text-[#237E78]">
          Home
        </Link>
        <ChevronRight size={13} />
        <Link href="/guides" className="hover:text-[#237E78]">
          Guides
        </Link>
        <ChevronRight size={13} />
        <span className="truncate text-slate-800">{guide.category}</span>
      </nav>

      <header className="mt-6">
        <div className="flex items-center gap-3">
          <span className={`rounded-full px-3 py-1 text-xs font-bold ${guide.badgeClass}`}>
            {guide.category}
          </span>
          <span className="text-xs font-medium text-slate-500">{guide.readTime}</span>
          <span className="text-xs text-slate-400">·</span>
          <time className="text-xs text-slate-500" dateTime={guide.publishedAt}>
            {new Date(guide.publishedAt).toLocaleDateString("en-GB", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </time>
        </div>

        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0E2F2D] sm:text-4xl">
          {guide.title}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">
          {guide.description}
        </p>
      </header>

      <div className="mt-8 space-y-8 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-2xs sm:p-10">
        {guide.sections.map((section) => (
          <section key={section.heading} className="space-y-3">
            <h2 className="text-xl font-bold text-[#0E2F2D]">{section.heading}</h2>
            {section.paragraphs.map((p, idx) => (
              <p key={idx} className="text-sm leading-7 text-slate-700 sm:text-base">
                {p}
              </p>
            ))}
            {section.bullets && (
              <ul className="space-y-2.5 pt-2">
                {section.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2.5 rounded-2xl bg-[#F4F7F6] p-3.5 text-sm text-slate-800"
                  >
                    <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-[#237E78]" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>

      {/* Bottom CTA */}
      <div className="mt-10 rounded-3xl bg-[#0E2F2D] p-7 text-white sm:p-9">
        <h2 className="text-xl font-extrabold">Put this playbook into practice with EnCare</h2>
        <p className="mt-1.5 text-sm text-white/80">
          See how EnCare connects smart rostering, digital eMAR, live GPS ECM, and CQC exports in
          one workspace.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href={APP_APPLY_URL}
            className="inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-2.5 text-sm font-bold text-[#0E2F2D] hover:bg-emerald-50"
          >
            Register organisation <ArrowRight size={15} />
          </a>
          <Link
            href="/guides"
            className="inline-flex items-center gap-1.5 rounded-2xl border border-white/25 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
          >
            <ArrowLeft size={14} /> All UK Care Guides
          </Link>
        </div>
      </div>
    </article>
  );
}
