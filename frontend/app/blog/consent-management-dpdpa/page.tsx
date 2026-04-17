import Link from "next/link";
import { getBlogPost } from "../postsData";

const post = getBlogPost("consent-management-dpdpa");

export const metadata = {
  title: post?.title,
  description: post?.description,
  keywords: post?.keywords,
  openGraph: {
    title: post?.title,
    description: post?.description,
    url: "https://transversal.in/blog/consent-management-dpdpa",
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

export default function ConsentManagementPage() {
  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-slate-100 space-y-8">
      <article className="space-y-6">
        <p className="text-sm text-slate-400">Updated: {post?.published} • {post?.readingTime} read</p>
        <h1 className="text-4xl sm:text-5xl font-semibold">Consent Management Under DPDPA: What You Need to Know</h1>
        <p className="text-lg text-slate-200/90">
          Consent is the backbone of the Digital Personal Data Protection Act (DPDPA). It must be free, specific,
          informed, unambiguous, and unbundled from unrelated services. Effective consent management reduces legal risk
          and keeps users in control. This guide covers valid consent, withdrawal, consent managers, and audit-ready logs
          that still let teams move fast.
        </p>

        <h2 className="text-2xl font-semibold">What counts as valid consent?</h2>
        <p className="text-slate-200/90">
          DPDPA requires clear notices before or at the time of collection, describing purposes, how to withdraw consent,
          and how to exercise rights. Consent must be a clear affirmative action; silence or pre-ticked boxes are not
          enough. Provide notices in English and relevant local languages where appropriate, and keep the text concise
          enough to be understood on mobile screens.
        </p>
        <ul className="list-disc list-inside space-y-2 text-slate-200/90">
          <li>Separate consent for different purposes (e.g., service delivery vs. marketing vs. analytics).</li>
          <li>Offer granular controls and avoid conditioning core services on optional data uses.</li>
          <li>Capture the notice version, timestamp, channel, and purpose for every consent event.</li>
        </ul>

        <h2 className="text-2xl font-semibold">Consent vs. “certain legitimate uses”</h2>
        <p className="text-slate-200/90">
          The Act recognizes certain legitimate uses, such as processing data voluntarily provided for a specific purpose
          (e.g., delivering a service the individual requested), employment-related processing, and state functions.
          Still, consent remains the safest and most predictable basis for most B2C products. When you rely on legitimate
          use, document the rationale and ensure the purpose is obvious at the point of collection.
        </p>

        <h2 className="text-2xl font-semibold">Building withdrawal and preference centers</h2>
        <p className="text-slate-200/90">
          Withdrawal should be as easy as giving consent. A preference center lets users toggle marketing, analytics, and
          optional features without contacting support. Include confirmation of what changes when they withdraw and how it
          affects service delivery. Keep logs of withdrawals, including who initiated them (user, support agent, consent
          manager) and when changes propagated to downstream systems.
        </p>

        <h2 className="text-2xl font-semibold">Consent managers in the DPDPA ecosystem</h2>
        <p className="text-slate-200/90">
          DPDPA envisions consent managers—authorized, interoperable platforms that allow individuals to provide, manage,
          review, and withdraw consent. They must be accessible, transparent, and secure. As these platforms roll out,
          design your systems to accept instructions from a consent manager and reconcile them with your internal logs.
          If a withdrawal arrives via a manager, honor it across all linked purposes without friction.
        </p>

        <h2 className="text-2xl font-semibold">Design patterns for compliant consent</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 space-y-3">
            <h3 className="text-xl font-semibold">Clear, layered notices</h3>
            <p className="text-slate-200/90">
              Use concise headlines with expandable details. Present purposes separately and provide a link to your full
              notice. Tailor copy for mobile and include a visible link to rights and withdrawal options.
            </p>
            <h3 className="text-xl font-semibold">Granular toggles</h3>
            <p className="text-slate-200/90">
              Offer individual toggles for marketing, analytics, personalization, and optional features. Default them off
              unless strictly necessary for the requested service. Record the user’s selections individually.
            </p>
            <h3 className="text-xl font-semibold">Just-in-time prompts</h3>
            <p className="text-slate-200/90">
              Request consent at the moment data is collected or a new purpose is introduced. Avoid blanket prompts that
              bundle multiple purposes together. Reconfirm if you change vendors or start a materially new use.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 space-y-3">
            <h3 className="text-xl font-semibold">Audit-ready logging</h3>
            <p className="text-slate-200/90">
              Store event-level logs with user identifier, purpose, consent text version, timestamp, and channel. Keep a
              mapping between consent records and downstream systems (CRM, analytics, messaging) to prove propagation.
            </p>
            <h3 className="text-xl font-semibold">Children’s data</h3>
            <p className="text-slate-200/90">
              If minors are involved, implement age assurance and verifiable parental consent. Disable tracking or
              targeting of children unless the government issues a relaxation, and log how you verified age.
            </p>
            <h3 className="text-xl font-semibold">Revocation UX</h3>
            <p className="text-slate-200/90">
              Keep withdrawal one click away from the same surfaces where consent was gathered. Provide a receipt of the
              change and indicate how it affects service levels. Avoid dark patterns that delay or discourage the choice.
            </p>
          </div>
        </div>

        <h2 className="text-2xl font-semibold">Integrating consent with downstream systems</h2>
        <p className="text-slate-200/90">
          Consent is only as good as its propagation. Sync preferences to email, analytics, data warehouses, and customer
          success systems, and use automation to apply withdrawals quickly. Reconcile logs across systems to catch drift
          and remediate.
        </p>

        <h2 className="text-2xl font-semibold">Audit evidence and record-keeping</h2>
        <p className="text-slate-200/90">
          The Data Protection Board expects proof, not just promises. Maintain an evidence pack with sample notices,
          screenshots of UX flows, consent and withdrawal logs, and records of how changes propagate to vendors. This
          reduces friction during investigations and enterprise sales.
        </p>

        <h2 className="text-2xl font-semibold">Next steps for your team</h2>
        <ul className="list-disc list-inside space-y-2 text-slate-200/90">
          <li>Audit current consent touchpoints; identify bundled or ambiguous prompts.</li>
          <li>Implement or upgrade a preference center with granular toggles and easy withdrawal.</li>
          <li>Align marketing, product, and engineering on when to seek fresh consent for new purposes.</li>
          <li>Prepare for consent manager integrations with APIs or message buses.</li>
        </ul>
        <p className="text-slate-200/90">
          Pair these steps with the <Link href="/checklist" className="text-teal-300 underline-offset-4 hover:underline">DPDPA checklist</Link> and explore <Link href="/pricing" className="text-teal-300 underline-offset-4 hover:underline">pricing</Link> for automation options that include
          consent logs and audit exports.
        </p>

        <div className="mt-6 rounded-2xl border border-white/10 bg-gradient-to-r from-teal-500/15 to-emerald-500/10 p-6">
          <h3 className="text-xl font-semibold text-white">Make consent effortless and compliant</h3>
          <p className="mt-2 text-slate-200/90">
            Transversal centralizes notices, logs, and preference centers so you can honor DPDPA requirements without
            sacrificing product velocity. Get a demo to see audit-ready consent flows in action.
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
