"use client";
import React, { useState } from "react";
import {
  Landmark, BookOpen, Scale, AlertOctagon, Fingerprint,
  Users2, Globe2, CheckCircle2, ChevronRight, ChevronDown,
  Download, ExternalLink, Gavel,
  ArrowRight, Calendar, UserCheck, FileSignature
} from "lucide-react";
import Link from "next/link";

// Simple utility to join class names
function cn(...classes: (string | undefined | null | false)[]) {
  return classes.filter(Boolean).join(" ");
} // Assuming utils exists, or I will use utility classes directly if not found. 
// I will assume standard tailwind classes are sufficient and avoid imports I'm unsure of.

// Reusable Bento Card
const BentoCard = ({ title, children, icon: Icon, className, accent = "indigo" }: any) => (
  <div className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900/50 backdrop-blur-sm hover:border-white/20 transition-all duration-300 ${className}`}>
    <div className={`absolute top-0 right-0 p-4 opacity-20 group-hover:opacity-40 transition-opacity text-${accent}-500`}>
      <Icon className="w-24 h-24 -mr-8 -mt-8 rotate-12" />
    </div>
    <div className="p-6 relative z-10 flex flex-col h-full">
      <div className={`w-10 h-10 rounded-lg flex items-center justify-center bg-${accent}-500/10 mb-4 group-hover:scale-110 transition-transform`}>
        <Icon className={`w-5 h-5 text-${accent}-400`} />
      </div>
      <h3 className="text-lg font-semibold text-slate-100 mb-2">{title}</h3>
      <div className="text-slate-400 text-sm leading-relaxed flex-1">
        {children}
      </div>
    </div>
  </div>
);

// Tab Button
const TabButton = ({ active, onClick, children }: any) => (
  <button
    onClick={onClick}
    className={`px-6 py-3 rounded-full text-sm font-medium transition-all ${active
      ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/25"
      : "bg-slate-800/50 text-slate-400 hover:bg-slate-800 hover:text-slate-200"
      }`}
  >
    {children}
  </button>
);

export default function DPDPPage() {
  const [activeTab, setActiveTab] = useState<"fiduciary" | "principal">("fiduciary");

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 font-sans selection:bg-indigo-500/30">

      {/* 1. Hero Section */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        {/* DPDP Specific: Legal/Gold/Amber Theme */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Subtle Grid Texture for "Structured" feel */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#f59e0b0a_1px,transparent_1px),linear-gradient(to_bottom,#f59e0b0a_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

          {/* Amber "Authority" Glows */}
          <div className="absolute top-0 right-0 w-[800px] h-[600px] bg-amber-600/10 rounded-full blur-[120px]" />
          <div className="absolute top-20 left-20 w-72 h-72 bg-teal-600/10 rounded-full blur-[80px]" />
        </div>

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-950/30 border border-amber-500/30 text-amber-200 text-sm font-bold mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
            </span>
            Official Gazette Notification • 18 Months Deadline
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-white to-teal-200">
              Ensure Your DPDPA Compliance
            </span>
          </h1>

          <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            The Digital Personal Data Protection Act transforms how India handles data.
            Simplify compliance, avoid penalties, and build trust with your users.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://egazette.gov.in/WriteReadData/2023/247847.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 hover:border-slate-600 transition-all flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              <span>Download Official Act</span>
            </a>

          </div>
        </div>
      </section>

      {/* 2. The Act at a Glance (Bento Grid) */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-12 text-center">DPDPA at a Glance</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[minmax(180px,auto)]">
            {/* Penalties - Large Card */}
            <BentoCard
              title="Massive Penalties"
              icon={Gavel}
              accent="amber"
              className="md:col-span-2 md:row-span-1"
            >
              <div className="flex flex-col sm:flex-row gap-6 mt-4">
                <div>
                  <div className="text-3xl font-bold text-amber-400 mb-1">₹250 Cr</div>
                  <div className="text-xs text-slate-500 uppercase tracking-wider">Max Penalty</div>
                  <p className="mt-2 text-slate-300">For failure to take reasonable security safeguards to prevent personal data breach.</p>
                </div>

              </div>
            </BentoCard>

            {/* Applicability */}
            <BentoCard title="Applicability" icon={Globe2} accent="sky">
              <ul className="space-y-2 mt-2">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-sky-400 mt-0.5 shrink-0" />
                  <span>Digital personal data collected online.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-sky-400 mt-0.5 shrink-0" />
                  <span>Offline data that is digitized later.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-sky-400 mt-0.5 shrink-0" />
                  <span>Processing within India OR offering goods/services to India.</span>
                </li>
              </ul>
            </BentoCard>

            {/* Rights */}
            <BentoCard title="Individual Rights" icon={Fingerprint} accent="teal">
              Data Principals are empowered with rights to access, correct, erase, and redress grievances regarding their personal data.
            </BentoCard>

            {/* Consent Manager */}
            <BentoCard title="Consent Managers" icon={FileSignature} accent="indigo">
              A new category of Data Fiduciaries that will enable users to manage, review, and withdraw consent through a unified platform.
            </BentoCard>

            {/* Cross Border */}
            <BentoCard title="Cross-Border Transfer" icon={Plane} accent="purple">
              <div className="flex items-center gap-3 mt-2">
                <div className="px-3 py-1 rounded bg-green-500/20 text-green-400 text-xs border border-green-500/30">Blacklist Approach</div>
                <p className="text-xs text-slate-400">Allowed by default unless restricted by Govt.</p>
              </div>
            </BentoCard>
          </div>
        </div>
      </section>

      {/* 3. Deep Dive (Tabs) */}
      <section className="py-20 px-6 bg-slate-900/30 border-y border-white/5">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-white mb-4">Roles & Responsibilities</h2>
            <div className="flex justify-center gap-2">
              <TabButton active={activeTab === "fiduciary"} onClick={() => setActiveTab("fiduciary")}>
                Data Fiduciary (Business)
              </TabButton>
              <TabButton active={activeTab === "principal"} onClick={() => setActiveTab("principal")}>
                Data Principal (User)
              </TabButton>
            </div>
          </div>

          <div className="grid gap-6">
            {activeTab === "fiduciary" ? (
              <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="p-6 rounded-xl bg-slate-800/50 border border-white/5 flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-indigo-500/20 flex items-center justify-center shrink-0">
                    <Landmark className="w-5 h-5 text-indigo-400" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold text-lg">Security Safeguards</h4>
                    <p className="text-slate-400 mt-1">Implement technical and organizational measures to prevent data breaches.</p>
                  </div>
                </div>
                <div className="p-6 rounded-xl bg-slate-800/50 border border-white/5 flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-indigo-500/20 flex items-center justify-center shrink-0">
                    <AlertOctagon className="w-5 h-5 text-indigo-400" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold text-lg">Breach Notification</h4>
                    <p className="text-slate-400 mt-1">Notify the Board and affected users of any personal data breach irrespective of size.</p>
                  </div>
                </div>
                <div className="p-6 rounded-xl bg-slate-800/50 border border-white/5 flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-indigo-500/20 flex items-center justify-center shrink-0">
                    <FileSignature className="w-5 h-5 text-indigo-400" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold text-lg">Notice & Consent</h4>
                    <p className="text-slate-400 mt-1">Provide clear notice and obtain verifiable consent before processing data.</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="p-6 rounded-xl bg-slate-800/50 border border-white/5 flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-teal-500/20 flex items-center justify-center shrink-0">
                    <BookOpen className="w-5 h-5 text-teal-400" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold text-lg">Right to Information</h4>
                    <p className="text-slate-400 mt-1">Ask for a summary of personal data processed and identities of other Data Fiduciaries.</p>
                  </div>
                </div>
                <div className="p-6 rounded-xl bg-slate-800/50 border border-white/5 flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-teal-500/20 flex items-center justify-center shrink-0">
                    <UserCheck className="w-5 h-5 text-teal-400" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold text-lg">Right to Correction & Erasure</h4>
                    <p className="text-slate-400 mt-1">Request correction of inaccurate data or deletion of data no longer necessary.</p>
                  </div>
                </div>
                <div className="p-6 rounded-xl bg-slate-800/50 border border-white/5 flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-teal-500/20 flex items-center justify-center shrink-0">
                    <Scale className="w-5 h-5 text-teal-400" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold text-lg">Grievance Redressal</h4>
                    <p className="text-slate-400 mt-1">Right to readily available grievance redressal mechanisms.</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 4. Timeline */}
      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-12 text-center">Implementation Roadmap</h2>
          <div className="relative border-l border-slate-800 ml-4 space-y-12">

            <div className="relative pl-8">
              <div className="absolute -left-1.5 top-1.5 w-3 h-3 rounded-full bg-slate-600 border border-slate-900" />
              <div className="text-sm text-slate-500 mb-1">Nov 2022</div>
              <h3 className="text-lg font-semibold text-slate-300">Draft Bill Released</h3>
              <p className="text-slate-400 mt-2">Ministry of Electronics and IT releases draft for public consultation.</p>
            </div>

            <div className="relative pl-8">
              <div className="absolute -left-1.5 top-1.5 w-3 h-3 rounded-full bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.5)]" />
              <div className="text-sm text-indigo-400 font-medium mb-1">Aug 11, 2023</div>
              <h3 className="text-lg font-bold text-white">Act Gazetted</h3>
              <p className="text-slate-300 mt-2">President grants assent, officially becoming the Digital Personal Data Protection Act, 2023.</p>
            </div>

            <div className="relative pl-8">
              <div className="absolute -left-1.5 top-1.5 w-3 h-3 rounded-full bg-emerald-500 border border-slate-900 box-content shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
              <div className="text-sm text-emerald-400 font-medium mb-1">13 Nov 2025</div>
              <h3 className="text-lg font-bold text-emerald-300">Rules Released by Gov with Deadline of 18 months</h3>

            </div>

          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-indigo-600/10"></div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-4xl font-bold text-white mb-6">Start Your Compliance Journey</h2>
          <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
            Don't wait for the fines. Assess your organization's readiness today with our automated compliance tools.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/book-demo"
              className="px-8 py-4 rounded-lg bg-white text-indigo-900 font-bold hover:bg-slate-100 transition-colors shadow-xl"
            >
              Book a Demo
            </Link>
            <Link
              href="/contact"
              className="px-8 py-4 rounded-lg bg-transparent border border-white/20 text-white hover:bg-white/10 transition-colors"
            >
              Talk to an Expert
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}

// Icon for plane (not imported in top list so defined here or just add to import)
// Wait, I missed importing Plane. I'll add GlobeLock instead for valid icon in the BentoCard above.
import { GlobeLock as Plane } from "lucide-react"; // Alias for simplicity in code above