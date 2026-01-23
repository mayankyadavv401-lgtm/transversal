"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { LiquidHoverButton } from "@/components/site/LiquidHoverButton";
import { Section } from "@/components/site/Section";
import { Eye, Edit3, Trash2, Scale, Users, Download, XCircle } from "lucide-react";
import { Outfit } from "next/font/google";

const outfit = Outfit({ subsets: ["latin"] });

type Step = {
  id: string;
  title: string;
  description: string;
  imageAlt: string;
};

const steps: Step[] = [
  {
    id: "step-1",
    title: "Struggling with Endless Compliance?",
    description:
      "Running a startup is already hard, but compliance adds another mountain of stress. Endless forms, scattered rules, and confusing legal jargon can leave entrepreneurs feeling stuck.",
    imageAlt: "Overwhelmed Entrepreneur (Start)",
  },
  {
    id: "step-2",
    title: "Compliance Feels Like a Burden",
    description:
      "From data protection to employee regulations, the weight of compliance can feel like it’s crushing small businesses. The DPDP Act 2023 has introduced stricter requirements that many startups are not ready for.",
    imageAlt: "Crushed by Compliance (Documents Piling Up)",
  },
  {
    id: "step-3",
    title: "Understanding the DPDP Act 2023",
    description:
      "The Digital Personal Data Protection Act, 2023 is India’s first full-scale data privacy law. It sets clear rules for how startups must collect, store, and process customer data.",
    imageAlt: "The Act Explained (DPDP 2023)",
  },
  {
    id: "step-4",
    title: "AI to the Rescue",
    description:
      "This is where our AI-powered compliance platform steps in. It reads, organizes, and simplifies all legal documents. Instead of wasting weeks decoding regulations, you get clear, step-by-step guidance.",
    imageAlt: "Our AI Appears (Organizing Chaos)",
  },
  {
    id: "step-5",
    title: "Compliance Made Effortless",
    description: "Our tools automatically:",
    imageAlt: "Simplifying Compliance (Dashboards & Automation)",
  },
  {
    id: "step-6",
    title: "Focus on Growth, Not Paperwork",
    description:
      "With compliance handled, startups can finally shift their focus back to what matters: building great products, reaching customers, and scaling their vision. Compliance is no longer a barrier—it’s an enabler.",
    imageAlt: "Startup Success (Freed from Papers)",
  },
  {
    id: "step-7",
    title: "Be Future-Ready with Compliance AI",
    description:
      "The DPDP Act 2023 is only the beginning. Regulations will keep evolving, but with our AI, you’ll always stay one step ahead. 👉 Take a Tour today and see how compliance becomes effortless.",
    imageAlt: "Call to Action (Future-Ready)",
  },
];

const ImageCard: React.FC<{ alt: string; src: string; parallax?: boolean }> = ({ alt, src, parallax = false }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  // Parallax effect: moves slightly opposite to scroll
  const y = useTransform(scrollYProgress, [0, 1], [0, parallax ? -50 : 0]);

  return (
    <motion.div
      ref={ref}
      style={{ y }}
      initial={{ opacity: 0, scale: 0.96 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: false, amount: 0.25 }}
      transition={{ type: "spring", stiffness: 140, damping: 22 }}
      whileHover={{ scale: 1.02 }}
      className="group relative w-full max-w-2xl"
    >
      <div className="rounded-2xl overflow-hidden border border-white/10 bg-white/5">
        <img
          src={src}
          alt={alt}
          className="w-full h-[60vh] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
        />
      </div>
      <div className="pointer-events-none absolute -inset-4 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{
        boxShadow: "0 0 0 1px rgba(255,255,255,.06), 0 20px 50px rgba(0,0,0,.4)",
      }} />
    </motion.div>
  );
};

const TextBlock: React.FC<{ title: string; description: string }> = ({ title, description }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: false, amount: 0.4 }}
    transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
    className="max-w-xl"
  >
    <h2 className="text-3xl font-semibold mb-3">{title}</h2>
    <p className="text-slate-300/90 text-lg">{description}</p>
  </motion.div>
);

// New themed block with different lighting and parallax text
const ThemeShiftBlock: React.FC<{ innerRef?: React.RefObject<HTMLDivElement | null> }> = ({ innerRef }) => {
  const localRef = useRef<HTMLDivElement | null>(null);
  const ref = innerRef ?? localRef;
  const inView = useInView(ref, { amount: 0.5, once: false });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [50, -40]);
  const y2 = useTransform(scrollYProgress, [0, 1], [80, -60]);
  // Fast but smooth shift to darker theme, then stay dark through this block
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.4, 1], [0, 1, 1]);

  return (
    <section ref={ref} id="theme-shift" className="relative min-h-screen flex items-center">
      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <motion.h2 style={{ y: y1 }} className="text-4xl font-semibold mb-4">From Noise to Clarity</motion.h2>
          <motion.p style={{ y: y2 }} className="text-slate-300/90 text-lg">
            After mapping and automation, teams operate with confidence. Obligations, evidence, and reviews live in one place — no spreadsheets, no guesswork. The system adapts as regulations evolve.
          </motion.p>
          <div className="mt-6 flex gap-3">
            <Button asChild className="bg-indigo-500 hover:bg-indigo-400"><Link href="/platform">Try the platform</Link></Button>
            <Button asChild variant="outline" className="border-white/20 text-white hover:bg-white/10"><Link href="/pricing">See pricing</Link></Button>
          </div>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: .96, rotate: -1 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: false, amount: .4 }}
          transition={{ type: "spring", stiffness: 140, damping: 22 }}
          className="glass rounded-3xl p-1 border border-white/10 bg-slate-900/40 backdrop-blur-2xl shadow-2xl relative overflow-hidden"
        >
          {/* New Dashboard Content */}
          <div className="bg-slate-950/80 rounded-[20px] overflow-hidden border border-white/5 relative h-full">
            {/* Header */}
            <div className="h-10 border-b border-white/5 flex items-center px-4 justify-between bg-white/5">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500/20 border border-red-500/50" />
                <div className="w-2.5 h-2.5 rounded-full bg-amber-500/20 border border-amber-500/50" />
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/20 border border-emerald-500/50" />
              </div>
              <div className="text-[10px] font-mono tracking-widest text-slate-500 uppercase">Compliance OS v2.0</div>
            </div>

            {/* Main Body */}
            <div className="p-6 grid gap-6">
              {/* Top Row: Health & Stats */}
              <div className="flex items-center gap-6">
                {/* Radial Health */}
                <div className="relative w-24 h-24 flex items-center justify-center">
                  <svg className="w-full h-full -rotate-90">
                    <circle cx="48" cy="48" r="40" stroke="currentColor" strokeWidth="6" fill="transparent" className="text-slate-800" />
                    <motion.circle
                      cx="48" cy="48" r="40" stroke="currentColor" strokeWidth="6" fill="transparent"
                      className="text-emerald-400"
                      strokeDasharray="251.2"
                      strokeDashoffset="251.2"
                      initial={{ strokeDashoffset: 251.2 }}
                      whileInView={{ strokeDashoffset: 10 }}
                      transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-2xl font-bold text-white">98%</span>
                    <span className="text-[10px] text-emerald-400 uppercase tracking-wider">Secure</span>
                  </div>
                </div>
                {/* Stats */}
                <div className="space-y-3 flex-1">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Controls</span>
                    <span className="text-white font-medium">142/145</span>
                  </div>
                  <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                    <motion.div className="h-full bg-indigo-500" initial={{ width: 0 }} whileInView={{ width: "96%" }} transition={{ duration: 1, delay: 0.8 }} />
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Events</span>
                    <span className="text-white font-medium">12k+</span>
                  </div>
                  <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                    <motion.div className="h-full bg-sky-500" initial={{ width: 0 }} whileInView={{ width: "85%" }} transition={{ duration: 1, delay: 1 }} />
                  </div>
                </div>
              </div>

              {/* Bottom Row: Active Monitors */}
              <div className="space-y-2">
                {[
                  { label: "Data Flow Mapping", status: "Complete", color: "text-emerald-400" },
                  { label: "Vendor Risk Assessment", status: "Monitoring", color: "text-amber-400" },
                  { label: "Consent Logs", status: "Active", color: "text-indigo-400" },
                ].map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.2 + (i * 0.1) }}
                    className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/5 text-sm"
                  >
                    <span className="text-slate-300">{item.label}</span>
                    <span className={`text-[10px] uppercase tracking-wider font-semibold ${item.color}`}>{item.status}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Scanning Line Effect */}
            <motion.div
              className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent w-full z-10"
              animate={{ top: ["0%", "100%"] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const HorizontalScrollSection = () => {
  const targetRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  const x = useTransform(scrollYProgress, [0, 1], ["1%", "-75%"]);

  const cards = [
    {
      t: "Access",
      d: "Know what data is processed and request a copy in a reasonable format.",
      details: ["Request data in machine-readable format", "Understand processing purposes", "Get response within 30 days"],
      icon: Eye,
      color: "from-blue-500/20 to-cyan-500/20"
    },
    {
      t: "Correction",
      d: "Correct inaccurate or misleading personal data maintained about you.",
      details: ["Update outdated information", "Fix errors in records", "Ensure data accuracy"],
      icon: Edit3,
      color: "from-indigo-500/20 to-purple-500/20"
    },
    {
      t: "Erasure",
      d: "Request deletion when no longer necessary or when consent is withdrawn.",
      details: ["Right to be forgotten", "Delete unnecessary data", "Remove after purpose fulfilled"],
      icon: Trash2,
      color: "from-red-500/20 to-orange-500/20"
    },
    {
      t: "Grievance",
      d: "Escalate unresolved issues to grievance redressal and, if needed, to the Board.",
      details: ["File complaints", "Escalation mechanism", "Board intervention available"],
      icon: Scale,
      color: "from-amber-500/20 to-yellow-500/20"
    },
    {
      t: "Nomination",
      d: "Nominate individuals to exercise rights in case of death or incapacity.",
      details: ["Designate representatives", "Legacy data management", "Post-mortem data rights"],
      icon: Users,
      color: "from-emerald-500/20 to-teal-500/20"
    },
    {
      t: "Portability",
      d: "Transfer your personal data from one service provider to another seamlessly.",
      details: ["Move data between services", "Structured data format", "No vendor lock-in"],
      icon: Download,
      color: "from-sky-500/20 to-blue-500/20"
    },
    {
      t: "Consent Withdrawal",
      d: "Withdraw consent at any time as easily as it was given, with immediate effect.",
      details: ["Easy opt-out mechanism", "No penalties for withdrawal", "Immediate processing stop"],
      icon: XCircle,
      color: "from-pink-500/20 to-rose-500/20"
    }
  ];

  return (
    <section ref={targetRef} id="rights" className={`relative h-[300vh] ${outfit.className}`}>
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-emerald-500/5 rounded-full blur-[120px] -z-10" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-semibold mb-12">Key rights (at a glance)</h2>
          <motion.div style={{ x }} className="flex gap-8 w-max">
            {cards.map(({ t, d, details, icon: Icon, color }, i) => (
              <div
                key={t}
                className="relative h-[520px] w-[450px] shrink-0 overflow-hidden rounded-3xl border border-white/10 bg-[#0B1221] p-10 group hover:border-white/20 hover:shadow-2xl hover:shadow-indigo-500/20 hover:scale-105 hover:z-10 transition-all duration-300"
              >
                {/* Gradient Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                <div className="relative z-10">
                  {/* Icon */}
                  <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-white/10 transition-all">
                    <Icon className="w-7 h-7 text-white" />
                  </div>

                  {/* Title */}
                  <div className="font-semibold mb-3 text-xl text-white">{t}</div>

                  {/* Description */}
                  <p className="text-slate-400 text-base leading-relaxed mb-4">{d}</p>

                  {/* Details List */}
                  <ul className="space-y-2 text-sm text-slate-500">
                    {details.map((detail, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-blue-400 mt-1">•</span>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Background Icon */}
                <div className="absolute bottom-6 right-6 opacity-5 group-hover:opacity-10 transition-opacity">
                  <Icon className="w-24 h-24 text-white" />
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default function TourPage() {
  const pageRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({ target: pageRef, offset: ["start start", "end end"] });
  const angle = useTransform(scrollYProgress, [0, 1], [120, 360]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0.25, 0.4]);
  const bg = useTransform([angle, opacity], ([a, o]) => `conic-gradient(from ${a}deg, rgba(47,230,200,${o}), rgba(99,102,241,${o}), rgba(255,200,97,${o}))`);

  // Global dark background that crossfades in starting from the theme-shift section and persists
  const themeRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress: themeProgress } = useScroll({ target: themeRef, offset: ["start end", "end start"] });
  const darkOpacity = useTransform(themeProgress, [0, 0.1, 1], [0, 1, 1]);


  // Determine active section for dot navigation
  const [activeIdx, setActiveIdx] = useState(0);
  useEffect(() => {
    const handler = () => {
      const nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-tour-section]"));
      const center = window.innerHeight / 2;
      let best = 0;
      let bestDist = Number.POSITIVE_INFINITY;
      nodes.forEach((el, i) => {
        const rect = el.getBoundingClientRect();
        const mid = rect.top + rect.height / 2;
        const dist = Math.abs(mid - center);
        if (dist < bestDist) {
          bestDist = dist;
          best = i;
        }
      });
      setActiveIdx(best);
    };
    handler();
    window.addEventListener("scroll", handler, { passive: true });
    window.addEventListener("resize", handler);
    return () => {
      window.removeEventListener("scroll", handler);
      window.removeEventListener("resize", handler);
    };
  }, []);

  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const FloatingShapes = () => (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
      <motion.div style={{ y: useTransform(scrollYProgress, [0, 1], [0, -120]) }} className="absolute -top-24 -left-24 w-96 h-96 rounded-full blob" />
      <motion.div style={{ y: useTransform(scrollYProgress, [0, 1], [0, -60]) }} className="absolute -bottom-32 -right-20 w-[34rem] h-[34rem] rounded-full blob" />
      <motion.div style={{ y: useTransform(scrollYProgress, [0, 1], [0, -20]) }} className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[28rem] h-[28rem] rounded-full blob" />
    </div>
  );

  const SectionDots: React.FC = () => (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-30 hidden lg:flex flex-col gap-3">
      {steps.map((s, i) => (
        <button
          key={s.id}
          aria-label={`Go to ${s.title}`}
          onClick={() => scrollToId(s.id)}
          className={`w-3 h-3 rounded-full border border-white/30 transition-colors ${activeIdx === i ? "bg-white/80" : "bg-white/10 hover:bg-white/20"}`}
        />
      ))}
    </div>
  );

  // Enable scroll snapping only on this page
  useEffect(() => {
    document.documentElement.style.scrollSnapType = "y mandatory";
    return () => {
      document.documentElement.style.scrollSnapType = "";
    };
  }, []);

  return (
    <div ref={pageRef} className="relative">
      {/* Animated background using existing theme colors */}
      <motion.div aria-hidden className="fixed inset-0 -z-10" style={{ backgroundImage: bg }} />
      {/* CHECKLIST-STYLE BACKGROUND (Unified for final sections) */}
      <motion.div
        aria-hidden
        className="fixed inset-0 -z-9 pointer-events-none bg-[#0f172a]"
        style={{ opacity: darkOpacity }}
      >
        {/* Orbs */}
        <div className="absolute top-[10%] left-[20%] w-[30vw] h-[30vw] rounded-full bg-[#3b82f6] blur-[120px] opacity-20" />
        <div className="absolute bottom-[10%] right-[10%] w-[40vw] h-[40vw] rounded-full bg-[#14b8a6] blur-[120px] opacity-20" />

        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      </motion.div>
      <FloatingShapes />
      <SectionDots />

      {/* Intro hero */}
      <Section id="tour-hero" className="relative min-h-screen flex items-center pt-24 snap-start">
        <div className="mx-auto text-center max-w-3xl">
          <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1 text-sm bg-white/5 border border-white/10 backdrop-blur-md">Take the tour</div>
          <h1 className="mt-5 text-4xl sm:text-5xl font-semibold tracking-tight">How we solve compliance</h1>
          <p className="mt-4 text-slate-300/90">A quick, immersive walkthrough of mapping, generation, tracking, and audit‑readiness — built for India.</p>
          <div className="mt-8 flex items-center justify-center gap-3">
            <Button asChild className="bg-indigo-500 hover:bg-indigo-400"><Link href="/platform">Explore platform</Link></Button>
            <Button asChild variant="outline" className="border-white/20 text-white hover:bg-white/10"><Link href="/dpdp">What is DPDP?</Link></Button>
          </div>
        </div>
      </Section>

      {/* 7 immersive sections */}
      {steps.map((s, i) => (
        <Section key={s.id} id={s.id} className="min-h-screen flex items-center snap-center" >
          <div data-tour-section className={`w-full ${""}`}>
            <div className={`grid lg:grid-cols-2 gap-10 items-center ${i % 2 === 1 ? "lg:[&>div:first-child]:order-2" : ""}`}>
              <ImageCard alt={s.imageAlt} src={`/${i + 1}.png`} parallax={true} />
              <div className="space-y-4">
                <TextBlock title={s.title} description={s.description} />
                {/* Contextual bullets */}
                {(() => {
                  const bullets =
                    i === 2
                      ? [
                        "Consent-first: Every business must collect user consent before storing personal data.",
                        "User Rights: Customers can request access, correction, or deletion of their data.",
                        "Penalties: Fines can reach up to ₹250 crore for violations.",
                      ]
                      : i === 4
                        ? [
                          "Generate checklists for your business.",
                          "Highlight risks before they become penalties.",
                          "Provide real-time dashboards so you always know where you stand.",
                        ]
                        : null;
                  return bullets ? (
                    <>
                      <ul className="text-slate-300/80 list-disc pl-5 space-y-1">
                        {bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                      {i === 4 && (
                        <p className="text-slate-300/90 mt-2">No more manual tracking. No more fear of missing deadlines.</p>
                      )}
                    </>
                  ) : null;
                })()}
                <div className="flex gap-3">
                  {i === 2 && (
                    <Button asChild variant="outline" className="border-white/20 text-white hover:bg-white/10"><Link href="/dpdp">Learn about DPDP</Link></Button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </Section>
      ))}

      {/* Theme-shift section: different lighting + parallax text */}
      <div className="snap-start">
        <ThemeShiftBlock innerRef={themeRef} />
      </div>

      {/* Horizontal scroller: Key Rights (Pinned) */}
      <div className="snap-start">
        <HorizontalScrollSection />
      </div>

      {/* Final CTA */}
      <Section id="tour-cta" className="min-h-[80vh] flex items-center justify-center relative overflow-hidden snap-center">
        {/* Animated Orbs */}
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#14b8a6]/10 rounded-full blur-[120px] -z-10"
        />
        <motion.div
          animate={{ x: [-20, 20, -20], y: [-20, 20, -20] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/3 w-[500px] h-[500px] bg-emerald-600/10 rounded-full blur-[100px] -z-10"
        />
        <motion.div
          animate={{ x: [20, -20, 20], y: [20, -20, 20] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-teal-500/10 rounded-full blur-[100px] -z-10"
        />

        <div className="text-center max-w-3xl mx-auto px-6 relative z-10">
          <div className="inline-block mb-4 px-3 py-1 rounded-full bg-[#14b8a6]/10 border border-[#14b8a6]/20 text-[#14b8a6] text-xs font-medium tracking-wide">
            GET STARTED TODAY
          </div>
          <h2 className="text-5xl sm:text-6xl font-bold tracking-tight mb-8 bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-white/60 drop-shadow-sm">
            Ready to simplify compliance?
          </h2>
          <p className="text-slate-300 text-lg mb-12 max-w-xl mx-auto leading-relaxed">
            Join hundreds of fast-growing startups that trust us to handle their data protection and compliance needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
            <LiquidHoverButton href="/book-demo" className="shadow-xl shadow-white/5 w-full sm:w-auto px-8 py-4 text-base">
              Book a Demo
            </LiquidHoverButton>
            <Button asChild variant="outline" size="lg" className="border-white/10 bg-white/5 hover:bg-white/10 text-white px-8 h-14 text-base backdrop-blur-sm">
              <Link href="/checklist">Open Checklist</Link>
            </Button>
          </div>
          <div className="mt-12 pt-8 border-t border-white/5">
            <Button asChild variant="ghost" className="text-slate-500 hover:text-white transition-colors">
              <Link href="/">Back to Home</Link>
            </Button>
          </div>
        </div>
      </Section>
    </div>
  );
}
