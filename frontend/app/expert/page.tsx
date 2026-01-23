"use client";

import React from "react";
import { motion } from "framer-motion";
import {
    CheckCircle2,
    ShieldCheck,
    Globe2,
    Users2,
    Building2,
    TrendingUp,
    Award,
    BookOpen,
    ArrowRight,
    User
} from "lucide-react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function ExpertPage() {
    const router = useRouter();

    return (
        <div className="relative min-h-screen bg-white overflow-hidden">

            {/* Grid Background Pattern */}
            <div className="absolute inset-0 pointer-events-none" style={{
                backgroundImage: "linear-gradient(#DBEAFE 1px, transparent 1px), linear-gradient(90deg, #DBEAFE 1px, transparent 1px)",
                backgroundSize: "50px 50px",
            }} />

            {/* Triangular Design Elements on Edges */}
            {/* Top Right Triangle */}
            <div className="absolute top-0 right-0 w-0 h-0 pointer-events-none"
                style={{
                    borderLeft: "450px solid transparent",
                    borderTop: "450px solid rgba(99, 102, 241, 0.8)",
                }} />

            {/* Top Left Triangle */}
            <div className="absolute top-0 left-0 w-0 h-0 pointer-events-none"
                style={{
                    borderRight: "400px solid transparent",
                    borderTop: "400px solid rgba(14, 165, 233, 0.75)",
                }} />

            {/* Bottom Right Triangle */}
            <div className="absolute bottom-0 right-0 w-0 h-0 pointer-events-none"
                style={{
                    borderLeft: "500px solid transparent",
                    borderBottom: "500px solid rgba(59, 130, 246, 0.85)",
                }} />

            {/* Bottom Left Triangle */}
            <div className="absolute bottom-0 left-0 w-0 h-0 pointer-events-none"
                style={{
                    borderRight: "420px solid transparent",
                    borderBottom: "420px solid rgba(6, 182, 212, 0.78)",
                }} />

            {/* Mid Right Triangle */}
            <div className="absolute top-1/3 right-0 w-0 h-0 pointer-events-none"
                style={{
                    borderLeft: "280px solid transparent",
                    borderTop: "200px solid rgba(99, 102, 241, 0.7)",
                }} />

            {/* Mid Left Triangle */}
            <div className="absolute top-2/3 left-0 w-0 h-0 pointer-events-none"
                style={{
                    borderRight: "250px solid transparent",
                    borderBottom: "180px solid rgba(14, 165, 233, 0.72)",
                }} />

            {/* Top Center Small Triangle */}
            <div className="absolute top-0 left-1/3 w-0 h-0 pointer-events-none"
                style={{
                    borderLeft: "150px solid transparent",
                    borderRight: "150px solid transparent",
                    borderTop: "200px solid rgba(6, 182, 212, 0.68)",
                }} />

            {/* Bottom Center Small Triangle */}
            <div className="absolute bottom-0 right-1/4 w-0 h-0 pointer-events-none"
                style={{
                    borderLeft: "180px solid transparent",
                    borderRight: "180px solid transparent",
                    borderBottom: "220px solid rgba(99, 102, 241, 0.74)",
                }} />


            {/* Subtle Blue Accent Shapes */}
            <div className="absolute top-20 right-0 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-40 pointer-events-none" />
            <div className="absolute bottom-20 left-0 w-80 h-80 bg-blue-50 rounded-full blur-3xl opacity-30 pointer-events-none" />


            <div className="relative z-10 pt-12 pb-20 px-4 sm:px-6 max-w-6xl mx-auto">

                {/* 1. Hero Section */}
                <header className="mb-16 text-center">
                    <div className="inline-block bg-blue-100 text-blue-800 px-3 py-1 font-mono text-xs font-bold mb-4 border border-blue-200">
                        COMPLIANCE_ADVISORY // EXPERT_CONSULTATION
                    </div>
                    <h1 className="text-5xl font-bold tracking-tight text-slate-900 mb-4 font-mono uppercase">
                        Talk to a <span className="text-blue-600 bg-blue-50 px-4 border-b-4 border-blue-200 inline-block">Compliance Expert</span>
                    </h1>
                    <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-8">
                        Get expert guidance on data privacy, regulatory compliance, and risk management across global frameworks.
                    </p>
                    <button
                        onClick={() => router.push('/book-demo')}
                        className="group relative bg-blue-600 text-white px-8 py-4 font-bold text-base border-2 border-blue-600 transition-all duration-300 uppercase tracking-wide inline-flex items-center gap-2 overflow-hidden hover:bg-white hover:text-blue-600 hover:border-slate-900 rounded-none"
                    >
                        <span className="relative z-10">Book a Demo</span>
                        <ArrowRight className="w-5 h-5 relative z-10 transition-transform group-hover:translate-x-1" />
                    </button>
                </header>

                {/* 2. Expert Profile Section */}
                <section className="bg-white border-2 border-slate-900 p-8 sm:p-12 shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] mb-12">
                    <div className="max-w-3xl mx-auto text-center">
                        <p className="text-blue-600 font-bold mb-4 text-base font-mono uppercase tracking-wide">DPDPA Specialist</p>
                        <p className="text-slate-700 leading-relaxed mb-8 text-lg">
                            Our compliance expert is a data privacy professional with over 3 years of experience helping organizations design, implement, and scale privacy and compliance programs. They have worked with startups and enterprises across multiple jurisdictions, enabling regulatory readiness while aligning compliance with business growth.
                        </p>

                        {/* Certifications */}
                        <div className="flex flex-col items-center">
                            <div className="text-xs font-bold text-slate-500 font-mono mb-4 uppercase tracking-widest">Certifications</div>
                            <div className="flex flex-wrap gap-3 justify-center">
                                {["CIPP/E", "Certified DPO", "OneTrust FPT", "OneTrust Responsible AI", "Securiti AI Certified", "Australian ICO Certified"].map((cert) => (
                                    <span key={cert} className="px-4 py-2 bg-slate-50 border border-slate-200 text-slate-700 text-xs font-bold flex items-center gap-2 rounded-full shadow-sm hover:border-blue-400 hover:text-blue-600 transition-all">
                                        <Award className="w-4 h-4" /> {cert}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* 3. Core Expertise */}
                <section className="mb-12">
                    <div className="flex items-center gap-3 mb-6 border-b border-slate-100 pb-4">
                        <div className="w-6 h-6 bg-slate-900 text-white flex items-center justify-center font-mono text-xs font-bold">01</div>
                        <h2 className="text-lg font-bold text-slate-900 font-mono uppercase tracking-wide">Core Expertise</h2>
                    </div>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {[
                            "GDPR, DPDPA, PDPL & US Regulations",
                            "Privacy Program Design",
                            "Data Protection Impact Assessments (DPIA)",
                            "Privacy Risk & Gap Assessments",
                            "Vendor & Contract Compliance",
                            "Records of Processing (RoPA)",
                            "Internal Privacy Audits",
                            "Privacy Training & Awareness"
                        ].map((item, i) => (
                            <div key={i} className="bg-white border-2 border-slate-200 p-4 hover:border-blue-600 transition-colors flex items-start gap-3">
                                <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                                <span className="text-slate-900 font-medium text-sm">{item}</span>
                            </div>
                        ))}
                    </div>
                </section>

                {/* 4. Industry Experience */}
                <section className="mb-12">
                    <div className="flex items-center gap-3 mb-6 border-b border-slate-100 pb-4">
                        <div className="w-6 h-6 bg-slate-900 text-white flex items-center justify-center font-mono text-xs font-bold">02</div>
                        <h2 className="text-lg font-bold text-slate-900 font-mono uppercase tracking-wide">Industry Experience</h2>
                    </div>
                    <div className="flex flex-wrap gap-3">
                        {[
                            { name: "Financial Services", icon: <TrendingUp className="w-4 h-4" /> },
                            { name: "Information Technology", icon: <Globe2 className="w-4 h-4" /> },
                            { name: "Social Media Platforms", icon: <Users2 className="w-4 h-4" /> },
                            { name: "Healthcare", icon: <CheckCircle2 className="w-4 h-4" /> },
                            { name: "Media & Entertainment", icon: <Globe2 className="w-4 h-4" /> },
                            { name: "Travel & Hospitality", icon: <Globe2 className="w-4 h-4" /> },
                            { name: "Telecom", icon: <Building2 className="w-4 h-4" /> },
                            { name: "Professional Services", icon: <Users2 className="w-4 h-4" /> },
                        ].map((industry) => (
                            <div key={industry.name} className="flex items-center gap-2 px-4 py-2 border-2 border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-600 hover:bg-blue-50 hover:text-blue-700 transition-all font-medium text-sm">
                                {industry.icon}
                                <span>{industry.name}</span>
                            </div>
                        ))}
                    </div>
                </section>

                {/* 5. Why Work With Transversal */}
                <section className="bg-blue-50 border-2 border-blue-200 p-8 sm:p-12 mb-12">
                    <div className="flex items-center gap-3 mb-8 border-b border-blue-200 pb-4">
                        <div className="w-6 h-6 bg-blue-600 text-white flex items-center justify-center font-mono text-xs font-bold">03</div>
                        <h2 className="text-lg font-bold text-slate-900 font-mono uppercase tracking-wide">Why Work With Transversal?</h2>
                    </div>
                    <div className="grid md:grid-cols-2 gap-6">
                        {[
                            { title: "Business-First Approach", desc: "We align compliance with your growth goals, not just regulatory boxes." },
                            { title: "Global Expertise", desc: "Deep knowledge of DPDPA, GDPR, and emerging global frameworks." },
                            { title: "Audit-Ready", desc: "Documentation and processes designed to pass scrutiny from day one." },
                            { title: "Confidential & Secure", desc: "Your data privacy and security are our top priority throughout the engagement." },
                        ].map((item, i) => (
                            <div key={i} className="flex gap-4 bg-white border-2 border-slate-200 p-5">
                                <div className="w-10 h-10 bg-blue-600 text-white flex items-center justify-center shrink-0 font-bold text-lg">
                                    {i + 1}
                                </div>
                                <div>
                                    <h3 className="font-bold text-slate-900 text-base mb-1">{item.title}</h3>
                                    <p className="text-slate-600 text-sm">{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* 7. Final CTA */}
                <section className="bg-slate-900 border-2 border-slate-900 p-12 text-center shadow-[8px_8px_0px_0px_rgba(59,130,246,1)]">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white font-mono uppercase tracking-tight">Ready to Strengthen Your Compliance?</h2>
                    <p className="text-slate-300 text-lg mb-8 max-w-xl mx-auto">
                        Book a demo with our compliance expert to understand your regulatory readiness and next steps.
                    </p>
                    <button
                        onClick={() => router.push('/book-demo')}
                        className="group relative bg-blue-600 text-white px-10 py-4 font-bold text-base border-2 border-blue-600 transition-all duration-300 uppercase tracking-wide inline-flex items-center gap-2 overflow-hidden hover:bg-white hover:text-blue-600 hover:border-slate-900 rounded-none"
                    >
                        <span className="relative z-10">Book a Demo</span>
                        <ArrowRight className="w-5 h-5 relative z-10 transition-transform group-hover:translate-x-1" />
                    </button>
                    <p className="mt-6 text-sm text-slate-400 font-mono flex items-center justify-center gap-2">
                        <ShieldCheck className="w-4 h-4" /> No commitment required. 100% Confidential.
                    </p>
                </section>

            </div>
        </div>
    );
}
