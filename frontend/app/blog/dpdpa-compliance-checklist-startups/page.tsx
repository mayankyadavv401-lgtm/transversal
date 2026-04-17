import Link from "next/link";
import { getBlogPost } from "../postsData";

const post = getBlogPost("dpdpa-compliance-checklist-startups");

export const metadata = {
  title: post?.title,
  description: post?.description,
  keywords: post?.keywords,
  openGraph: {
    title: post?.title,
    description: post?.description,
    url: "https://transversal.in/blog/dpdpa-compliance-checklist-startups",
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

export default function DPDPAStartupChecklistPage() {
  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-slate-100 space-y-8">
      <article className="space-y-6">
        <p className="text-sm text-slate-400">Updated: {post?.published} • {post?.readingTime} read</p>
        <h1 className="text-4xl sm:text-5xl font-semibold">DPDPA Compliance Checklist for Startups in India</h1>
        <p className="text-lg text-slate-200/90">
          Startups move fast, but DPDPA obligations still apply once you collect personal data from users, employees, or
          pilots. Penalties can reach ₹250 crore per violation, so a lightweight but rigorous approach is essential.
          This 10-step checklist is tailored for resource-constrained teams that need clarity without slowing product
          delivery. Pair it with our <Link href="/checklist" className="text-teal-300 underline-offset-4 hover:underline">interactive checklist</Link> for task owners and timelines.
        </p>

        <h2 className="text-2xl font-semibold">Why privacy readiness matters to early-stage teams</h2>
        <p className="text-slate-200/90">
          Investors, enterprise customers, and regulators expect privacy-by-design. Demonstrating control over data
          inventories, consent, and security boosts sales velocity and reduces remediation costs. DPDPA compliance also
          aligns with global expectations (GDPR, SOC 2, ISO 27001) so you can reuse evidence across markets. Treat it as
          a quality discipline, not just a legal checkbox.
        </p>

        <h2 className="text-2xl font-semibold">The 10-step DPDPA checklist for startups</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 space-y-3">
            <h3 className="text-xl font-semibold">1) Map personal data</h3>
            <p className="text-slate-200/90">
              List what personal data you collect (names, contact, device identifiers, support tickets) and where it
              flows (product databases, analytics, marketing tools, support systems). Distinguish between online
              collection and data digitized later, and note any cross-border transfers for future localization needs.
            </p>
            <h3 className="text-xl font-semibold">2) Draft concise notices</h3>
            <p className="text-slate-200/90">
              Create layered notices that specify purposes, retention, contact points, and rights. Keep them readable and
              consistent across web, mobile, and offline touchpoints. Include a link to your rights workflow so users can
              find it without friction.
            </p>
            <h3 className="text-xl font-semibold">3) Capture and log consent</h3>
            <p className="text-slate-200/90">
              Ensure consent is specific and unbundled from unrelated features. Store timestamps, purposes, and versions
              of the notice presented. Provide simple withdrawal options; align with consent managers when they are made
              available for the ecosystem.
            </p>
            <h3 className="text-xl font-semibold">4) Stand up a rights desk</h3>
            <p className="text-slate-200/90">
              Create a single inbox or portal for access, correction, and erasure requests. Verify identity proportionally
              and track SLAs. Document when you decline a request due to statutory retention or dispute resolution needs.
            </p>
            <h3 className="text-xl font-semibold">5) Build security safeguards</h3>
            <p className="text-slate-200/90">
              Enforce least-privilege access, encrypt data in transit, enable MFA for admins, and harden CI/CD. Keep an
              asset inventory and patch cadence. Document these measures to demonstrate “reasonable security safeguards.”
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 space-y-3">
            <h3 className="text-xl font-semibold">6) Prepare breach response</h3>
            <p className="text-slate-200/90">
              Draft a playbook that covers detection, containment, forensics, and communication. Identify who will engage
              the Data Protection Board and affected data principals if required. Run tabletop exercises twice a year.
            </p>
            <h3 className="text-xl font-semibold">7) Govern vendors</h3>
            <p className="text-slate-200/90">
              Update contracts to include processing instructions, confidentiality, breach cooperation, and deletion or
              return of data. Evaluate sub-processors used by your vendors, especially cloud, analytics, and support
              tools. Maintain records of these assessments.
            </p>
            <h3 className="text-xl font-semibold">8) Manage children’s data</h3>
            <p className="text-slate-200/90">
              If you serve minors, implement age assurance and parental consent. Avoid tracking or targeted advertising to
              children unless the law permits a relaxation. Consider creating separate experiences with stricter defaults.
            </p>
            <h3 className="text-xl font-semibold">9) Define retention and deletion</h3>
            <p className="text-slate-200/90">
              Set retention periods per data category, document legal bases for longer storage, and automate deletion or
              archival jobs. Include vendors in the deletion chain to prevent shadow copies.
            </p>
            <h3 className="text-xl font-semibold">10) Assign accountability</h3>
            <p className="text-slate-200/90">
              Name a privacy lead or DPO-equivalent, even if you are not yet a Significant Data Fiduciary. Provide a
              clear escalation path to founders and security leadership, and track approvals for each rollout.
            </p>
          </div>
        </div>

        <h2 className="text-2xl font-semibold">Governance that won’t slow product</h2>
        <p className="text-slate-200/90">
          Startups often fear privacy programs will stall releases. The antidote is lightweight governance: short design
          reviews for new data uses and checklists embedded in pull requests. Keep a single source of truth for notices,
          consent language, and DPIA templates so teams are not reinventing content.
          If you need a ready-made kit, our <Link href="/pricing" className="text-teal-300 underline-offset-4 hover:underline">plans</Link> include templates and automation that match this checklist.
        </p>

        <h2 className="text-2xl font-semibold">Vendors, investors, and sales readiness</h2>
        <p className="text-slate-200/90">
          Enterprise buyers increasingly require answers on DPDPA readiness. Keep evidence packs handy: data maps, sample
          consent records, incident runbooks, and signed vendor DPAs. This reduces turnaround on security questionnaires
          and shows discipline during fundraising. When you onboard new tools, prioritize vendors that can support
          deletion flows and provide breach cooperation language without heavy negotiation.
        </p>

        <h2 className="text-2xl font-semibold">Practical checkpoints for the next 90 days</h2>
        <ul className="list-disc list-inside space-y-2 text-slate-200/90">
          <li>Week 1–2: finalize notices, choose consent UX patterns, and centralize data maps.</li>
          <li>Week 3–5: implement consent logging, rights workflow, and admin hardening.</li>
          <li>Week 6–8: update vendor contracts, run a breach tabletop, and document retention schedules.</li>
        </ul>
        <p className="text-slate-200/90">
          You can move faster by starting with a pre-built <Link href="/checklist" className="text-teal-300 underline-offset-4 hover:underline">DPDPA checklist</Link> and scaling into automation when you are ready. If you’re deciding between
          self-serve and expert-led options, review <Link href="/pricing" className="text-teal-300 underline-offset-4 hover:underline">pricing</Link> to see which model fits your stage.
        </p>

        <div className="mt-6 rounded-2xl border border-white/10 bg-gradient-to-r from-teal-500/15 to-emerald-500/10 p-6">
          <h3 className="text-xl font-semibold text-white">See how Transversal automates the checklist</h3>
          <p className="mt-2 text-slate-200/90">
            From consent logging to vendor governance, we keep each step trackable and audit-ready. Get a walkthrough of
            the startup playbook with examples mapped to your stack.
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
