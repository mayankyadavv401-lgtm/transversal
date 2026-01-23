"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ChevronRight,
  Cpu,
  ScrollText,
  FileCheck2,
  AlarmClockCheck,
  SearchCheck,
  ShieldCheck,
  CheckCircle2,
  Landmark,
  Rocket,
  MessageSquare,
  Mail,
  TrendingUp,
  Shield,
  Eye as EyeIcon,
  FileText,
  Info,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { LiquidHoverButton } from "@/components/site/LiquidHoverButton";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Section } from "@/components/site/Section";
import { Feature as FeatureTile } from "@/components/site/Feature";
import { HeroDataBackground } from "@/components/site/HeroDataBackground";
import Link from "next/link";

// --- Visual helpers ---
const Pill: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span className="inline-flex items-center gap-2 rounded-full px-4 py-1 text-sm glass border-white/10">
    <Rocket className="w-4 h-4" /> {children}
  </span>
);

const Parallax: React.FC = () => {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -120]);

  return (
    <div ref={ref} className="absolute inset-0 pointer-events-none overflow-hidden">
    </div>
  );
};

// --- Sections ---
const Hero = () => {
  const router = useRouter();

  return (
    <Section id="home" className="relative pt-28 pb-24">
      <Parallax />
      <HeroDataBackground />
      <div className="relative z-10 grid lg:grid-cols-2 gap-10 items-center">
        <div>

          <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight tracking-tight">
            Get Your Company DPDPA compliant and save <span className="bg-clip-text text-transparent bg-gradient-to-r from-teal-400 to-emerald-400">250 crores</span> of <span className="text-[#FFE580] group relative cursor-help inline-flex items-center gap-1">
              penalty
              <Info className="w-4 h-4 sm:w-5 sm:h-5 text-[#FFE580] opacity-80" />
              <span className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-[240px] sm:w-[280px] p-4 bg-slate-900/90 backdrop-blur-xl border border-white/10 rounded-xl text-sm text-left shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 pointer-events-none z-50">
                <span className="block text-slate-100 font-semibold mb-2">What does ₹250 Crore mean?</span>
                <span className="block text-slate-300 leading-relaxed">
                  Under India's Digital Personal Data Protection (DPDP) Act, organizations may face penalties of up to <strong className="text-white">₹250 crore per violation</strong> for serious non-compliance—such as data breaches, unlawful processing, or failure to implement required safeguards.
                  <br /><br />
                  Our platform helps you reduce compliance risk through structured controls, documentation, and audit readiness.
                </span>
                {/* Arrow */}
                <span className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-slate-900/90 border-l border-t border-white/10 rotate-45 transform" />
              </span>
            </span>
          </h1>
          <p className="mt-4 text-slate-300/90 max-w-xl">Protect your business from risk. We turn India’s complex compliance stack into a guided, automated workflow—purpose-built to keep you audit-ready.</p>
          <div className="mt-8 flex gap-3 items-center">
            <LiquidHoverButton href="/book-demo" className="shadow-lg shadow-indigo-500/25 hover:shadow-2xl hover:shadow-blue-500/20">
              Book a Demo
            </LiquidHoverButton>

          </div>

        </div>
        <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
          <div className="absolute -inset-6 blur-2xl rounded-3xl" style={{ background: "conic-gradient(from 120deg, rgba(47,230,200,.25), rgba(99,102,241,.25), rgba(255,200,97,.25))" }} />
          <Card className="relative glass">
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Cpu className="w-5 h-5 text-teal-300" /> DPDPA compliance processes</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-slate-200/90">
              <div className="grid sm:grid-cols-2 gap-4">
                <FeatureTile icon={<ScrollText className="w-4 h-4" />} title="Data flow mapping" text="We map data flows to your business model and generate tailored controls." />
                <FeatureTile icon={<FileCheck2 className="w-4 h-4" />} title="Consent manager" text="Granular tracking, preference centers, and audit-ready logs." />
                <FeatureTile icon={<ShieldCheck className="w-4 h-4" />} title="Data Assessment (DPIA)" text="Identify high-risk processing and automate impact assessments." />
                <FeatureTile icon={<SearchCheck className="w-4 h-4" />} title="Evidence capture" text="Attach proofs, run checks, and export audit‑ready trails." />
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </Section>
  );
};

const Trust = () => (
  <Section id="trust" className="pt-0">
    <div className="grid sm:grid-cols-3 gap-4">
      {[{ icon: <Rocket className="w-4 h-4" />, label: "5x Faster" }, { icon: <ShieldCheck className="w-4 h-4" />, label: "Audit‑ready" }, { icon: <CheckCircle2 className="w-4 h-4" />, label: "Human‑in‑loop" }].map(({ icon, label }) => (
        <div key={label} className="glass rounded-xl p-4 text-center text-sm flex items-center justify-center gap-2">
          {icon} <span>{label}</span>
        </div>
      ))}
    </div>
  </Section>
);

const Overview = () => {
  const text = "DPDPA Compliance in days with lesser than manual compliance services";
  const words = text.split(" ");

  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.04 * i },
    }),
  };

  const child = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        damping: 12,
        stiffness: 100,
      },
    },
    hidden: {
      opacity: 0,
      y: 20,
      transition: {
        type: "spring" as const,
        damping: 12,
        stiffness: 100,
      },
    },
  };

  return (
    <Section id="trust-proof" className="py-24 relative overflow-hidden">
      {/* Ambient glow, cooler and more subtle */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-sky-500/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="relative z-10 text-center max-w-5xl mx-auto px-4">
        <motion.h2
          className="text-4xl md:text-5xl lg:text-7xl font-bold leading-tight tracking-tight drop-shadow-2xl overflow-hidden flex flex-wrap justify-center gap-x-4 gap-y-2"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {words.map((word, index) => (
            <motion.span variants={child} key={index} className="relative inline-block">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#E0AA3E] via-[#F4C430] to-[#E0AA3E]">
                {word}
              </span>
            </motion.span>
          ))}
        </motion.h2>

        {/* Decorative underlines for "lesser than manual" emphasis if desired, or keep clean */}
      </div>
    </Section>
  );
};

const ComplianceImportance = () => (
  <Section id="compliance-importance">
    <div className="max-w-6xl mx-auto">
      <div className="relative group">
        <div className="absolute -inset-4 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 rounded-2xl blur-xl opacity-75 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
          <img
            src="/pm-tweet.jpg"
            alt="Prime Minister on Digital Personal Data Protection Rules"
            className="w-full h-auto transform group-hover:scale-105 transition-transform duration-700"
          />
        </div>
      </div>
    </div>
  </Section>
);

const DPDPHighlight = () => (
  <Section id="dpdp-highlight" className="pt-0">
    <div className="glass rounded-2xl p-6">
      <div className="flex items-start gap-3">
        <Landmark className="w-5 h-5 text-amber-300 mt-1" />
        <div>
          <h3 className="text-xl font-semibold mb-1">Digital Personal Data Protection Act, 2023</h3>
          <p className="text-slate-300/90">Understand roles, rights, lawful bases, and safeguards under DPDP. We operationalize the essentials with templates, workflows, and alerts.</p>
          <div className="mt-4">
            <Button asChild variant="outline" className="border-white/20 text-white hover:bg-white/10">
              <Link href="/dpdp">Learn about DPDP</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  </Section>
);

const HowItWorks = () => (
  <Section id="how-it-works" className="py-24">
    <div className="text-center max-w-5xl mx-auto">
      <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight">
        <span className="bg-clip-text text-transparent bg-gradient-to-br from-red-400 via-red-500 to-orange-600">Breach</span>
        <span className="text-white"> = </span>
        <span className="bg-clip-text text-transparent bg-gradient-to-br from-red-400 via-red-500 to-orange-600">Upto 250 crores of Fines</span>
        <span className="text-white"> + </span>
        <span className="bg-clip-text text-transparent bg-gradient-to-br from-red-400 via-red-500 to-orange-600">Reputational Damage</span>
      </h2>
    </div>
  </Section>
);


const WhoItsFor = () => {
  const personas = [
    {
      icon: TrendingUp,
      title: "Startups & Scaleups",
      description: "Stay compliant without slowing down growth or building large compliance teams."
    },
    {
      icon: Shield,
      title: "Compliance Teams",
      description: "Manage controls, evidence, and audits from one centralized workspace."
    },
    {
      icon: EyeIcon,
      title: "Founders & CXOs",
      description: "Get real-time visibility into compliance health and business risk."
    },
    {
      icon: FileText,
      title: "Security & Legal Teams",
      description: "Maintain structured documentation and stay audit-ready at all times."
    }
  ];

  return (
    <Section id="who-its-for">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-semibold mb-3">Who Transversal Is Built For</h2>
        <p className="text-slate-400 text-sm">Designed for teams that take compliance seriously.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
        {personas.map(({ icon: Icon, title, description }) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="group relative bg-slate-900/40 backdrop-blur-sm border border-white/5 rounded-2xl p-8 hover:border-indigo-500/30 hover:shadow-lg hover:shadow-indigo-500/10 hover:-translate-y-1 transition-all duration-300"
          >
            {/* Subtle glow effect on hover */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-indigo-500/0 to-blue-500/0 group-hover:from-indigo-500/5 group-hover:to-blue-500/5 transition-all duration-300" />

            <div className="relative">
              {/* Icon */}
              <div className="w-12 h-12 mb-5 flex items-center justify-center rounded-lg bg-white/5 border border-white/10 group-hover:border-indigo-500/30 transition-colors">
                <Icon className="w-6 h-6 text-slate-300 group-hover:text-indigo-400 transition-colors" strokeWidth={1.5} />
              </div>

              {/* Title */}
              <h3 className="text-xl font-semibold text-white mb-3">{title}</h3>

              {/* Description */}
              <p className="text-slate-400 leading-relaxed">{description}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Optional CTA */}
      <div className="text-center mt-10">
        <Link
          href="/book-demo"
          className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors group"
        >
          Not sure where you fit? Book a quick demo
          <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </Section>
  );
};

const FinalCTA = () => {
  const router = useRouter();

  return (
    <Section id="get-started">
      <div className="text-center">
        <h2 className="text-3xl font-semibold">Ready to get compliant?</h2>
        <p className="text-slate-300/90 mt-2">Start free, explore the platform, or talk to us about high‑risk workflows.</p>
        <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center items-center">
          <LiquidHoverButton href="/book-demo" className="shadow-lg shadow-indigo-500/25 hover:shadow-2xl hover:shadow-blue-500/20 w-full sm:w-auto min-w-[160px]">
            Book a Demo
          </LiquidHoverButton>

          <Button asChild variant="outline" className="border-white/20 text-white hover:bg-white/10"><Link href="/expert">Talk to Expert</Link></Button>
        </div>
        <div className="mt-3">
          <Link href="/contact" className="text-sm text-slate-300/80 hover:text-white inline-flex items-center gap-2"><Mail className="w-4 h-4" /> Contact</Link>
        </div>
      </div>
    </Section>
  );
};

export default function ComplianceSite() {
  return (
    <div className="relative min-h-screen">
      <Hero />
      <Trust />
      <Overview />
      <ComplianceImportance />
      <DPDPHighlight />
      <HowItWorks />
      <WhoItsFor />
      <FinalCTA />
    </div>
  );
}
