"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { APP_APPLY_URL } from "@/lib/site";

export function DemoRequestForm() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [organisationName, setOrganisationName] = useState("");
  const [staffBand, setStaffBand] = useState<"1-25" | "26-75" | "76-150" | "150+">("1-25");
  const [notes, setNotes] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/demo-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          organisationName,
          staffBand,
          notes,
        }),
      });
      const json = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(json.error || "Could not submit your request. Please check your details.");
        return;
      }
      setSubmitted(true);
    } catch {
      setError("Network error while sending your request. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  if (submitted) {
    return (
      <div className="rounded-3xl border border-emerald-200 bg-emerald-50/70 p-8 text-center">
        <div className="mx-auto grid size-14 place-items-center rounded-full bg-[#DCF6E8] text-[#146C43]">
          <CheckCircle2 size={28} />
        </div>
        <h2 className="mt-4 text-xl font-extrabold text-slate-900">Demo request received</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
          Thank you, <strong>{fullName}</strong>. Our UK care onboarding team will reach out to{" "}
          <strong>{email}</strong> shortly to arrange your walkthrough of EnCare.
        </p>
        <div className="mt-6">
          <a
            href={APP_APPLY_URL}
            className="inline-flex items-center gap-2 rounded-2xl bg-[#237E78] px-5 py-3 text-sm font-bold text-white hover:bg-[#19635e]"
          >
            Want to register your organisation now?
            <ArrowRight size={15} />
          </a>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-bold text-slate-700">
            Your full name <span className="text-rose-500">*</span>
          </label>
          <input
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="e.g. Claire Bennett"
            className="mt-1.5 w-full rounded-2xl border border-slate-200 bg-[#F4F7F6] px-4 py-3 text-sm text-slate-900 outline-none focus:border-[#237E78] focus:bg-white"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-700">
            Work email <span className="text-rose-500">*</span>
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="claire@sunrisecare.co.uk"
            className="mt-1.5 w-full rounded-2xl border border-slate-200 bg-[#F4F7F6] px-4 py-3 text-sm text-slate-900 outline-none focus:border-[#237E78] focus:bg-white"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-bold text-slate-700">
            Care organisation name <span className="text-rose-500">*</span>
          </label>
          <input
            type="text"
            required
            value={organisationName}
            onChange={(e) => setOrganisationName(e.target.value)}
            placeholder="e.g. Sunrise Home Care Ltd"
            className="mt-1.5 w-full rounded-2xl border border-slate-200 bg-[#F4F7F6] px-4 py-3 text-sm text-slate-900 outline-none focus:border-[#237E78] focus:bg-white"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-700">Phone number (optional)</label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="07700 900000"
            className="mt-1.5 w-full rounded-2xl border border-slate-200 bg-[#F4F7F6] px-4 py-3 text-sm text-slate-900 outline-none focus:border-[#237E78] focus:bg-white"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold text-slate-700">Active care staff</label>
        <select
          value={staffBand}
          onChange={(e) => setStaffBand(e.target.value as "1-25" | "26-75" | "76-150" | "150+")}
          className="mt-1.5 w-full rounded-2xl border border-slate-200 bg-[#F4F7F6] px-4 py-3 text-sm text-slate-900 outline-none focus:border-[#237E78] focus:bg-white"
        >
          <option value="1-25">1 – 25 care staff</option>
          <option value="26-75">26 – 75 care staff</option>
          <option value="76-150">76 – 150 care staff</option>
          <option value="150+">150+ care staff (multi-branch group)</option>
        </select>
      </div>

      <div>
        <label className="block text-xs font-bold text-slate-700">
          What would you like to see on the demo?
        </label>
        <textarea
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="e.g. Weekly staff matrix, double-up calls, digital eMAR with Controlled Drugs, CQC exports..."
          className="mt-1.5 w-full rounded-2xl border border-slate-200 bg-[#F4F7F6] px-4 py-3 text-sm text-slate-900 outline-none focus:border-[#237E78] focus:bg-white"
        />
      </div>

      {error && (
        <p className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-semibold text-rose-700">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={busy}
        className="flex min-h-[50px] w-full items-center justify-center gap-2 rounded-2xl bg-[#237E78] px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#19635e] disabled:opacity-60"
      >
        {busy ? "Sending request..." : "Request my live EnCare demo"}
        <ArrowRight size={16} />
      </button>
    </form>
  );
}
