"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Check, ChevronDown, ChevronLeft, ChevronRight, Clock, Shield, X, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

import { createClient } from "@/lib/supabase/client";

export default function BookDemoPage() {
    const supabase = createClient();
    const [formData, setFormData] = useState({
        companyName: "",
        website: "",
        industry: "",
        companySize: "",
        fullName: "",
        email: "",
        phone: "",
        role: "",
        complianceRequirements: [] as string[],
        customRequirement: "",
        timeline: "",
        usedBefore: "",
        date: "",
        timeSlot: "",
    });

    const [submitted, setSubmitted] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [referenceId, setReferenceId] = useState("");

    // Calendar State
    const [currentDate, setCurrentDate] = useState(new Date());
    const [showFallbackModal, setShowFallbackModal] = useState(false);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleCheckboxChange = (value: string) => {
        setFormData((prev) => {
            const current = prev.complianceRequirements;
            if (current.includes(value)) {
                return { ...prev, complianceRequirements: current.filter((item) => item !== value) };
            } else {
                return { ...prev, complianceRequirements: [...current, value] };
            }
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Generate Reference ID
        const refId = Math.random().toString(36).substr(2, 9).toUpperCase();
        setReferenceId(refId);

        try {
            // Client-side submission to Supabase
            // Note: Ensure your 'demo_requests' table allows INSERT from anon users (with RLS)
            const { error } = await supabase
                .from("demo_requests")
                .insert({
                    company_name: formData.companyName,
                    website: formData.website,
                    industry: formData.industry,
                    company_size: formData.companySize,
                    full_name: formData.fullName,
                    email: formData.email,
                    phone: formData.phone,
                    role: formData.role,
                    compliance_requirements: formData.complianceRequirements,
                    custom_requirement: formData.customRequirement,
                    requested_date: formData.date,
                    time_slot: formData.timeSlot || '09:00', // Default time slot if not selected
                    reference_number: refId,
                    status: "PENDING"
                });

            if (!error) {
                setSubmitted(true);
            } else {
                console.error("Supabase error:", error);
                setShowFallbackModal(true);
            }
        } catch (error) {
            console.error(error);
            setShowFallbackModal(true);
        } finally {
            setIsSubmitting(false);
        }
    };


    /* Calendar Logic */
    const getDaysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
    const getFirstDayOfMonth = (year: number, month: number) => new Date(year, month, 1).getDay();

    const handlePrevMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
    };

    const handleNextMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
    };

    const renderCalendarDays = () => {
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth();
        const daysInMonth = getDaysInMonth(year, month);
        const startDay = getFirstDayOfMonth(year, month);

        const days = [];

        // Empty slots for previous month
        for (let i = 0; i < startDay; i++) {
            days.push(<div key={`empty-${i}`} className="h-10 w-10" />);
        }

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        for (let d = 1; d <= daysInMonth; d++) {
            const dateObj = new Date(year, month, d);
            const dateStr = dateObj.toISOString();
            const isSelected = formData.date.split('T')[0] === dateStr.split('T')[0];
            const isPast = dateObj < today;
            const isToday = dateObj.getTime() === today.getTime();
            const isWeekend = dateObj.getDay() === 0 || dateObj.getDay() === 6;

            days.push(
                <button
                    key={d}
                    type="button"
                    disabled={isPast || isWeekend}
                    onClick={() => setFormData({ ...formData, date: dateStr })}
                    className={`
                    h-10 w-10 flex items-center justify-center text-sm font-medium border transition-all
                    ${isSelected
                            ? "bg-blue-600 text-white border-blue-600 shadow-custom"
                            : isPast || isWeekend
                                ? "bg-slate-50 text-slate-300 border-transparent cursor-not-allowed"
                                : "bg-white text-slate-700 border-slate-200 hover:border-blue-500 hover:text-blue-600"
                        }
                    ${!isSelected && !isPast && !isWeekend && "hover:shadow-sm"}
                `}
                >
                    {d}
                </button>
            );
        }
        return days;
    };

    if (submitted) {
        return (
            <div className="min-h-screen bg-white text-slate-900 font-sans flex items-center justify-center p-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="max-w-md w-full bg-white border-2 border-slate-900 p-8 shadow-[8px_8px_0px_0px_rgba(15,23,42,1)]"
                >
                    <div className="w-16 h-16 bg-blue-100 border-2 border-blue-600 flex items-center justify-center mx-auto mb-6">
                        <Check className="w-8 h-8 text-blue-600" />
                    </div>
                    <h2 className="text-3xl font-bold text-slate-900 mb-4 text-center font-mono uppercase tracking-tight">Booking Confirmed</h2>
                    <div className="text-center font-mono text-sm text-slate-500 mb-8 border-y border-dashed border-slate-300 py-4">
                        <p>NAME: {formData.fullName}</p>
                        <p>REF: {referenceId}</p>
                    </div>
                    <Button asChild className="w-full bg-slate-900 text-white hover:bg-slate-800 rounded-none h-12">
                        <a href="/">RETURN TO BASE</a>
                    </Button>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="relative min-h-screen bg-[#EFF6FF] text-slate-900 font-sans selection:bg-blue-200">
            {/* Technical Grid Background */}
            <div className="absolute inset-0 pointer-events-none" style={{
                backgroundImage: "linear-gradient(#DBEAFE 1px, transparent 1px), linear-gradient(90deg, #DBEAFE 1px, transparent 1px)",
                backgroundSize: "40px 40px",
            }} />

            {/* Top Navigation Strip */}
            <nav className="border-b border-slate-200 bg-white px-6 py-4 fixed top-0 w-full z-50">
                <div className="max-w-6xl mx-auto flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-2 font-bold text-xl tracking-tight text-slate-900">
                        <div className="relative h-8 w-8">
                            <img src="/logo.png" alt="Transversal Logo" className="h-full w-full object-contain" />
                        </div>
                        <span className="text-xl font-bold tracking-tight text-slate-900">
                            Transvers<span className="text-blue-600">al</span>
                        </span>
                    </Link>
                    <Link href="/" className="text-sm font-mono text-slate-500 hover:text-blue-600 hover:underline">
                        EXIT
                    </Link>
                </div>
            </nav>

            <div className="relative z-10 pt-28 pb-20 px-4 sm:px-6 max-w-6xl mx-auto">

                <header className="mb-12">

                    <h1 className="text-5xl font-bold tracking-tight text-slate-900 mb-4 font-mono uppercase">
                        Schedule Your <span className="text-blue-600 bg-blue-50 px-2 lg:px-4 border-b-4 border-blue-200 inline-block">Demo</span>
                    </h1>
                    <p className="text-xl text-slate-600 max-w-2xl">
                        Direct access to our compliance engineers. No fluff, just functionality.
                    </p>
                </header>

                <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

                    {/* LEFT COLUMN - FORM */}
                    <div className="lg:col-span-7 space-y-8">

                        {/* A. Company Information */}
                        <section className="bg-white border-2 border-slate-200 p-6 sm:p-8 hover:border-blue-600 transition-colors group shadow-sm">
                            <div className="flex items-center gap-3 mb-6 border-b border-slate-100 pb-4">
                                <div className="w-6 h-6 bg-slate-900 text-white flex items-center justify-center font-mono text-xs font-bold shadow-sm">01</div>
                                <h2 className="text-lg font-bold text-slate-900 font-mono uppercase tracking-wide">Company Info</h2>
                            </div>

                            <div className="grid sm:grid-cols-2 gap-6">
                                <div className="sm:col-span-2">
                                    <label className="block text-xs font-bold text-slate-500 font-mono mb-2 uppercase">Company Name *</label>
                                    <input
                                        required
                                        name="companyName"
                                        value={formData.companyName}
                                        onChange={handleInputChange}
                                        type="text"
                                        className="w-full bg-slate-50 border-2 border-slate-200 px-4 py-3 text-slate-900 focus:outline-none focus:border-blue-600 focus:bg-white focus:ring-0 transition-all font-medium rounded-none placeholder:text-slate-400"
                                        placeholder="e.g. ACME CORP"
                                    />
                                </div>

                                <div className="sm:col-span-2">
                                    <label className="block text-xs font-bold text-slate-500 font-mono mb-2 uppercase">Website</label>
                                    <input
                                        name="website"
                                        value={formData.website}
                                        onChange={handleInputChange}
                                        type="url"
                                        className="w-full bg-slate-50 border-2 border-slate-200 px-4 py-3 text-slate-900 focus:outline-none focus:border-blue-600 focus:bg-white focus:ring-0 transition-all font-medium rounded-none placeholder:text-slate-400"
                                        placeholder="https://"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-slate-500 font-mono mb-2 uppercase">Industry</label>
                                    <div className="relative">
                                        <select
                                            name="industry"
                                            value={formData.industry}
                                            onChange={handleInputChange}
                                            className="w-full bg-slate-50 border-2 border-slate-200 px-4 py-3 text-slate-900 appearance-none focus:outline-none focus:border-blue-600 focus:bg-white focus:ring-0 transition-all font-medium rounded-none cursor-pointer"
                                        >
                                            <option value="" disabled>SELECT...</option>
                                            <option value="FinTech">FinTech</option>
                                            <option value="HealthTech">HealthTech</option>
                                            <option value="EdTech">EdTech</option>
                                            <option value="SaaS">SaaS</option>
                                            <option value="E-commerce">E-commerce</option>
                                            <option value="Manufacturing">Manufacturing</option>
                                            <option value="Other">Other</option>
                                        </select>
                                        <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-slate-500 font-mono mb-2 uppercase">Size</label>
                                    <div className="relative">
                                        <select
                                            name="companySize"
                                            value={formData.companySize}
                                            onChange={handleInputChange}
                                            className="w-full bg-slate-50 border-2 border-slate-200 px-4 py-3 text-slate-900 appearance-none focus:outline-none focus:border-blue-600 focus:bg-white focus:ring-0 transition-all font-medium rounded-none cursor-pointer"
                                        >
                                            <option value="" disabled>SELECT...</option>
                                            <option value="1-10">1–10</option>
                                            <option value="11-50">11–50</option>
                                            <option value="51-200">51–200</option>
                                            <option value="200+">200+</option>
                                        </select>
                                        <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* B. Contact Person Details */}
                        <section className="bg-white border-2 border-slate-200 p-6 sm:p-8 hover:border-blue-600 transition-colors group shadow-sm">
                            <div className="flex items-center gap-3 mb-6 border-b border-slate-100 pb-4">
                                <div className="w-6 h-6 bg-slate-900 text-white flex items-center justify-center font-mono text-xs font-bold shadow-sm">02</div>
                                <h2 className="text-lg font-bold text-slate-900 font-mono uppercase tracking-wide">Personnel Info</h2>
                            </div>

                            <div className="grid sm:grid-cols-2 gap-6">
                                <div className="sm:col-span-2">
                                    <label className="block text-xs font-bold text-slate-500 font-mono mb-2 uppercase">Full Name *</label>
                                    <input
                                        required
                                        name="fullName"
                                        value={formData.fullName}
                                        onChange={handleInputChange}
                                        type="text"
                                        className="w-full bg-slate-50 border-2 border-slate-200 px-4 py-3 text-slate-900 focus:outline-none focus:border-blue-600 focus:bg-white focus:ring-0 transition-all font-medium rounded-none placeholder:text-slate-400"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-slate-500 font-mono mb-2 uppercase">Work Email *</label>
                                    <input
                                        required
                                        name="email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        type="email"
                                        className="w-full bg-slate-50 border-2 border-slate-200 px-4 py-3 text-slate-900 focus:outline-none focus:border-blue-600 focus:bg-white focus:ring-0 transition-all font-medium rounded-none placeholder:text-slate-400"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-slate-500 font-mono mb-2 uppercase">Phone</label>
                                    <input
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleInputChange}
                                        type="tel"
                                        className="w-full bg-slate-50 border-2 border-slate-200 px-4 py-3 text-slate-900 focus:outline-none focus:border-blue-600 focus:bg-white focus:ring-0 transition-all font-medium rounded-none placeholder:text-slate-400"
                                    />
                                </div>

                                <div className="sm:col-span-2">
                                    <label className="block text-xs font-bold text-slate-500 font-mono mb-2 uppercase">Job Role</label>
                                    <input
                                        name="role"
                                        value={formData.role}
                                        onChange={handleInputChange}
                                        type="text"
                                        className="w-full bg-slate-50 border-2 border-slate-200 px-4 py-3 text-slate-900 focus:outline-none focus:border-blue-600 focus:bg-white focus:ring-0 transition-all font-medium rounded-none placeholder:text-slate-400"
                                    />
                                </div>
                            </div>
                        </section>

                        {/* C. Requirements */}
                        <section className="bg-white border-2 border-slate-200 p-6 sm:p-8 hover:border-blue-600 transition-colors group shadow-sm">
                            <div className="flex items-center gap-3 mb-6 border-b border-slate-100 pb-4">
                                <div className="w-6 h-6 bg-slate-900 text-white flex items-center justify-center font-mono text-xs font-bold shadow-sm">03</div>
                                <h2 className="text-lg font-bold text-slate-900 font-mono uppercase tracking-wide">Required Parameters</h2>
                            </div>

                            <div className="grid sm:grid-cols-2 gap-4 mb-6">
                                {[
                                    "Consent Management",
                                    "Privacy Notices",
                                    "Data Protection",
                                    "Audit & Reporting",
                                    "Risk Management",
                                    "Policy Management",
                                    "Vendor Risk",
                                    "Other"
                                ].map((req) => (
                                    <label key={req} className={`flex items-start gap-3 p-3 border-2 transition-all cursor-pointer ${formData.complianceRequirements.includes(req)
                                        ? "border-blue-600 bg-blue-50/50"
                                        : "border-slate-100 hover:border-blue-300"
                                        }`}>
                                        <div className={`w-5 h-5 border-2 flex items-center justify-center transition-colors flex-shrink-0 mt-0.5 ${formData.complianceRequirements.includes(req) ? "bg-blue-600 border-blue-600" : "bg-white border-slate-300"
                                            }`}>
                                            {formData.complianceRequirements.includes(req) && <Check className="w-3.5 h-3.5 text-white" strokeWidth={4} />}
                                        </div>
                                        <input
                                            type="checkbox"
                                            className="hidden"
                                            onChange={() => handleCheckboxChange(req)}
                                            checked={formData.complianceRequirements.includes(req)}
                                        />
                                        <span className={`text-sm font-medium ${formData.complianceRequirements.includes(req) ? "text-blue-900" : "text-slate-600"}`}>{req}</span>
                                    </label>
                                ))}
                            </div>

                            <textarea
                                name="customRequirement"
                                value={formData.customRequirement}
                                onChange={handleInputChange}
                                rows={2}
                                className="w-full bg-slate-50 border-2 border-slate-200 p-4 text-slate-900 focus:outline-none focus:border-blue-600 focus:bg-white focus:ring-0 transition-all font-medium rounded-none placeholder:text-slate-400 resize-none text-sm"
                                placeholder="Additional context or specific constraints..."
                            />
                        </section>

                    </div>

                    {/* RIGHT COLUMN - STICKY CALENDAR & CONFIRM */}
                    <div className="lg:col-span-5 lg:sticky lg:top-32 space-y-8">

                        <section className="bg-white border-2 border-slate-900 shadow-[8px_8px_0px_0px_rgba(30,58,138,1)] p-6 sm:p-8">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-6 h-6 bg-blue-600 text-white flex items-center justify-center font-mono text-xs font-bold">04</div>
                                <h2 className="text-lg font-bold text-slate-900 font-mono uppercase tracking-wide">Scheduling</h2>
                            </div>

                            {/* Calendar Widget */}
                            <div className="mb-8">
                                <div className="flex items-center justify-between mb-4">
                                    <span className="font-bold text-lg">{currentDate.toLocaleDateString("en-US", { month: "long", year: "numeric" })}</span>
                                    <div className="flex gap-1">
                                        <button type="button" onClick={handlePrevMonth} className="p-1 hover:bg-slate-100 border border-transparent hover:border-slate-200"><ChevronLeft className="w-5 h-5" /></button>
                                        <button type="button" onClick={handleNextMonth} className="p-1 hover:bg-slate-100 border border-transparent hover:border-slate-200"><ChevronRight className="w-5 h-5" /></button>
                                    </div>
                                </div>
                                {/* Days Header */}
                                <div className="grid grid-cols-7 mb-2 text-center">
                                    {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => <div key={i} className="text-xs font-mono font-bold text-slate-400">{d}</div>)}
                                </div>
                                {/* Days Grid */}
                                <div className="grid grid-cols-7 gap-1 justify-items-center">
                                    {renderCalendarDays()}
                                </div>
                                <div className="mt-2 text-xs text-center text-slate-400 font-mono">
                                    {formData.date ? new Date(formData.date).toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' }) : "SELECT A DATE"}
                                </div>
                            </div>


                            <div className="mt-8 pt-6 border-t border-slate-200">
                                <Button
                                    type="submit"
                                    size="lg"
                                    className="w-full h-14 text-base font-bold bg-blue-600 hover:bg-blue-500 text-white shadow-none rounded-none border-2 border-transparent hover:border-blue-700 transition-all uppercase tracking-wide"
                                    disabled={!formData.companyName || !formData.fullName || !formData.email || !formData.date || isSubmitting}
                                >
                                    {isSubmitting ? "Book in progress..." : "Confirm Booking"}
                                </Button>
                                <p className="text-center text-slate-400 text-xs mt-3 flex items-center justify-center gap-1">
                                    <Shield className="w-3 h-3" /> Encrypted & Secure
                                </p>
                            </div>

                        </section>

                    </div>
                </form>
            </div>

            {/* Fallback Modal */}
            <AnimatePresence>
                {showFallbackModal && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm"
                    >
                        <motion.div
                            initial={{ scale: 0.95, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.95, opacity: 0 }}
                            className="relative bg-white w-full max-w-lg p-8 shadow-2xl border-2 border-slate-200"
                        >
                            <button
                                onClick={() => setShowFallbackModal(false)}
                                className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 transition-colors"
                            >
                                <X className="w-6 h-6" />
                            </button>

                            <div className="flex flex-col items-center text-center">
                                <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mb-6">
                                    <AlertCircle className="w-8 h-8 text-red-600" />
                                </div>
                                <h3 className="text-2xl font-bold text-slate-900 mb-3 font-mono uppercase">We Apologize</h3>
                                <p className="text-slate-600 mb-8 max-w-xs mx-auto">
                                    We encountered a temporary connection issue. Please use this secure link to complete your booking directly.
                                </p>

                                <a
                                    href="https://forms.gle/RWoQWJe5CSDj14gn7"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center justify-center px-8 py-4 text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 transition-colors uppercase tracking-wide w-full sm:w-auto"
                                >
                                    Open Google Form
                                </a>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
