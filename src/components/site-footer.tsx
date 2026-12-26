import Link from "next/link";
import { EnCareLogo } from "@/components/encare-logo";
import { APP_APPLY_URL, APP_LOGIN_URL } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200/80 bg-[#0E2F2D] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="space-y-4 lg:col-span-4">
            <Link href="/" className="inline-flex">
              <EnCareLogo variant="on-dark" height={34} />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-slate-300/85">
              Modern UK domiciliary care management software for smart staff rostering, digital
              eMAR, live GPS call monitoring (ECM), and CQC inspection readiness.
            </p>
            <div className="flex flex-wrap gap-2 pt-1 text-xs font-semibold">
              <span className="rounded-full bg-white/10 px-3 py-1 text-emerald-200">
                UK CQC Aligned
              </span>
              <span className="rounded-full bg-white/10 px-3 py-1 text-sky-200">
                UK GDPR Isolated
              </span>
            </div>
          </div>

          {/* Features */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-white">Platform</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/features/rostering" className="transition hover:text-white">
                  Smart Rota &amp; 7-Day Matrix
                </Link>
              </li>
              <li>
                <Link href="/features/emar" className="transition hover:text-white">
                  Digital eMAR &amp; Controlled Drugs
                </Link>
              </li>
              <li>
                <Link href="/features/call-monitoring" className="transition hover:text-white">
                  Live GPS Call Monitoring (ECM)
                </Link>
              </li>
              <li>
                <Link href="/features/cqc-compliance" className="transition hover:text-white">
                  CQC Compliance &amp; Exports
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-bold uppercase tracking-wider text-white">Resources</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/pricing" className="transition hover:text-white">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="/guides" className="transition hover:text-white">
                  UK Care Guides
                </Link>
              </li>
              <li>
                <Link href="/security" className="transition hover:text-white">
                  Security &amp; UK GDPR
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-white">
                  Book a Demo
                </Link>
              </li>
            </ul>
          </div>

          {/* Get Started */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-white">Get Started</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href={APP_APPLY_URL} className="font-semibold text-emerald-300 hover:text-white">
                  Register your care organisation →
                </a>
              </li>
              <li>
                <a href={APP_LOGIN_URL} className="transition hover:text-white">
                  Sign in to app.myencare.com
                </a>
              </li>
              <li>
                <Link href="/privacy" className="transition hover:text-white">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="transition hover:text-white">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>© {new Date().getFullYear()} EnCare. Built for UK domiciliary care providers.</p>
          <p>Care, connected. · myencare.com</p>
        </div>
      </div>
    </footer>
  );
}
