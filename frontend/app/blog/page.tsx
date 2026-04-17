import Link from "next/link";
import { blogPosts } from "./postsData";

export const metadata = {
  title: "DPDPA Compliance Blog | Transversal",
  description:
    "Expert articles on DPDPA compliance, data protection laws, and privacy regulations for Indian businesses.",
  keywords: [
    "DPDPA compliance",
    "Digital Personal Data Protection Act",
    "Indian privacy law blog",
    "DPDPA resources",
    "data protection India",
  ],
  openGraph: {
    title: "DPDPA Compliance Blog | Transversal",
    description:
      "Expert articles on DPDPA compliance, data protection laws, and privacy regulations for Indian businesses.",
    url: "https://transversal.in/blog",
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

export default function BlogIndexPage() {
  const featured = blogPosts.map((post) => ({
    ...post,
    href: `/blog/${post.slug}`,
  }));

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <header className="mb-10 space-y-4">
        <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Blog</p>
        <h1 className="text-4xl sm:text-5xl font-semibold text-white">DPDPA Compliance Insights</h1>
        <p className="text-slate-200/90 max-w-3xl">
          Deep-dives to help Indian businesses interpret the Digital Personal Data Protection Act (DPDPA),
          implement controls faster, and avoid costly penalties. Explore guides, checklists, comparisons, and
          practical how-tos. Looking for a starter plan? Visit our <Link href="/checklist" className="text-teal-300 underline-offset-4 hover:underline">DPDPA checklist</Link> or compare plans on <Link href="/pricing" className="text-teal-300 underline-offset-4 hover:underline">pricing</Link>.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        {featured.map((post) => (
          <Link
            key={post.slug}
            href={post.href}
            className="group rounded-2xl border border-white/10 bg-slate-900/60 backdrop-blur-sm p-6 transition hover:-translate-y-1 hover:border-teal-400/60 hover:shadow-2xl hover:shadow-teal-500/20"
          >
            <div className="flex items-center justify-between text-sm text-slate-400">
              <span>{post.published}</span>
              <span>{post.readingTime}</span>
            </div>
            <h2 className="mt-3 text-2xl font-semibold text-white group-hover:text-teal-200">{post.title}</h2>
            <p className="mt-3 text-slate-300/90">{post.description}</p>
            <div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-400">
              {post.keywords.slice(0, 3).map((keyword) => (
                <span key={keyword} className="rounded-full bg-white/5 px-3 py-1">
                  {keyword}
                </span>
              ))}
            </div>
            <span className="mt-5 inline-flex items-center gap-2 text-teal-300 font-medium">
              Read article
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
            </span>
          </Link>
        ))}
      </div>

      <div className="mt-12 rounded-2xl border border-white/10 bg-gradient-to-r from-teal-500/15 to-emerald-500/10 p-8">
        <h2 className="text-2xl font-semibold text-white">Need a guided path to compliance?</h2>
        <p className="mt-2 text-slate-200/90">
          Transversal pairs automated workflows with expert support so you can operationalize DPDPA without slowing
          product teams. View the <Link href="/checklist" className="text-teal-200 underline-offset-4 hover:underline">10-step checklist</Link>,
          compare <Link href="/pricing" className="text-teal-200 underline-offset-4 hover:underline">pricing plans</Link>, or book a live walkthrough.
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
    </main>
  );
}
