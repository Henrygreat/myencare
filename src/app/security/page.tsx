import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Database,
  FileCheck2,
  KeyRound,
  Lock,
  ShieldCheck,
  Users,
} from "lucide-react";
import { APP_APPLY_URL, buildBreadcrumbJsonLd } from "@/lib/site";

export const metadata: Metadata = {
  title: "Security, UK GDPR & Multi-Tenant Governance",
  description:
    "How EnCare protects sensitive UK domiciliary care and health records with strict PostgreSQL tenant isolation, role-based access control, encryption, and immutable audit logs.",
  alternates: { canonical: "/security" },
};

const PILLARS = [
  {
    icon: Database,
    title: "Strict Multi-Tenant Data Isolation",
    body: "Every care organisation's clients, staff profiles, medication records, and visits are strictly scoped by organisation ID at the API and database query layer.",
    tone: "bg-[#DCF6E8] text-[#146C43]",
  },
  {
    icon: Users,
    title: "Granular Role-Based Access Control (RBAC)",
    body: "Separate permission boundaries for Platform Admins, Account Owners, Registered Managers, Care Coordinators, and Care Workers — verified server-side on every request.",
    tone: "bg-[#ECE6FE] text-[#5B21B6]",
  },
  {
    icon: Lock,
    title: "Encryption & Secure Session Management",
    body: "HTTPS/HSTS enforced in transit, bcrypt password hashing, origin-checked state mutations, and instant session invalidation when an account is disabled.",
    tone: "bg-[#DCF0FE] text-[#0C4A6E]",
  },
  {
    icon: FileCheck2,
    title: "Immutable Governance Audit Logs",
    body: "Every rota override, cover run, medication sign-off, role change, and organisation approval is recorded with actor, entity, and timestamp for CQC accountability.",
    tone: "bg-[#FEF3C7] text-[#92400E]",
  },
  {
    icon: ShieldCheck,
    title: "Verified Organisation Onboarding",
    body: "New care organisations cannot spin up anonymous workspaces — every application is reviewed and approved by Platform Admin before activation.",
    tone: "bg-[#FDE2DD] text-[#9A3412]",
  },
  {
    icon: KeyRound,
    title: "Controlled Drug & Clinical Safeguards",
    body: "Server-enforced second-carer witness checks prevent self-witnessing on Controlled Drugs, while sensitive audit exports are restricted to Account Owners and Managers.",
    tone: "bg-teal-100 text-teal-800",
  },
];

export default function SecurityPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Security & UK GDPR", path: "/security" },
  ]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div className="max-w-3xl">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DCF6E8] px-3.5 py-1 text-xs font-bold text-[#146C43]">
          <ShieldCheck size={14} /> UK GDPR &amp; Clinical Data Protection
        </span>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0E2F2D] sm:text-5xl">
          Security built for sensitive UK health &amp; social care records
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">
          Care providers trust EnCare with personal care plans, medication histories, and staff
          records. Security and tenant isolation are enforced in code across every single endpoint.
        </p>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {PILLARS.map(({ icon: Icon, title, body, tone }) => (
          <article
            key={title}
            className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-2xs"
          >
            <span className={`grid size-11 place-items-center rounded-2xl ${tone}`}>
              <Icon size={20} />
            </span>
            <h2 className="mt-4 text-base font-bold text-slate-900">{title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{body}</p>
          </article>
        ))}
      </div>

      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-[#0E2F2D] p-7 text-white sm:p-10">
        <div className="max-w-xl">
          <h2 className="text-xl font-extrabold sm:text-2xl">
            Need security documentation for a local authority tender or CQC audit?
          </h2>
          <p className="mt-1.5 text-sm text-white/80">
            Talk with our team or submit your organisation registration to get started.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-bold text-[#0E2F2D] hover:bg-emerald-50"
          >
            Contact security team
          </Link>
          <a
            href={APP_APPLY_URL}
            className="inline-flex items-center gap-2 rounded-2xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-bold text-white hover:bg-white/20"
          >
            Register organisation <ArrowRight size={15} />
          </a>
        </div>
      </div>
    </div>
  );
}
