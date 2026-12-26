"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import { APP_APPLY_URL } from "@/lib/site";

const PLANS = [
  {
    id: "starter",
    name: "Starter Agency",
    badge: "Up to 25 active carers",
    monthly: 79,
    desc: "Ideal for newly CQC-registered domiciliary agencies moving off spreadsheets and paper MAR charts.",
    highlight: false,
    features: [
      "1 branch · up to 25 active staff",
      "Hourly Swimlane & 7-Day Staff Matrix rota",
      "Digital eMAR & Controlled Drug witnessing",
      "Live GPS Call Monitoring (ECM)",
      "Care plans, tasks & safeguarding body maps",
      "1-click CQC & payroll CSV exports",
    ],
  },
  {
    id: "growth",
    name: "Growing Multi-Branch",
    badge: "Most popular · up to 100 carers",
    monthly: 189,
    desc: "Built for established UK home care providers scaling across multiple runs, coordinators, and branches.",
    highlight: true,
    features: [
      "Up to 5 branches · up to 100 active staff",
      "Everything in Starter Agency",
      "Smart Auto-Fill continuity & postcode matching",
      "1-click Carer Sick Cover Runs & Double-Up calls",
      "CQC/RIDDOR incident tracking & audit trail exports",
      "Priority UK onboarding & coordinator training",
    ],
  },
  {
    id: "enterprise",
    name: "Care Group & Enterprise",
    badge: "100+ carers · unlimited branches",
    monthly: 349,
    desc: "For regional care groups needing multi-branch oversight, dedicated onboarding, and tailored migration support.",
    highlight: false,
    features: [
      "Unlimited branches & custom staff capacity",
      "Everything in Growing Multi-Branch",
      "Dedicated onboarding & data migration assistance",
      "Custom branding & branch-level governance",
      "Quarterly CQC readiness & operational reviews",
      "Direct SLA support channel",
    ],
  },
];

export function PricingCalculator() {
  const [annual, setAnnual] = useState(true);
  const [staffCount, setStaffCount] = useState(35);

  const recommendedId = staffCount <= 25 ? "starter" : staffCount <= 100 ? "growth" : "enterprise";

  return (
    <div className="space-y-10">
      {/* Interactive Team Size Slider + Billing Toggle */}
      <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-lg flex-1">
            <div className="flex items-center justify-between">
              <label htmlFor="staff-slider" className="text-sm font-bold text-slate-900">
                How many active care staff do you roster?
              </label>
              <span className="rounded-full bg-[#DCF6E8] px-3 py-1 text-xs font-extrabold text-[#146C43]">
                {staffCount >= 150 ? "150+ carers" : `${staffCount} carers`}
              </span>
            </div>
            <input
              id="staff-slider"
              type="range"
              min={5}
              max={150}
              step={5}
              value={staffCount}
              onChange={(e) => setStaffCount(Number(e.target.value))}
              className="mt-3 w-full accent-[#237E78]"
            />
            <div className="mt-1 flex justify-between text-[11px] font-medium text-slate-400">
              <span>5 carers</span>
              <span>25</span>
              <span>75</span>
              <span>150+</span>
            </div>
          </div>

          <div className="flex items-center gap-3 self-start rounded-2xl bg-[#F4F7F6] p-1.5 lg:self-center">
            <button
              type="button"
              onClick={() => setAnnual(false)}
              className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                !annual ? "bg-white text-slate-900 shadow-2xs" : "text-slate-600"
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setAnnual(true)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition ${
                annual ? "bg-[#237E78] text-white shadow-2xs" : "text-slate-600"
              }`}
            >
              Annual
              <span className="rounded-full bg-white/20 px-1.5 py-0.5 text-[10px]">Save 15%</span>
            </button>
          </div>
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="grid gap-6 lg:grid-cols-3">
        {PLANS.map((plan) => {
          const price = annual ? Math.round(plan.monthly * 0.85) : plan.monthly;
          const isRecommended = plan.id === recommendedId;

          return (
            <article
              key={plan.id}
              className={`relative flex flex-col justify-between rounded-3xl border p-7 transition ${
                isRecommended
                  ? "border-[#237E78] bg-white shadow-lg ring-2 ring-[#237E78]/20"
                  : "border-slate-200/80 bg-white shadow-2xs"
              }`}
            >
              {isRecommended && (
                <span className="absolute -top-3.5 left-6 inline-flex items-center gap-1 rounded-full bg-[#237E78] px-3.5 py-1 text-xs font-bold text-white shadow-xs">
                  <Sparkles size={12} /> Recommended for your team
                </span>
              )}

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#237E78]">
                  {plan.badge}
                </p>
                <h2 className="mt-2 text-2xl font-extrabold text-slate-900">{plan.name}</h2>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{plan.desc}</p>

                <div className="mt-6 flex items-baseline gap-1.5">
                  <span className="text-4xl font-extrabold tracking-tight text-[#0E2F2D]">
                    £{price}
                  </span>
                  <span className="text-xs font-semibold text-slate-500">
                    / month {annual ? "(billed annually)" : ""}
                  </span>
                </div>

                <ul className="mt-6 space-y-2.5 border-t border-slate-100 pt-5">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2 text-xs font-medium text-slate-700">
                      <Check size={15} className="mt-0.5 shrink-0 text-[#237E78]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 space-y-2.5">
                <a
                  href={APP_APPLY_URL}
                  className={`flex min-h-[46px] w-full items-center justify-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-bold transition ${
                    isRecommended
                      ? "bg-[#237E78] text-white hover:bg-[#19635e]"
                      : "bg-[#F4F7F6] text-slate-900 hover:bg-slate-200/70"
                  }`}
                >
                  Register organisation
                  <ArrowRight size={15} />
                </a>
                <Link
                  href="/contact"
                  className="block text-center text-xs font-semibold text-slate-500 hover:text-[#237E78]"
                >
                  Or book a tailored walkthrough
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
