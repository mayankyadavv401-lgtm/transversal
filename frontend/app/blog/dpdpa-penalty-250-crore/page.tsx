import Link from "next/link";
import { getBlogPost } from "../postsData";

const post = getBlogPost("dpdpa-penalty-250-crore");

export const metadata = {
  title: post?.title,
  description: post?.description,
  keywords: post?.keywords,
  openGraph: {
    title: post?.title,
    description: post?.description,
    url: "https://transversal.in/blog/dpdpa-penalty-250-crore",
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

export default function DPDPApenaltiesPage() {
  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-slate-100 space-y-8">
      <article className="space-y-6">
        <p className="text-sm text-slate-400">Updated: {post?.published} • {post?.readingTime} read</p>
        <h1 className="text-4xl sm:text-5xl font-semibold">DPDPA Penalties Explained: How to Avoid the ₹250 Crore Fine</h1>
        <p className="text-lg text-slate-200/90">
          The Digital Personal Data Protection Act allows penalties up to ₹250 crore per violation. The number is
          headline-grabbing, but what matters is understanding the behaviors that trigger enforcement and how to design
          defenses. This guide breaks down penalty categories, the role of the Data Protection Board, and the controls
          that most effectively lower risk for Indian businesses.
        </p>

        <h2 className="text-2xl font-semibold">How DPDPA penalties are structured</h2>
        <p className="text-slate-200/90">
          The Act uses a schedule of maximum penalties for different failings. The Data Protection Board considers
          factors like the nature of the violation, duration, mitigation, and whether the fiduciary repeated offenses.
          Penalties are monetary rather than turnover-based, so even small entities can face significant exposure if
          they neglect basic safeguards.
        </p>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4 space-y-2">
          <h3 className="text-xl font-semibold">Common violation types</h3>
          <ul className="list-disc list-inside space-y-2 text-slate-200/90">
            <li>Failure to take reasonable security safeguards, leading to a personal data breach.</li>
            <li>Non-fulfilment of duties regarding children’s data, such as lack of parental consent or tracking minors.</li>
            <li>Failure to honor data principal rights (access, correction, erasure) or to process withdrawal of consent.</li>
            <li>Non-compliance with obligations imposed on Significant Data Fiduciaries, including DPIA and audit duties.</li>
            <li>Failure to furnish information requested by the Board or to comply with its directions.</li>
          </ul>
        </div>

        <h2 className="text-2xl font-semibold">Risk drivers that increase penalties</h2>
        <p className="text-slate-200/90">
          Cases are evaluated individually. Certain behaviors tend to amplify penalties: delayed breach notification,
          weak authentication for admin accounts, inconsistent consent capture, and lack of cooperation with the Board.
          Repeat offenses or ignoring prior advisories also weigh heavily. Documenting mitigations and showing a prompt,
          transparent response can materially reduce liability.
        </p>

        <h2 className="text-2xl font-semibold">Controls that prevent the worst-case scenario</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <h3 className="text-xl font-semibold">Secure by default</h3>
            <p className="text-slate-200/90">
              Enforce MFA for administrators, encrypt data in transit, segregate environments, and implement least
              privilege. Run vulnerability scans and patch critical issues quickly. Maintain change logs for sensitive
              systems and rotate secrets regularly.
            </p>
            <h3 className="text-xl font-semibold">Consent and rights discipline</h3>
            <p className="text-slate-200/90">
              Keep auditable logs of consent versions, timestamps, and purposes. Provide easy withdrawal and respond to
              rights requests with identity verification and clear SLA tracking. Link your notices to a living data map
              to avoid purpose creep.
            </p>
            <h3 className="text-xl font-semibold">Children’s data safeguards</h3>
            <p className="text-slate-200/90">
              Use age assurance and parental consent flows if you serve minors. Avoid targeted advertising to children
              and disable profiling unless a relaxation is issued. Review in-app copy and analytics settings to prevent
              inadvertent tracking.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <h3 className="text-xl font-semibold">Breach readiness</h3>
            <p className="text-slate-200/90">
              Prepare a playbook with detection, containment, forensics, legal assessment, and communications. Define who
              informs the Board and affected data principals if required. Run tabletop exercises at least twice a year
              and ensure logs are retained for investigation.
            </p>
            <h3 className="text-xl font-semibold">Vendor governance</h3>
            <p className="text-slate-200/90">
              Contracts should include processing instructions, confidentiality, breach cooperation, and deletion
              support. Monitor sub-processors and ensure they can localize or reroute data if cross-border restrictions
              are issued. Maintain proof of these reviews to demonstrate diligence.
            </p>
            <h3 className="text-xl font-semibold">Accountability and training</h3>
            <p className="text-slate-200/90">
              Assign a privacy lead or DPO-equivalent, even before you are designated a Significant Data Fiduciary.
              Train teams on incident reporting, acceptable use, and children’s data. Leadership visibility reduces the
              likelihood of shortcuts that create Board scrutiny.
            </p>
          </div>
        </div>

        <h2 className="text-2xl font-semibold">Responding if a breach occurs</h2>
        <p className="text-slate-200/90">
          If you experience a breach, act quickly: contain the incident, preserve evidence, and assess impact. Coordinate
          with legal counsel on notification obligations to the Board and affected data principals. Provide clear facts,
          remediation steps, and timelines. Avoid delaying notifications while you wait for full forensics; iterative
          updates are preferable to silence and demonstrate accountability.
        </p>

        <h2 className="text-2xl font-semibold">Budgeting for compliance</h2>
        <p className="text-slate-200/90">
          Preventive work is far cheaper than penalties or recovery. Budget for baseline security controls, consent and
          rights workflows, and vendor assessments. Tools like Transversal lower the operational lift by providing
          templates, automation, and evidence packs. Review <Link href="/pricing" className="text-teal-300 underline-offset-4 hover:underline">pricing</Link> to choose a plan that matches your stage, and use the
          <Link href="/checklist" className="text-teal-300 underline-offset-4 hover:underline">DPDPA checklist</Link> to ensure coverage.
        </p>

        <div className="mt-6 rounded-2xl border border-white/10 bg-gradient-to-r from-teal-500/15 to-emerald-500/10 p-6">
          <h3 className="text-xl font-semibold text-white">Lower your penalty exposure</h3>
          <p className="mt-2 text-slate-200/90">
            We operationalize consent, rights, breach drills, and vendor governance in one workflow so you can show the
            Board that safeguards are in place. See how evidence is auto-collected for audits.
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
