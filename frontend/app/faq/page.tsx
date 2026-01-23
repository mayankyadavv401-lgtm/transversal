"use client";
import React, { useState } from "react";
import { Search, ChevronDown, Plus, Minus, HelpCircle, Shield, CreditCard, Server } from "lucide-react";

// Categorized QA Data
import { faqData } from "@/lib/faqData";

const categories = [
  { id: "general", label: "General", icon: HelpCircle },
  { id: "dpdp", label: "DPDP 2023", icon: Shield },
  { id: "pricing", label: "Pricing", icon: CreditCard },
  { id: "technical", label: "Technical", icon: Server },
];

export default function FAQPage() {
  const [activeCategory, setActiveCategory] = useState("general");
  const [searchQuery, setSearchQuery] = useState("");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  // Filter questions based on search or category
  const filteredQuestions = searchQuery
    ? Object.values(faqData).flat().filter(
      item => item.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.a.toLowerCase().includes(searchQuery.toLowerCase())
    )
    : faqData[activeCategory as keyof typeof faqData];

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200">

      {/* Hero Section */}
      <section className="relative py-24 px-6 text-center overflow-hidden">
        {/* FAQ Specific: "Calm Support" Theme - Slate/Soft Blue */}
        <div className="absolute inset-0 bg-slate-900/20 pointer-events-none" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 max-w-5xl w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-[#020617]/0 to-transparent pointer-events-none"></div>

        {/* Calm Dots Pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(#94a3b81a_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

        <div className="relative z-10 max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-slate-400 mb-6">
            How can we help?
          </h1>
          <p className="text-lg text-slate-400 mb-10 max-w-xl mx-auto">
            Find answers to common questions about compliance, technical details, and our platform capabilities.
          </p>

          <div className="relative max-w-xl mx-auto group">
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-sky-500 rounded-lg opacity-25 blur transition-opacity group-hover:opacity-40" />
            <div className="relative bg-slate-900 border border-white/10 rounded-lg flex items-center p-1 transition-colors focus-within:border-indigo-500/50">
              <Search className="w-5 h-5 text-slate-400 ml-3 shrink-0" />
              <input
                type="text"
                placeholder="Search for answers..."
                className="w-full bg-transparent border-none focus:ring-0 text-slate-200 placeholder:text-slate-500 px-4 py-3 h-12"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-4xl mx-auto px-6 pb-24">

        {/* Category Tabs (Hide if searching) */}
        {!searchQuery && (
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((cat) => {
              const Icon = cat.icon;
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => { setActiveCategory(cat.id); setOpenIndex(null); }}
                  className={`flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 border ${isActive
                    ? "bg-indigo-600 border-indigo-500 text-white shadow-[0_0_20px_rgba(99,102,241,0.3)]"
                    : "bg-slate-900/50 border-white/5 text-slate-400 hover:bg-slate-800 hover:text-slate-200 hover:border-white/10"
                    }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? "text-indigo-200" : "text-slate-500"}`} />
                  {cat.label}
                </button>
              );
            })}
          </div>
        )}

        {/* Results Info */}
        {searchQuery && (
          <div className="mb-8 text-center text-slate-400 text-sm">
            Found {filteredQuestions.length} result{filteredQuestions.length !== 1 ? 's' : ''} for "{searchQuery}"
          </div>
        )}

        {/* Accordions */}
        <div className="space-y-4">
          {filteredQuestions.length > 0 ? (
            filteredQuestions.map((item, idx) => (
              <div
                key={idx}
                className={`group rounded-xl border transition-all duration-300 overflow-hidden ${openIndex === idx
                  ? "bg-slate-800/40 border-indigo-500/30"
                  : "bg-slate-900/40 border-white/5 hover:border-white/10 hover:bg-slate-800/60"
                  }`}
              >
                <button
                  onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                  className="w-full flex items-center justify-between p-6 text-left"
                >
                  <span className={`font-medium text-lg pr-8 transition-colors ${openIndex === idx ? "text-indigo-300" : "text-slate-200"}`}>
                    {item.q}
                  </span>
                  <span className={`shrink-0 transition-transform duration-300 ${openIndex === idx ? "rotate-180" : ""}`}>
                    {openIndex === idx ? <Minus className="w-5 h-5 text-indigo-400" /> : <Plus className="w-5 h-5 text-slate-500" />}
                  </span>
                </button>

                <div
                  className={`grid transition-all duration-300 ease-in-out ${openIndex === idx ? "grid-rows-[1fr] opacity-100 pb-6" : "grid-rows-[0fr] opacity-0"
                    }`}
                >
                  <div className="overflow-hidden px-6">
                    <p className="text-slate-400 leading-relaxed pl-1 pt-2 border-l-2 border-indigo-500/20">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-20 bg-slate-900/30 rounded-2xl border border-white/5 border-dashed">
              <HelpCircle className="w-12 h-12 text-slate-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-slate-300 mb-2">No answers found</h3>
              <p className="text-slate-500">We couldn't find anything matching your search. Try different keywords.</p>
            </div>
          )}
        </div>

        {/* Still need help? */}
        <div className="mt-20 text-center">
          <p className="text-slate-400 mb-6">Still have questions? We're here to help.</p>
          <a href="/contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white transition-all text-sm font-medium">
            Contact Support <ChevronDown className="-rotate-90 w-4 h-4 ml-1" />
          </a>
        </div>

      </section>
    </div>
  );
}
