"use client";
import React from "react";
import { Mail, Phone, Building2, ExternalLink } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function ContactPage() {
    return (
        <div className="min-h-screen bg-[#020617] text-slate-200 font-sans selection:bg-indigo-500/30 pt-24 pb-20">

            {/* Background Decor */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-96 bg-indigo-900/20 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute top-20 right-1/4 w-64 h-64 bg-sky-900/30 rounded-full blur-[100px] pointer-events-none mix-blend-screen" />
            <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,#10b98105_0px,#10b98105_1px,transparent_1px,transparent_10px)] [mask-image:linear-gradient(to_bottom,black,transparent)] pointer-events-none" />

            <div className="relative z-10 max-w-4xl mx-auto px-6">

                {/* Header */}
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
                        Get in Touch
                    </h1>
                    <p className="text-xl text-slate-400 max-w-2xl mx-auto">
                        Ready to streamline your compliance? Our team is here to help you get started with the Enterprise Suite.
                    </p>
                </div>

                {/* Contact Cards */}
                <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">

                    {/* Email Card */}
                    <div className="relative group rounded-2xl border border-indigo-500/20 bg-slate-900/50 backdrop-blur-sm p-8 hover:border-indigo-500/40 transition-colors">
                        <div className="h-12 w-12 rounded-lg bg-indigo-500/10 flex items-center justify-center mb-6 text-indigo-400 group-hover:text-indigo-300 group-hover:bg-indigo-500/20 transition-colors">
                            <Mail className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-semibold text-white mb-2">Email Us</h3>
                        <p className="text-slate-400 mb-6">For sales inquiries and enterprise support.</p>
                        <a href="mailto:support@transversal.in" className="text-lg font-medium text-white hover:text-indigo-400 transition-colors">
                            support@transversal.in
                        </a>
                    </div>

                    {/* Phone Card */}
                    <div className="relative group rounded-2xl border border-emerald-500/20 bg-slate-900/50 backdrop-blur-sm p-8 hover:border-emerald-500/40 transition-colors">
                        <div className="h-12 w-12 rounded-lg bg-emerald-500/10 flex items-center justify-center mb-6 text-emerald-400 group-hover:text-emerald-300 group-hover:bg-emerald-500/20 transition-colors">
                            <Phone className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-semibold text-white mb-2">Call Us</h3>
                        <p className="text-slate-400 mb-6">Speak directly with our sales team.</p>
                        <a href="tel:+918761950251" className="text-lg font-medium text-white hover:text-emerald-400 transition-colors">
                            +91 87619 50251
                        </a>
                    </div>

                </div>

                {/* Office Location (Optional, added for visual balance) */}
                <div className="mt-6 max-w-3xl mx-auto">
                    <div className="relative rounded-2xl border border-slate-700/50 bg-slate-900/30 backdrop-blur-sm p-8 flex flex-col md:flex-row items-center gap-6">
                        <div className="h-12 w-12 rounded-lg bg-slate-700/30 flex items-center justify-center shrink-0 text-slate-300">
                            <Building2 className="w-6 h-6" />
                        </div>
                        <div className="text-center md:text-left">
                            <h3 className="text-lg font-semibold text-white">Headquarters</h3>
                            <p className="text-slate-400">Guwahati</p>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}
