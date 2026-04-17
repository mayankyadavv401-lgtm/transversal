import Link from "next/link";
import { getBlogPost } from "../postsData";

const post = getBlogPost("dpdpa-vs-gdpr");

export const metadata = {
  title: post?.title,
  description: post?.description,
  keywords: post?.keywords,
  openGraph: {
    title: post?.title,
    description: post?.description,
    url: "https://transversal.in/blog/dpdpa-vs-gdpr",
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

export default function DPDPAComparisonPage() {
  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-slate-100 space-y-8">
      <article className="space-y-6">
        <p className="text-sm text-slate-400">Updated: {post?.published} • {post?.readingTime} read</p>
        <h1 className="text-4xl sm:text-5xl font-semibold">DPDPA vs GDPR: Key Differences Every Indian Business Must Know</h1>
        <p className="text-lg text-slate-200/90">
          Many Indian companies serve both domestic and EU users, so they must understand where the Digital Personal Data
          Protection Act (DPDPA) aligns with the EU’s General Data Protection Regulation (GDPR) and where it diverges.
          This comparison focuses on practical impacts: scope, lawful bases, rights, penalties, and how to design a
          single program that satisfies both without duplicate effort.
        </p>

        <h2 className="text-2xl font-semibold">Scope and applicability</h2>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4 space-y-3">
          <h3 className="text-xl font-semibold">DPDPA</h3>
          <p className="text-slate-200/90">
            Applies to processing of digital personal data in India and to entities outside India offering goods or
            services to individuals in India. It does not cover non-digital data that has never been digitized. Certain
            state, research, and journalistic contexts can be exempted or granted tailored obligations via notification.
          </p>
          <h3 className="text-xl font-semibold">GDPR</h3>
          <p className="text-slate-200/90">
            Applies to processing of personal data of individuals in the European Economic Area, regardless of the
            processor’s location, when offering goods or services or monitoring behavior. It covers automated and
            structured manual records, with limited exemptions for household activities and law enforcement (under the
            Law Enforcement Directive).
          </p>
        </div>

        <h2 className="text-2xl font-semibold">Lawful bases and consent</h2>
        <p className="text-slate-200/90">
          GDPR provides six lawful bases (consent, contract, legal obligation, vital interests, public task, legitimate
          interests). DPDPA centers consent and “certain legitimate uses” such as voluntary data provided for a specific
          purpose, employment-related processing, or state functions. Both laws require consent to be free, specific, and
          informed; DPDPA additionally requires it to be unbundled and easy to withdraw, including through consent
          managers once they are available. For startups, aligning UX with the stricter standard avoids forks.
        </p>

        <h2 className="text-2xl font-semibold">Data principal / subject rights</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <h3 className="text-xl font-semibold">DPDPA rights</h3>
            <ul className="list-disc list-inside space-y-2 text-slate-200/90">
              <li>Access to processing summary and data shared with processors.</li>
              <li>Correction, completion, and erasure of personal data subject to legal grounds.</li>
              <li>Grievance redressal and the ability to nominate a representative in case of death or incapacity.</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <h3 className="text-xl font-semibold">GDPR rights</h3>
            <ul className="list-disc list-inside space-y-2 text-slate-200/90">
              <li>Access, rectification, erasure, restriction, objection, and data portability.</li>
              <li>Right not to be subject to automated decisions with legal or significant effects.</li>
              <li>Right to complain to a supervisory authority and seek judicial remedies.</li>
            </ul>
          </div>
        </div>
        <p className="text-slate-200/90">
          Building a shared rights desk with identity verification and logged decisions can satisfy both regimes. Use the
          DPDPA-friendly flows as the baseline and extend with GDPR-only elements (portability, automated decision
          safeguards) where applicable. Our <Link href="/checklist" className="text-teal-300 underline-offset-4 hover:underline">DPDPA checklist</Link> and <Link href="/pricing" className="text-teal-300 underline-offset-4 hover:underline">plans</Link> include workflows that map to both.
        </p>

        <h2 className="text-2xl font-semibold">Cross-border transfers</h2>
        <p className="text-slate-200/90">
          GDPR relies on adequacy decisions, Standard Contractual Clauses, and Binding Corporate Rules. DPDPA will allow
          transfers to all countries by default, except those restricted by government notification. Because lists can
          evolve, maintain visibility into where personal data is stored and routed, and ensure contracts let you adjust
          hosting or vendor choices if a restriction is announced.
        </p>

        <h2 className="text-2xl font-semibold">Children’s data</h2>
        <p className="text-slate-200/90">
          DPDPA sets the age of a child at under 18 and requires verifiable parental consent, along with prohibitions on
          tracking or targeting unless the government provides a relaxation for certain services. GDPR sets 16 as the
          default with Member State flexibility down to 13 and focuses on age-appropriate design and profiling limits.
          If you serve minors, design for the stricter DPDPA posture globally to avoid fragmented builds.
        </p>

        <h2 className="text-2xl font-semibold">Penalties and enforcement</h2>
        <p className="text-slate-200/90">
          DPDPA imposes monetary penalties (up to ₹250 crore for certain violations, such as failing to prevent a data
          breach) determined by the Data Protection Board. GDPR sets administrative fines up to €20 million or 4% of
          global annual turnover, whichever is higher, enforced by national supervisory authorities. Both consider the
          nature of the violation, mitigation steps, and cooperation. Maintaining evidence of controls, breach drills,
          and rights handling reduces exposure in both regimes.
        </p>

        <h2 className="text-2xl font-semibold">Designing a unified program</h2>
        <ul className="list-disc list-inside space-y-2 text-slate-200/90">
          <li>Adopt consent and notice patterns that satisfy DPDPA unbundling while capturing GDPR-required details.</li>
          <li>Use a single data map that tags processing purposes, lawful bases, and transfer locations.</li>
          <li>Centralize rights handling with optional add-ons for GDPR portability and automated-decision objections.</li>
          <li>Embed retention and deletion jobs across systems and vendors, with evidence logs for audits.</li>
          <li>Run shared security and breach response exercises; record actions for both Board and EU regulators.</li>
        </ul>
        <p className="text-slate-200/90">
          This approach avoids two separate compliance stacks. Start with the stricter requirement where they diverge and
          document equivalence. If you need help operationalizing the plan, explore the <Link href="/pricing" className="text-teal-300 underline-offset-4 hover:underline">pricing</Link> tiers
          or talk to us about an implementation sprint.
        </p>

        <div className="mt-6 rounded-2xl border border-white/10 bg-gradient-to-r from-teal-500/15 to-emerald-500/10 p-6">
          <h3 className="text-xl font-semibold text-white">Get a dual-compliance walkthrough</h3>
          <p className="mt-2 text-slate-200/90">
            We map each DPDPA control to its nearest GDPR analogue so your teams can build once and satisfy both markets.
            See how consent, rights, and vendor governance roll up into a single dashboard.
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
