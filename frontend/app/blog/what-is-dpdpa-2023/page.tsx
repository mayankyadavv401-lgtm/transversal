import Link from "next/link";
import { getBlogPost } from "../postsData";

const post = getBlogPost("what-is-dpdpa-2023");

export const metadata = {
  title: post?.title,
  description: post?.description,
  keywords: post?.keywords,
  openGraph: {
    title: post?.title,
    description: post?.description,
    url: "https://transversal.in/blog/what-is-dpdpa-2023",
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

export default function WhatIsDPDPAPage() {
  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-slate-100 space-y-8">
      <article className="space-y-6">
        <p className="text-sm text-slate-400">Updated: {post?.published} • {post?.readingTime} read</p>
        <h1 className="text-4xl sm:text-5xl font-semibold">What is DPDPA 2023? Complete Guide for Indian Businesses</h1>
        <p className="text-lg text-slate-200/90">
          India’s Digital Personal Data Protection Act, 2023 (DPDPA) is the country’s first comprehensive privacy law for
          digital personal data. It balances the right to privacy of individuals (data principals) with innovation and
          legitimate use by organizations (data fiduciaries). This guide translates the law into practical steps so
          teams can prepare without guesswork.
        </p>

        <h2 className="text-2xl font-semibold">DPDPA 2023 in brief</h2>
        <p className="text-slate-200/90">
          The DPDPA establishes purpose limitation, notice-led consent, accountability of data fiduciaries, and
          safeguards for children and sensitive processing. A Data Protection Board will investigate breaches and can
          levy penalties up to ₹250 crore per violation, making operational readiness a board-level priority.
        </p>
        <div className="grid gap-4">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <h3 className="text-xl font-semibold mb-2">Core ideas</h3>
            <ul className="list-disc list-inside space-y-2 text-slate-200/90">
              <li>Consent must be free, specific, informed, unconditional, and unbundled from unrelated services.</li>
              <li>Data can be processed for notified legitimate uses and must follow purpose limitation and data minimization.</li>
              <li>Data principals have rights to access, correction, and erasure subject to legal grounds.</li>
              <li>Children’s data (under 18) requires verifiable parental consent and restrictions on tracking or targeting.</li>
            </ul>
          </div>
        </div>

        <h2 className="text-2xl font-semibold">Who the law applies to</h2>
        <p className="text-slate-200/90">
          The Act covers processing of digital personal data in India, whether collected online or digitized later. It
          also reaches entities outside India that offer goods or services to individuals within India. Global SaaS,
          fintech, or e-commerce players serving Indian users therefore become data fiduciaries for those records.
          Limited exemptions exist for law enforcement, court orders, research with de-identified data, and notified
          state purposes. Small entities may receive procedural relaxations once thresholds are published, but they must
          still honor consent, purpose limitation, and reasonable security safeguards.
        </p>

        <h2 className="text-2xl font-semibold">Key obligations to plan for</h2>
        <p className="text-slate-200/90">The DPDPA expects demonstrable controls. Start with these high impact areas:</p>
        <ul className="list-disc list-inside space-y-3 text-slate-200/90">
          <li>
            <strong>Notices and consent:</strong> Provide clear notices in English and local languages, tied to specific
            purposes with retention details. Track consent versions and allow withdrawal, including through consent
            managers when enabled by the ecosystem.
          </li>
          <li>
            <strong>Individual rights:</strong> Build workflows for access, correction, and erasure, with identity
            verification and logged decisions grounded in legal bases such as statutory retention.
          </li>
          <li>
            <strong>Security safeguards:</strong> Use encryption in transit, least-privilege access, secure development
            practices, and vendor security assessments. Document these controls to evidence “reasonable safeguards.”
          </li>
          <li>
            <strong>Breach response:</strong> Prepare a playbook that covers detection, containment, assessment, and
            notification to the Board and affected data principals when required.
          </li>
          <li>
            <strong>Children’s data and transfers:</strong> Implement age assurance, parental consent, and no profiling
            of children. Map cross-border transfers so you can adjust storage or routing if the government restricts
            jurisdictions.
          </li>
        </ul>

        <h2 className="text-2xl font-semibold">Timelines, enforcement, and significant data fiduciaries</h2>
        <p className="text-slate-200/90">
          The Act received Presidential assent in August 2023 and will be operationalized through phased rules and
          notifications. Significant Data Fiduciaries (SDFs) will be designated based on volume, sensitivity, and public
          impact and must appoint a Data Protection Officer in India, run DPIAs, and undergo audits. Even if you are not
          yet an SDF, preparing these capabilities early reduces the cost of future redesigns.
        </p>
        <p className="text-slate-200/90">
          Penalties scale with severity — failure to prevent a data breach can attract fines up to ₹250 crore, while
          neglecting duties related to children’s data or consent can also be penalized. Repeatable controls and logged
          decisions are the best defense during an inquiry by the Board.
        </p>

        <h2 className="text-2xl font-semibold">First 90 days: a practical plan</h2>
        <p className="text-slate-200/90">Treat DPDPA as an operations program. An actionable plan keeps teams aligned.</p>
        <h3 className="text-xl font-semibold">Days 1–30: foundations</h3>
        <ul className="list-disc list-inside space-y-2 text-slate-200/90">
          <li>Inventory personal data across systems, vendors, and data flows. Identify what is digital vs. digitized later.</li>
          <li>Draft notices and consent language that is purpose-specific and easy to read.</li>
          <li>Designate an owner (privacy lead or DPO-equivalent) responsible for sign-offs.</li>
        </ul>
        <h3 className="text-xl font-semibold">Days 31–60: implementation</h3>
        <ul className="list-disc list-inside space-y-2 text-slate-200/90">
          <li>Configure consent capture in product flows and build an easy withdrawal preference center.</li>
          <li>Set up data subject request handling with identity verification and SLA tracking.</li>
          <li>Review vendor contracts for instructions, confidentiality, breach cooperation, and deletion support.</li>
        </ul>
        <h3 className="text-xl font-semibold">Days 61–90: assurance</h3>
        <ul className="list-disc list-inside space-y-2 text-slate-200/90">
          <li>Document retention periods and implement deletion or archival jobs.</li>
          <li>Perform a DPIA for high-risk use cases and document mitigations.</li>
          <li>Train teams on acceptable use, incident response, and handling of children’s data.</li>
        </ul>
        <p className="text-slate-200/90">
          If you need a ready-made structure, start with the <Link href="/checklist" className="text-teal-300 underline-offset-4 hover:underline">DPDPA checklist</Link> that
          maps each step to owners and expected artifacts. You can also review <Link href="/pricing" className="text-teal-300 underline-offset-4 hover:underline">pricing</Link> to pick
          the right level of support.
        </p>

        <h2 className="text-2xl font-semibold">How Transversal supports compliance</h2>
        <p className="text-slate-200/90">
          Transversal combines automated workflows with expert guidance so you can implement DPDPA controls quickly.
          From consent logging to breach drills, the platform keeps evidence organized and audit-ready. We also help you
          navigate evolving rules and assessments for Significant Data Fiduciary designations.
        </p>
        <div className="mt-6 rounded-2xl border border-white/10 bg-gradient-to-r from-teal-500/15 to-emerald-500/10 p-6">
          <h3 className="text-xl font-semibold text-white">Ready to operationalize DPDPA?</h3>
          <p className="mt-2 text-slate-200/90">
            Book a live demo to see how we translate the Act into workflows, templates, and evidence packs tailored to
            your product stack.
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
