export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  keywords: string[];
  published: string;
  readingTime: string;
};

export const blogPosts: BlogPost[] = [
  {
    slug: "what-is-dpdpa-2023",
    title: "What is DPDPA 2023? Complete Guide for Indian Businesses",
    description:
      "Understand the Digital Personal Data Protection Act 2023 in India — scope, applicability, obligations, timelines, and what teams should do first.",
    keywords: ["DPDPA 2023 India", "Digital Personal Data Protection Act", "India data protection law", "DPDPA compliance guide"],
    published: "2024-12-10",
    readingTime: "9 min",
  },
  {
    slug: "dpdpa-compliance-checklist-startups",
    title: "DPDPA Compliance Checklist for Startups in India",
    description:
      "A 10-step DPDPA compliance checklist covering consent, data inventories, vendor reviews, and DPO/DPO-like ownership for fast-moving startups.",
    keywords: ["DPDPA compliance checklist", "startup data privacy India", "DPDPA steps", "consent and data mapping"],
    published: "2024-12-12",
    readingTime: "9 min",
  },
  {
    slug: "dpdpa-vs-gdpr",
    title: "DPDPA vs GDPR: Key Differences Every Indian Business Must Know",
    description:
      "Compare DPDPA and GDPR on scope, lawful grounds, rights, penalties, and operational expectations for teams serving India and the EU.",
    keywords: ["DPDPA vs GDPR", "Indian privacy law comparison", "GDPR differences", "data protection India vs EU"],
    published: "2024-12-14",
    readingTime: "10 min",
  },
  {
    slug: "dpdpa-penalty-250-crore",
    title: "DPDPA Penalties Explained: How to Avoid the ₹250 Crore Fine",
    description:
      "Breakdown of DPDPA penalty tiers, violation types, and controls to avoid fines up to ₹250 crore per violation.",
    keywords: ["DPDPA penalty 250 crore", "DPDPA fines", "data breach penalty India", "DPDPA enforcement"],
    published: "2024-12-16",
    readingTime: "9 min",
  },
  {
    slug: "what-is-data-fiduciary-dpdpa",
    title: "What is a Data Fiduciary Under DPDPA? Roles and Responsibilities",
    description:
      "Learn how the DPDPA defines data fiduciaries, who may become Significant Data Fiduciaries, and what obligations follow.",
    keywords: ["data fiduciary DPDPA", "significant data fiduciary", "DPDPA obligations", "data principal rights"],
    published: "2024-12-18",
    readingTime: "9 min",
  },
  {
    slug: "consent-management-dpdpa",
    title: "Consent Management Under DPDPA: What You Need to Know",
    description:
      "Practical guide to collecting, managing, and honoring consent under DPDPA, including consent managers and audit logs.",
    keywords: ["consent management DPDPA", "DPDPA consent", "consent manager India", "DPDPA withdrawal"],
    published: "2024-12-20",
    readingTime: "9 min",
  },
  {
    slug: "dpdp-rules-2025",
    title: "DPDP Rules 2025: What Changed and What It Means for Your Business",
    description:
      "Highlights from the 2025 DPDP Rules and how they operationalize the Act — enforcement timelines, notices, breach reporting, and action items.",
    keywords: ["DPDP Rules 2025", "DPDPA rules", "India privacy compliance", "data protection board guidance"],
    published: "2025-01-05",
    readingTime: "9 min",
  },
];

export const getBlogPost = (slug: string): BlogPost | undefined =>
  blogPosts.find((post) => post.slug === slug);
