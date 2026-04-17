import Link from "next/link";
import { getBlogPost } from "../postsData";

const post = getBlogPost("dpdp-rules-2025");

export const metadata = {
  title: post?.title,
  description: post?.description,
  keywords: post?.keywords,
  openGraph: {
    title: post?.title,
    description: post?.description,
    url: "https://transversal.in/blog/dpdp-rules-2025",
    images: [{ url: "https://transversal.in/og-image.jpg" }],
    siteName: "Transversal",
    locale: "en_IN",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    images: ["https://transversal.in/og-image.jpg"],
  },
};

export default function DPDP2025RulesPage() {
  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-slate-100 space-y-8">
      <article className="space-y-6">
        <p className="text-sm text-slate-400">Updated: {post?.published} • {post?.readingTime} read</p>
        <h1 className="text-4xl sm:text-5xl font-semibold">DPDP Rules 2025: What Changed and What It Means for Your Business</h1>
        <p className="text-lg text-slate-200/90">
          The Digital Personal Data Protection Rules, 2025 operationalize the DPDPA by detailing notices, reporting
          expectations, and governance mechanics. While the Act provides the framework, the Rules translate it into
          processes that companies must run every day. This article summarizes the updates, the enforcement timeline, and
          practical steps to stay ready.
        </p>

        <h2 className="text-2xl font-semibold">What the 2025 Rules clarify</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 space-y-3">
            <h3 className="text-xl font-semibold">Notices and consent</h3>
            <p className="text-slate-200/90">
              The Rules reinforce that notices must be clear, concise, and available in English and relevant languages.
              They emphasize unbundled consent, simple withdrawal, and consistent presentation across channels. Templates
              provided by industry bodies can be used if they match your purposes and data flows.
            </p>
            <h3 className="text-xl font-semibold">Consent managers</h3>
            <p className="text-slate-200/90">
              The Rules outline accreditation and operational standards for consent managers, including security,
              interoperability, and transparency requirements. Businesses should prepare to receive and honor instructions
              from authorized managers and reconcile them with internal preference stores.
            </p>
            <h3 className="text-xl font-semibold">Children’s data</h3>
            <p className="text-slate-200/90">
              Detailed expectations for age assurance and parental consent are highlighted. The Rules maintain the
              prohibition on tracking or targeted advertising to children unless a specific relaxation is notified for
              certain services in the public interest.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 space-y-3">
            <h3 className="text-xl font-semibold">Breach reporting</h3>
            <p className="text-slate-200/90">
              Companies are expected to notify the Data Protection Board and affected data principals of qualifying
              breaches without undue delay, following formats that include incident description, scope, mitigation steps,
              and contact details. Internal detection and logging capabilities therefore matter more than ever.
            </p>
            <h3 className="text-xl font-semibold">Cross-border transfers</h3>
            <p className="text-slate-200/90">
              The Rules reiterate that transfers are permitted except to countries that may be restricted by government
              notification. Organizations should maintain visibility into storage locations and routing and retain the
              ability to localize if a jurisdiction becomes restricted.
            </p>
            <h3 className="text-xl font-semibold">Significant Data Fiduciaries</h3>
            <p className="text-slate-200/90">
              Criteria for designation remain tied to volume, sensitivity, risk, and public impact. The Rules provide
              more structure to DPIAs, audit expectations, and DPO responsibilities, reinforcing the need for proactive
              risk assessments.
            </p>
          </div>
        </div>

        <h2 className="text-2xl font-semibold">Enforcement timeline and phasing</h2>
        <p className="text-slate-200/90">
          The government is expected to notify commencement dates in phases, beginning with obligations that require less
          technical change (notices, consent withdrawal) and moving toward more complex requirements (cross-border
          adjustments, full DPIA cycles for Significant Data Fiduciaries). Organizations should track official
          notifications closely; relying on hearsay is risky. Use the early window to validate your controls and close
          gaps before enforcement starts.
        </p>

        <h2 className="text-2xl font-semibold">Operational changes to prioritize</h2>
        <ul className="list-disc list-inside space-y-2 text-slate-200/90">
          <li>Refresh notices to match Rule wording and ensure multilingual availability where your user base needs it.</li>
          <li>Implement granular consent and withdrawal flows that are consistent across web, mobile, and offline forms.</li>
          <li>Update data maps with storage locations to prepare for potential country-specific transfer restrictions.</li>
          <li>Set up breach playbooks aligned to Rule formats, including evidence collection and communication paths.</li>
          <li>Prepare DPIA templates and audit schedules if you might be designated a Significant Data Fiduciary.</li>
          <li>Update vendor contracts for breach cooperation, deletion support, and localization flexibility.</li>
        </ul>

        <h2 className="text-2xl font-semibold">How the Rules affect teams day-to-day</h2>
        <p className="text-slate-200/90">
          Product and engineering teams will need to design unbundled consent and fast withdrawal. Security teams must
          improve detection and logging to meet breach-reporting expectations. Legal and compliance teams should create
          response templates and a clear contact point for the Board. Operations teams must maintain evidence packs and
          coordinate with vendors to ensure obligations cascade downstream.
        </p>

        <h2 className="text-2xl font-semibold">Quarter-by-quarter readiness plan</h2>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4 space-y-3">
          <h3 className="text-xl font-semibold">Quarter 1: foundation</h3>
          <p className="text-slate-200/90">
            Finalize notices, consent UX, and the process for handling rights. Map data flows, storage locations, and
            vendors; identify any transfers that may need localization if a restriction is notified.
          </p>
          <h3 className="text-xl font-semibold">Quarter 2: automation</h3>
          <p className="text-slate-200/90">
            Automate consent logging, withdrawal propagation, and breach detection alerts. Stand up a rights desk with
            SLA tracking and audit trails. Update vendor contracts and collect proof of their safeguards.
          </p>
          <h3 className="text-xl font-semibold">Quarter 3: assurance</h3>
          <p className="text-slate-200/90">
            Conduct DPIAs for higher-risk features, test your breach playbook, and gather evidence (screenshots, logs,
            policies) into an organized repository. Train teams on new Rule expectations and escalation paths.
          </p>
        </div>

        <h2 className="text-2xl font-semibold">Next steps for your organization</h2>
        <p className="text-slate-200/90">
          Start with a structured plan, even if enforcement dates are staggered. Use the <Link href="/checklist" className="text-teal-300 underline-offset-4 hover:underline">DPDPA checklist</Link> to track
          owners and status, and compare <Link href="/pricing" className="text-teal-300 underline-offset-4 hover:underline">pricing</Link> tiers if you want automation for consent, rights, and breach readiness. Early action reduces the
          risk of rushed changes when notifications arrive.
        </p>

        <div className="mt-6 rounded-2xl border border-white/10 bg-gradient-to-r from-teal-500/15 to-emerald-500/10 p-6">
          <h3 className="text-xl font-semibold text-white">Stay ahead of the 2025 Rules</h3>
          <p className="mt-2 text-slate-200/90">
            Transversal gives you a living compliance workspace: data maps, consent logs, breach drills, and vendor
            governance tied to the new Rules. See how we keep evidence organized for Board inquiries.
          </p>
          <div className="mt-4">
            <Link
              href="/book-demo"
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-slate-900 font-semibold shadow-lg shadow-teal-500/25 hover:shadow-xl hover:-translate-y-0.5 transition"
            >
              Book a demo
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3" />
              </svg>
            </Link>
          </div>
        </div>
      </article>
    </main>
  );
}
