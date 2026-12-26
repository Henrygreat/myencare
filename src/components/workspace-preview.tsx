"use client";

import { useState } from "react";
import {
  CalendarRange,
  CheckCircle2,
  Clock,
  FileSpreadsheet,
  MapPin,
  Pill,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";

type TabId = "rota" | "emar" | "ecm" | "cqc";

const TABS: { id: TabId; label: string; icon: typeof CalendarRange; activeTone: string }[] = [
  { id: "rota", label: "7-Day Rota Matrix", icon: CalendarRange, activeTone: "bg-[#237E78] text-white" },
  { id: "emar", label: "Digital eMAR", icon: Pill, activeTone: "bg-[#7E84B8] text-white" },
  { id: "ecm", label: "Live GPS ECM", icon: MapPin, activeTone: "bg-[#F18D68] text-slate-950" },
  { id: "cqc", label: "CQC & Payroll Exports", icon: FileSpreadsheet, activeTone: "bg-[#0E2F2D] text-white" },
];

export function WorkspacePreview() {
  const [tab, setTab] = useState<TabId>("rota");

  return (
    <div className="rounded-3xl border border-slate-200/90 bg-white p-3.5 shadow-xl sm:p-5">
      {/* Window Chrome + Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3.5">
        <div className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-full bg-rose-400" />
          <span className="size-2.5 rounded-full bg-amber-400" />
          <span className="size-2.5 rounded-full bg-emerald-400" />
          <span className="ml-2 rounded-full bg-[#F4F7F6] px-2.5 py-0.5 text-[11px] font-semibold text-slate-500">
            app.myencare.com
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="EnCare feature preview">
          {TABS.map(({ id, label, icon: Icon, activeTone }) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={tab === id}
              onClick={() => setTab(id)}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                tab === id
                  ? `${activeTone} shadow-2xs`
                  : "bg-[#F4F7F6] text-slate-600 hover:bg-slate-200/70"
              }`}
            >
              <Icon size={13} aria-hidden="true" />
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="mt-4">
        {tab === "rota" && (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[#F4F7F6] px-3.5 py-2.5">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-800">
                <Sparkles size={14} className="text-[#237E78]" />
                Weekly Staff Matrix · Smart Auto-Fill Ready
              </div>
              <div className="flex items-center gap-1.5 text-[11px] font-semibold">
                <span className="rounded-full bg-[#DCF6E8] px-2.5 py-0.5 text-[#146C43]">
                  98% Covered
                </span>
                <span className="rounded-full bg-[#FDE2DD] px-2.5 py-0.5 text-[#B91C1C]">
                  1-Click Cover Run
                </span>
              </div>
            </div>

            <div className="overflow-x-auto">
              <div className="min-w-[520px] space-y-2">
                <div className="grid grid-cols-5 gap-2 text-[11px] font-bold text-slate-400">
                  <div className="px-2">Carer · Weekly Load</div>
                  <div>Mon</div>
                  <div>Tue</div>
                  <div>Wed</div>
                  <div>Thu</div>
                </div>

                {[
                  {
                    name: "Hannah Patel",
                    hours: "34 / 37.5h",
                    pct: "90%",
                    cells: [
                      { label: "08:00 · M. Evans", tone: "bg-[#DCF6E8] text-[#146C43]" },
                      { label: "08:30 · 2-Carer", tone: "bg-[#ECE6FE] text-[#5B21B6]" },
                      { label: "09:00 · J. Reid", tone: "bg-[#DCF0FE] text-[#0C4A6E]" },
                      { label: "08:00 · M. Evans", tone: "bg-[#DCF6E8] text-[#146C43]" },
                    ],
                  },
                  {
                    name: "David Okafor",
                    hours: "28 / 35h",
                    pct: "80%",
                    cells: [
                      { label: "08:30 · 2-Carer", tone: "bg-[#ECE6FE] text-[#5B21B6]" },
                      { label: "10:00 · Day Shift", tone: "bg-[#E0E7FF] text-[#3730A3]" },
                      { label: "08:30 · R. Singh", tone: "bg-[#DCF6E8] text-[#146C43]" },
                      { label: "11:00 · eMAR Call", tone: "bg-[#FEF3C7] text-[#92400E]" },
                    ],
                  },
                  {
                    name: "Claire Hughes",
                    hours: "22 / 30h",
                    pct: "73%",
                    cells: [
                      { label: "Annual Leave", tone: "bg-slate-100 text-slate-500" },
                      { label: "09:15 · A. Brown", tone: "bg-[#DCF6E8] text-[#146C43]" },
                      { label: "12:30 · Lunch Call", tone: "bg-[#DCF0FE] text-[#0C4A6E]" },
                      { label: "17:00 · Tea & MAR", tone: "bg-[#FEF3C7] text-[#92400E]" },
                    ],
                  },
                ].map((row) => (
                  <div
                    key={row.name}
                    className="grid grid-cols-5 items-center gap-2 rounded-2xl border border-slate-100 bg-[#FAFBFB] p-2"
                  >
                    <div className="px-1">
                      <p className="text-xs font-bold text-slate-800">{row.name}</p>
                      <div className="mt-1 flex items-center gap-1.5">
                        <div className="h-1.5 w-14 overflow-hidden rounded-full bg-slate-200">
                          <div className="h-full rounded-full bg-[#237E78]" style={{ width: row.pct }} />
                        </div>
                        <span className="text-[10px] font-semibold text-slate-500">{row.hours}</span>
                      </div>
                    </div>
                    {row.cells.map((cell, i) => (
                      <div
                        key={i}
                        className={`rounded-xl px-2.5 py-2 text-[11px] font-semibold ${cell.tone}`}
                      >
                        {cell.label}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === "emar" && (
          <div className="space-y-3">
            <div className="flex items-center justify-between rounded-2xl bg-[#ECE6FE]/60 px-3.5 py-2.5 text-xs">
              <span className="font-bold text-[#4C1D95]">Morning MAR Round · Margaret Evans</span>
              <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-bold text-[#146C43]">
                Controlled Drug Witnessed
              </span>
            </div>
            <div className="space-y-2">
              {[
                {
                  med: "Ramipril 5mg Capsule",
                  dose: "1 capsule · Oral · 08:00",
                  status: "Given",
                  by: "Hannah Patel · 08:12",
                  badge: "bg-[#DCF6E8] text-[#146C43]",
                },
                {
                  med: "Oramorph 10mg/5ml (Controlled Drug)",
                  dose: "2.5ml · PRN Pain · Witnessed",
                  status: "Given · Witnessed",
                  by: "Hannah Patel + Witness: David Okafor",
                  badge: "bg-[#ECE6FE] text-[#5B21B6]",
                },
                {
                  med: "Paracetamol 500mg Tablet (PRN)",
                  dose: "As required · Max 4g/24h",
                  status: "Not Required",
                  by: "Client comfortable · 08:14",
                  badge: "bg-slate-100 text-slate-700",
                },
              ].map((item) => (
                <div
                  key={item.med}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-100 bg-[#FAFBFB] px-3.5 py-3"
                >
                  <div>
                    <p className="text-xs font-bold text-slate-900">{item.med}</p>
                    <p className="text-[11px] text-slate-500">
                      {item.dose} · {item.by}
                    </p>
                  </div>
                  <span className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${item.badge}`}>
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "ecm" && (
          <div className="space-y-3">
            <div className="grid grid-cols-3 gap-2.5">
              <div className="rounded-2xl bg-[#DCF6E8] p-3 text-center">
                <p className="text-xl font-extrabold text-[#146C43]">42</p>
                <p className="text-[11px] font-semibold text-[#146C43]">GPS Verified Today</p>
              </div>
              <div className="rounded-2xl bg-[#DCF0FE] p-3 text-center">
                <p className="text-xl font-extrabold text-[#0C4A6E]">9</p>
                <p className="text-[11px] font-semibold text-[#0C4A6E]">Visits In Progress</p>
              </div>
              <div className="rounded-2xl bg-[#FEF3C7] p-3 text-center">
                <p className="text-xl font-extrabold text-[#92400E]">1</p>
                <p className="text-[11px] font-semibold text-[#92400E]">Late Arrival Flag</p>
              </div>
            </div>
            <div className="space-y-2">
              {[
                {
                  visit: "08:00–08:45 · Margaret Evans (LS6)",
                  carer: "Hannah Patel",
                  status: "Checked in 08:02 · GPS Match (18m)",
                  pill: "bg-[#DCF6E8] text-[#146C43]",
                },
                {
                  visit: "08:30–09:15 · Arthur Reid (LS8 · Double-Up)",
                  carer: "David Okafor & Samira Khan",
                  status: "In Progress · Both Carers Verified",
                  pill: "bg-[#DCF0FE] text-[#0C4A6E]",
                },
                {
                  visit: "09:00–09:30 · Joan Davies (LS12)",
                  carer: "Claire Hughes",
                  status: "+12m Traffic Variance · Office Notified",
                  pill: "bg-[#FEF3C7] text-[#92400E]",
                },
              ].map((row) => (
                <div
                  key={row.visit}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-100 bg-[#FAFBFB] px-3.5 py-2.5"
                >
                  <div>
                    <p className="text-xs font-bold text-slate-900">{row.visit}</p>
                    <p className="text-[11px] text-slate-500">{row.carer}</p>
                  </div>
                  <span className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${row.pill}`}>
                    {row.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "cqc" && (
          <div className="space-y-3">
            <div className="grid gap-2.5 sm:grid-cols-2">
              {[
                {
                  title: "Payroll & Timesheets CSV",
                  desc: "Scheduled vs actual GPS minutes per carer",
                  icon: Clock,
                  tone: "bg-[#DCF6E8] text-[#146C43]",
                },
                {
                  title: "CQC eMAR Compliance Pack",
                  desc: "Every dose, PRN note & Controlled Drug witness",
                  icon: Pill,
                  tone: "bg-[#ECE6FE] text-[#5B21B6]",
                },
                {
                  title: "Safeguarding & RIDDOR Register",
                  desc: "Incident body maps, severity & CQC flags",
                  icon: ShieldCheck,
                  tone: "bg-[#FDE2DD] text-[#9A3412]",
                },
                {
                  title: "Immutable Governance Audit Log",
                  desc: "Who changed what, when, across every branch",
                  icon: Users,
                  tone: "bg-[#DCF0FE] text-[#0C4A6E]",
                },
              ].map(({ title, desc, icon: Icon, tone }) => (
                <div
                  key={title}
                  className="flex items-start gap-3 rounded-2xl border border-slate-100 bg-[#FAFBFB] p-3"
                >
                  <span className={`grid size-9 shrink-0 place-items-center rounded-xl ${tone}`}>
                    <Icon size={17} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-900">{title}</p>
                    <p className="mt-0.5 text-[11px] text-slate-500">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between rounded-2xl bg-[#0E2F2D] px-4 py-2.5 text-xs text-white">
              <span className="flex items-center gap-2 font-semibold">
                <CheckCircle2 size={15} className="text-emerald-300" />
                Ready for CQC Safe, Effective &amp; Well-Led inspections
              </span>
              <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-bold">
                1-Click Export
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
