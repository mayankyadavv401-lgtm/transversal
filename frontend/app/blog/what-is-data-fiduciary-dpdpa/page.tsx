import Link from "next/link";
import { getBlogPost } from "../postsData";

const post = getBlogPost("what-is-data-fiduciary-dpdpa");

export const metadata = {
  title: post?.title,
  description: post?.description,
  keywords: post?.keywords,
  openGraph: {
    title: post?.title,
    description: post?.description,
    url: "https://transversal.in/blog/what-is-data-fiduciary-dpdpa",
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

export default function DataFiduciaryPage() {
  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-slate-100 space-y-8">
      <article className="space-y-6">
        <p className="text-sm text-slate-400">Updated: {post?.published} • {post?.readingTime} read</p>
        <h1 className="text-4xl sm:text-5xl font-semibold">What is a Data Fiduciary Under DPDPA? Roles and Responsibilities</h1>
        <p className="text-lg text-slate-200/90">
          The Digital Personal Data Protection Act (DPDPA) introduces the concept of a “data fiduciary,” shifting the
          focus from mere data controllers to entities that must act in the best interest of data principals. Whether you
          are a startup or a large enterprise, understanding this role is central to building compliant products and
          services.
        </p>

        <h2 className="text-2xl font-semibold">Definition and scope</h2>
        <p className="text-slate-200/90">
          A data fiduciary is any person, company, or entity that determines the purpose and means of processing digital
          personal data. The term captures product companies, platforms, employers handling employee data, and public
          bodies. Data processors, by contrast, process personal data on behalf of a fiduciary under instructions.
        </p>
        <p className="text-slate-200/90">
          Fiduciaries must ensure processing is lawful, fair, and transparent. They must provide notices, obtain consent
          when required, respect rights, and implement security safeguards. These duties cannot be outsourced to a
          processor, though processors can help operationalize them under contract.
        </p>

        <h2 className="text-2xl font-semibold">Significant Data Fiduciaries</h2>
        <p className="text-slate-200/90">
          The government may notify certain fiduciaries as Significant Data Fiduciaries (SDFs) based on factors such as
          the volume and sensitivity of data, risk to rights, public order implications, and potential impact on national
          security. SDFs carry additional obligations: appointing a Data Protection Officer based in India, conducting
          periodic Data Protection Impact Assessments (DPIAs), performing audits, and undertaking other measures that may
          be prescribed.
        </p>
        <p className="text-slate-200/90">
          Even if you are not designated yet, building SDF-grade discipline early pays off. Investors and enterprise
          customers often evaluate whether you can scale safely, and DPIA capability is a recurring due diligence ask.
        </p>

        <h2 className="text-2xl font-semibold">Core duties of a data fiduciary</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 space-y-3">
            <h3 className="text-xl font-semibold">Notices and consent</h3>
            <p className="text-slate-200/90">
              Provide clear notices that state purposes, retention, and rights. Obtain consent that is free, specific,
              informed, unconditional, and unbundled from unrelated services. Enable easy withdrawal, including through
              consent managers when available.
            </p>
            <h3 className="text-xl font-semibold">Purpose limitation and minimization</h3>
            <p className="text-slate-200/90">
              Process only what is necessary for the stated purpose. Avoid repurposing data without a fresh lawful basis
              or consent. Keep collection lean—over-collection increases breach and penalty exposure.
            </p>
            <h3 className="text-xl font-semibold">Security safeguards</h3>
            <p className="text-slate-200/90">
              Implement technical and organizational measures such as encryption in transit, access controls, secure
              development practices, and monitoring. The duty is outcome-based: you must prove the safeguards are
              reasonable for your context.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 space-y-3">
            <h3 className="text-xl font-semibold">Individual rights</h3>
            <p className="text-slate-200/90">
              Respond to access, correction, and erasure requests with identity verification and timely resolutions.
              Maintain logs of decisions, especially when denying erasure due to legal retention needs.
            </p>
            <h3 className="text-xl font-semibold">Children’s data</h3>
            <p className="text-slate-200/90">
              Obtain verifiable parental consent when processing data of children (under 18) and avoid tracking or
              targeted advertising to them unless a relaxation is issued. Consider separate experiences with stricter
              defaults when minors are in scope.
            </p>
            <h3 className="text-xl font-semibold">Accountability</h3>
            <p className="text-slate-200/90">
              Assign ownership for privacy, maintain records of processing, and ensure vendors adhere to your
              instructions. Accountability also means preparing breach response plans and cooperating with the Data
              Protection Board when incidents occur.
            </p>
          </div>
        </div>

        <h2 className="text-2xl font-semibold">Working with data processors</h2>
        <p className="text-slate-200/90">
          While processors act on your instructions, you remain responsible for outcomes. Contracts should cover
          confidentiality, permitted purposes, security measures, breach notification timelines, sub-processor approvals,
          and deletion/return of data. Audit rights and periodic assessments help prove diligence, especially if cross
          border transfers are involved and may be restricted in future notifications.
        </p>

        <h2 className="text-2xl font-semibold">How to know if you might become an SDF</h2>
        <p className="text-slate-200/90">
          Indicators include handling large-scale consumer data, processing children’s data, using profiling or AI-based
          decisioning with meaningful effects, or serving critical infrastructure sectors. If you fit these patterns,
          start appointing a privacy lead, run DPIAs for high-risk features, and prepare to publish contact details for a
          Data Protection Officer in India.
        </p>

        <h2 className="text-2xl font-semibold">Action plan for data fiduciaries</h2>
        <ul className="list-disc list-inside space-y-2 text-slate-200/90">
          <li>Map processing activities and vendors; tag purposes and legal bases for each data category.</li>
          <li>Ship concise notices and consent flows; align product teams on unbundling and withdrawal UX.</li>
          <li>Stand up a rights workflow with SLAs, identity verification, and logged decisions.</li>
          <li>Implement breach detection and response drills with clear ownership and communication plans.</li>
          <li>Document retention schedules and automate deletion or archival jobs across systems.</li>
          <li>Train teams on acceptable use, incident reporting, and handling of children’s data.</li>
        </ul>
        <p className="text-slate-200/90">
          You can start with our <Link href="/checklist" className="text-teal-300 underline-offset-4 hover:underline">DPDPA checklist</Link> and graduate to full automation through the <Link href="/pricing" className="text-teal-300 underline-offset-4 hover:underline">pricing</Link>
          tiers when you need deeper controls and audits.
        </p>

        <div className="mt-6 rounded-2xl border border-white/10 bg-gradient-to-r from-teal-500/15 to-emerald-500/10 p-6">
          <h3 className="text-xl font-semibold text-white">Operate as a trusted data fiduciary</h3>
          <p className="mt-2 text-slate-200/90">
            Transversal helps you evidence accountability: data maps, consent logs, DPIA templates, and vendor reviews in
            one place. See how it fits your stack and audit needs.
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
