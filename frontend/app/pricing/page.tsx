"use client";
import React from "react";
import { Check, Shield, Server, Users, ArrowRight, Building2, Globe } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 font-sans selection:bg-indigo-500/30 pt-24 pb-20">

      {/* Hero Section */}
      <section className="relative px-6 text-center mb-20">
        {/* Pricing Specific: "The Vault" Theme - Emerald/Purple */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-96 bg-emerald-900/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-20 right-1/4 w-64 h-64 bg-purple-900/30 rounded-full blur-[100px] pointer-events-none mix-blend-screen" />

        {/* Money/Value Grid */}
        <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,#10b98105_0px,#10b98105_1px,transparent_1px,transparent_10px)] [mask-image:linear-gradient(to_bottom,black,transparent)] pointer-events-none" />

        <div className="relative z-10 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/50 border border-emerald-500/30 text-emerald-300 text-xs font-medium mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            Enterprise-Grade Compliance
          </div>

          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 tracking-tight">
            Tailored Compliance for <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-white to-purple-300">
              Complex Organizations
            </span>
          </h1>

          <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
            We don't do "one size fits all". Get a bespoke compliance infrastructure designed for your specific regulatory needs, data volume, and security posture.
          </p>
        </div>
      </section>

      {/* Enterprise Card */}
      <section className="px-6 mb-24">
        <div className="max-w-5xl mx-auto">
          <div className="relative group rounded-3xl border border-indigo-500/30 bg-slate-900/50 backdrop-blur-sm overflow-hidden p-8 md:p-12">

            {/* Background Glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 via-transparent to-sky-500/5 pointer-events-none" />

            <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
              <div>
                <div className="w-16 h-16 rounded-2xl bg-indigo-600/20 items-center justify-center flex mb-8 border border-indigo-500/20">
                  <Building2 className="w-8 h-8 text-indigo-400" />
                </div>

                <h2 className="text-3xl font-bold text-white mb-4">Our DPDPA Deliverables</h2>
                <p className="text-slate-400 text-lg mb-8 leading-relaxed">
                  End-to-end DPDP compliance automation with dedicated support, custom integrations, and on-premise deployment options.
                </p>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Link href="/contact" className="inline-flex">
                    <Button className="h-12 px-8 text-base bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/25 w-full sm:w-auto">
                      Contact Sales
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                  </Link>
                  <Link href="/tour" className="inline-flex">
                    <Button variant="outline" className="h-12 px-8 text-base border-slate-700 text-slate-300 hover:text-white hover:bg-white/5 w-full sm:w-auto">
                      View Platform Tour
                    </Button>
                  </Link>
                </div>
              </div>

              {/* Features List */}
              <div className="bg-slate-950/50 rounded-2xl border border-white/5 p-8">
                <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-6">What's Included</h3>
                <ul className="space-y-4">
                  {[
                    "Unlimited Data Sources & Assets",
                    "Dedicated Account Manager",
                    "Custom SLA & Priority Support",
                    "On-Premise / VPC Deployment",
                    "Custom API Integrations",
                    "Audit Log Export & Certification",
                    "Single Sign-On (SSO) Enforcement",
                    "Quarterly Compliance Audits"
                  ].map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="mt-1 w-5 h-5 rounded-full bg-teal-500/20 flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 text-teal-400" />
                      </div>
                      <span className="text-slate-200">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>



    </div>
  );
}
