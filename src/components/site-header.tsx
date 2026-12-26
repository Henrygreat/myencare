"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  CalendarRange,
  ChevronDown,
  MapPin,
  Menu,
  Pill,
  ShieldCheck,
  X,
} from "lucide-react";
import { EnCareLogo } from "@/components/encare-logo";
import { APP_APPLY_URL, APP_LOGIN_URL } from "@/lib/site";

const FEATURE_LINKS = [
  {
    href: "/features/rostering",
    title: "Smart Rota & 7-Day Matrix",
    desc: "Swimlanes, double-up calls, auto-fill & sick cover runs",
    icon: CalendarRange,
    tone: "bg-[#DCF6E8] text-[#146C43]",
  },
  {
    href: "/features/emar",
    title: "Digital eMAR & Medications",
    desc: "Controlled Drug witness checks & PRN tracking",
    icon: Pill,
    tone: "bg-[#ECE6FE] text-[#5B21B6]",
  },
  {
    href: "/features/call-monitoring",
    title: "Live GPS Call Monitoring (ECM)",
    desc: "Real-time arrival & duration variance tracking",
    icon: MapPin,
    tone: "bg-[#DCF0FE] text-[#0C4A6E]",
  },
  {
    href: "/features/cqc-compliance",
    title: "CQC Compliance & Body Maps",
    desc: "Care plans, safeguarding, RIDDOR & 1-click CSV exports",
    icon: ShieldCheck,
    tone: "bg-[#FEF3C7] text-[#92400E]",
  },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [featuresOpen, setFeaturesOpen] = useState(false);
  const featuresMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!featuresOpen) return;
    function onPointerDown(event: MouseEvent) {
      if (featuresMenuRef.current && !featuresMenuRef.current.contains(event.target as Node)) {
        setFeaturesOpen(false);
      }
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setFeaturesOpen(false);
    }
    document.addEventListener("mousedown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [featuresOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center" onClick={() => setMobileOpen(false)}>
          <EnCareLogo variant="full" height={34} priority />
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          <div ref={featuresMenuRef} className="relative">
            <button
              type="button"
              onClick={() => setFeaturesOpen((v) => !v)}
              aria-expanded={featuresOpen}
              aria-haspopup="menu"
              className={`inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-semibold transition ${
                pathname.startsWith("/features")
                  ? "bg-[#DCF6E8] text-[#146C43]"
                  : "text-slate-700 hover:bg-slate-100 hover:text-slate-950"
              }`}
            >
              Features
              <ChevronDown
                size={15}
                className={`transition-transform ${featuresOpen ? "rotate-180" : ""}`}
              />
            </button>

            {featuresOpen && (
              <div className="absolute left-0 top-full w-[420px] pt-2" role="menu">
                <div className="grid gap-1.5 rounded-3xl border border-slate-200/90 bg-white p-3 shadow-xl">
                  {FEATURE_LINKS.map(({ href, title, desc, icon: Icon, tone }) => (
                    <Link
                      key={href}
                      href={href}
                      onClick={() => setFeaturesOpen(false)}
                      className="flex items-start gap-3 rounded-2xl p-2.5 transition hover:bg-[#F4F7F6]"
                    >
                      <span className={`grid size-9 shrink-0 place-items-center rounded-xl ${tone}`}>
                        <Icon size={17} aria-hidden="true" />
                      </span>
                      <span>
                        <span className="block text-sm font-bold text-slate-900">{title}</span>
                        <span className="block text-xs text-slate-500">{desc}</span>
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {[
            { href: "/pricing", label: "Pricing" },
            { href: "/security", label: "Security & GDPR" },
            { href: "/guides", label: "UK Care Guides" },
            { href: "/contact", label: "Book a Demo" },
          ].map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-3.5 py-2 text-sm font-semibold transition ${
                  active
                    ? "bg-[#DCF6E8] text-[#146C43]"
                    : "text-slate-700 hover:bg-slate-100 hover:text-slate-950"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <a
            href={APP_LOGIN_URL}
            className="inline-flex h-10 items-center rounded-full border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 hover:text-[#237E78]"
          >
            Sign in
          </a>
          <a
            href={APP_APPLY_URL}
            className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#237E78] px-5 text-sm font-semibold text-white shadow-xs transition hover:bg-[#19635e]"
          >
            Register organisation
            <ArrowRight size={15} aria-hidden="true" />
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
          className="grid size-10 place-items-center rounded-xl border border-slate-200 bg-white text-slate-700 lg:hidden"
        >
          {mobileOpen ? <X size={19} /> : <Menu size={19} />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200/80 bg-white px-4 py-5 shadow-lg lg:hidden">
          <div className="space-y-4">
            <div className="space-y-1.5">
              <p className="px-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Platform Features
              </p>
              {FEATURE_LINKS.map(({ href, title, icon: Icon, tone }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-3 rounded-2xl px-2.5 py-2 text-sm font-semibold text-slate-800 hover:bg-[#F4F7F6]"
                >
                  <span className={`grid size-8 place-items-center rounded-xl ${tone}`}>
                    <Icon size={15} />
                  </span>
                  {title}
                </Link>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-2 border-t border-slate-100 pt-3">
              {[
                { href: "/pricing", label: "Pricing" },
                { href: "/security", label: "Security & GDPR" },
                { href: "/guides", label: "UK Care Guides" },
                { href: "/contact", label: "Book a Demo" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl bg-[#F4F7F6] px-3 py-2.5 text-center text-sm font-semibold text-slate-800"
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="flex flex-col gap-2.5 border-t border-slate-100 pt-3">
              <a
                href={APP_APPLY_URL}
                className="flex min-h-[46px] items-center justify-center gap-2 rounded-2xl bg-[#237E78] px-4 py-2.5 text-sm font-semibold text-white"
              >
                Register your care organisation
                <ArrowRight size={15} />
              </a>
              <a
                href={APP_LOGIN_URL}
                className="flex min-h-[44px] items-center justify-center rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700"
              >
                Sign in to EnCare
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
