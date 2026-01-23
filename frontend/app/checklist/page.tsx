"use client";
import React, { useRef, useState } from "react";
import { delay, motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import {
  Check, AlertTriangle, ArrowRight, ShieldCheck, Database, FileText, Lock, Server, Activity,
  UserCheck, Map, Scroll, CheckSquare, LifeBuoy, Building2, ClipboardCheck, ChevronDown, ListFilter, Siren, BookOpen, UserCog
} from "lucide-react";

export default function ComplianceChecklist() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef });
  const yBackend = useTransform(scrollYProgress, [0, 1], [0, -100]);

  const [expandedItems, setExpandedItems] = useState<number[]>([]);

  const toggleItem = (id: number) => {
    setExpandedItems(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  // Data for Compliance (Categorized)
  const checklistSections = [
    {
      category: "Governance & Accountability",
      items: [
        {
          id: 1, title: "DPO Registration", desc: "Appoint & register a Data Protection Officer.", priority: "Mandatory", status: "Completed", icon: UserCheck,
          explanation: "Under the DPDP Act 2023, Significant Data Fiduciaries must appoint a Data Protection Officer (DPO) based in India. The DPO serves as the primary point of contact for the Data Protection Board and is responsible for addressing grievances from data principals."
        },
        {
          id: 2, title: "Data Inventory & Mapping (RoPA)", desc: "Map all personal data flows.", priority: "Mandatory", status: "In Progress", icon: Map,
          explanation: "Organizations must create a comprehensive Record of Processing Activities (RoPA). This involves identifying every data point collected, its storage location, who has access, and how it flows through your systems, ensuring no 'shadow data' exists."
        },
        {
          id: 9, title: "Data Classification", desc: "Categorize data by sensitivity levels.", priority: "High", status: "Pending", icon: ListFilter,
          explanation: "Data must be classified (e.g., Public, Internal, Confidential, Restricted) to apply appropriate security controls. DPDP places stricter obligations on processing digital personal data, making identification critical."
        },
        {
          id: 8, title: "DPIA Framework", desc: "Impact assessments for high-risk processing.", priority: "Recommended", status: "Pending", icon: ClipboardCheck,
          explanation: "A Data Protection Impact Assessment (DPIA) is required before commencing any processing activity that poses a significant risk to the rights of Data Principals, helping to mitigate risks early."
        },
      ]
    },
    {
      category: "Legal & Transparency",
      items: [
        {
          id: 3, title: "Privacy Notices", desc: "Draft DPDP-aligned privacy policy & consent text.", priority: "High", status: "Pending", icon: Scroll,
          explanation: "Notices must be available in English and all 22 official scheduled languages. They must clearly state the purpose of processing and the rights of the data principal effectively before consent is sought."
        },
        {
          id: 4, title: "Consent Architecture", desc: "Granular consent tracking & withdrawal.", priority: "High", status: "Pending", icon: CheckSquare,
          explanation: "Consent must be free, specific, informed, unconditional, and unambiguous. You must implement technical systems (Consent Managers) to allow users to easily review, manage, and withdraw their consent at any time."
        },
        {
          id: 5, title: "Grievance Redressal", desc: "Mechanism for data principal rights.", priority: "Medium", status: "Pending", icon: LifeBuoy,
          explanation: "Establish a readily available and efficient mechanism to receive and resolve complaints from Data Principals regarding the processing of their personal data or the exercise of their rights."
        },
        {
          id: 11, title: "Purpose Limitation", desc: "Strict purpose-binding for data usage.", priority: "Mandatory", status: "In Progress", icon: Activity,
          explanation: "Personal data collected for a specific purpose cannot be used for a different, incompatible purpose without obtaining fresh consent. Existing data usage must be audited to ensure alignment with original consent."
        }
      ]
    },
    {
      category: "Security & Risk",
      items: [
        {
          id: 10, title: "Breach Protocol (72h)", desc: "Incident response & reporting mechanism.", priority: "Critical", status: "Pending", icon: Siren,
          explanation: "You must have a protocol to detect, contain, and report data breaches to the Data Protection Board and affected users. Timelines are strict (often 72 hours), and penalties for non-reporting are severe."
        },
        {
          id: 6, title: "Vendor Risk Assessment", desc: "DPAs with all data processors.", priority: "Critical", status: "Pending", icon: Building2,
          explanation: "Data Fiduciaries are liable for the actions of their Data Processors. You must sign robust Data Processing Agreements (DPAs) that mandate security standards and audit rights over third-party vendors."
        },
        {
          id: 7, title: "Security Controls", desc: "Encryption, access logs, & backups.", priority: "High", status: "In Progress", icon: Lock,
          explanation: "Implement 'reasonable security safeguards' to prevent personal data breaches. This includes encryption at rest and in transit, multi-factor authentication (MFA), and strict role-based access controls (RBAC)."
        },
        {
          id: 12, title: "Employee Training", desc: "Mandatory staff awareness sessions.", priority: "Medium", status: "Pending", icon: UserCog,
          explanation: "All employees handling personal data must be trained on DPDP obligations, recognizing phishing attempts, and proper data handling procedures. Human error is often the weak link."
        }
      ]
    }
  ];

  // Data for Challenges
  const challenges = [
    { title: "Data Silos", value: "High", desc: "Fragmented data across legacy systems.", icon: Database },
    { title: "Vendor Risk", value: "Critical", desc: "Third-party compliance gaps.", icon: AlertTriangle },
    { title: "Regulatory Velocity", value: "Fast", desc: "Rapidly evolving compliance mandates.", icon: Activity },
    { title: "Identity Mgmt", value: "Complex", desc: "Managing consent across devices.", icon: Lock },
  ];

  return (
    <div ref={containerRef} className="min-h-screen bg-[#0f172a] text-slate-200 overflow-hidden font-sans selection:bg-[#3b82f6] selection:text-[#f8fafc]">

      {/* Background Ambience - Professional & Clean */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <motion.div
          style={{ y: yBackend }}
          className="absolute inset-0 opacity-10"
        >
          <div className="absolute top-[10%] left-[20%] w-[30vw] h-[30vw] rounded-full bg-[#3b82f6] blur-[120px]" />
          <div className="absolute bottom-[10%] right-[10%] w-[40vw] h-[40vw] rounded-full bg-[#14b8a6] blur-[120px]" />
        </motion.div>
        {/* Subtle Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 md:py-32 flex flex-col gap-32">

        {/* HERO SECTION */}
        <section className="flex flex-col md:flex-row items-center justify-between gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="md:w-1/2 space-y-6"
          >

            <h1 className="text-5xl md:text-7xl font-extrabold leading-tight tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-300">
              Compliance Checklist
              <br />
              <span className="text-3xl md:text-4xl font-light text-slate-400">The Future of Trust</span>
            </h1>
            <p className="text-lg text-slate-300 max-w-xl leading-relaxed">
              Streamline your data protection strategy. Automate consent, map data flows, and ensure seamless regulatory adherence.
            </p>

          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="md:w-1/2 relative h-[400px] w-full flex items-center justify-center bg-slate-950/50 backdrop-blur-md border border-slate-800/80 rounded-2xl overflow-hidden shadow-2xl"
          >
            {/* Dynamic Data Flow Visualization */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.8)_2px,transparent_2px),linear-gradient(90deg,rgba(15,23,42,0.8)_2px,transparent_2px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)] opacity-20"></div>

            <div className="relative w-full h-full flex items-center justify-center">
              {/* Connecting Lines SVG */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none drop-shadow-[0_0_15px_rgba(59,130,246,0.5)]">
                <defs>
                  <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity="0" />
                    <stop offset="50%" stopColor="#3b82f6" />
                    <stop offset="100%" stopColor="#14b8a6" stopOpacity="0" />
                  </linearGradient>
                </defs>

                {/* Left Path */}
                <motion.path
                  d="M 120 120 Q 200 250 300 300"
                  fill="none"
                  stroke="url(#lineGradient)"
                  strokeWidth="2"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.4 }}
                  transition={{ duration: 1.5, ease: "easeInOut" }}
                />
                {/* Right Path */}
                <motion.path
                  d="M 480 120 Q 400 250 300 300"
                  fill="none"
                  stroke="url(#lineGradient)"
                  strokeWidth="2"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.4 }}
                  transition={{ duration: 1.5, ease: "easeInOut", delay: 0.2 }}
                />
              </svg>

              {/* Moving Data Packets */}
              <motion.div
                className="absolute w-3 h-3 bg-blue-400 rounded-full shadow-[0_0_10px_#3b82f6] z-10"
                animate={{ offsetDistance: ["0%", "100%"], opacity: [0, 1, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                style={{ offsetPath: "path('M 120 120 Q 200 250 300 300')", offsetRotate: "auto" }}
              />
              <motion.div
                className="absolute w-3 h-3 bg-teal-400 rounded-full shadow-[0_0_10px_#14b8a6] z-10"
                animate={{ offsetDistance: ["0%", "100%"], opacity: [0, 1, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear", delay: 1.5 }}
                style={{ offsetPath: "path('M 480 120 Q 400 250 300 300')", offsetRotate: "auto" }}
              />

              {/* Node: Server (Left) */}
              <motion.div
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="absolute top-[80px] left-[80px] md:left-[100px] p-4 rounded-xl bg-slate-900 border border-blue-500/30 shadow-[0_0_30px_-10px_rgba(59,130,246,0.3)] backdrop-blur-sm z-20 hover:scale-105 transition-transform"
              >
                <Server className="w-8 h-8 text-blue-400" />
                <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] font-mono text-blue-400/70 tracking-wider">SOURCE</div>
              </motion.div>

              {/* Node: Database (Right) */}
              <motion.div
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="absolute top-[80px] right-[80px] md:right-[100px] p-4 rounded-xl bg-slate-900 border border-teal-500/30 shadow-[0_0_30px_-10px_rgba(20,184,166,0.3)] backdrop-blur-sm z-20 hover:scale-105 transition-transform"
              >
                <Database className="w-8 h-8 text-teal-400" />
                <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] font-mono text-teal-400/70 tracking-wider">STORAGE</div>
              </motion.div>

              {/* Node: Shield (Center) */}
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="absolute bottom-[60px] p-6 rounded-full bg-slate-900 border border-indigo-500/30 shadow-[0_0_50px_-20px_rgba(99,102,241,0.5)] z-20 flex items-center justify-center"
              >
                {/* Pulsing Rings */}
                <div className="absolute inset-0 rounded-full border border-indigo-500/20 animate-[ping_3s_linear_infinite]"></div>
                <div className="absolute inset-[-10px] rounded-full border border-indigo-500/10 animate-[pulse_4s_linear_infinite]"></div>

                <ShieldCheck className="w-12 h-12 text-indigo-400" />
                <div className="absolute -bottom-8 w-max text-xs font-bold text-indigo-300 tracking-widest uppercase">Compliance Core</div>
              </motion.div>
            </div>
          </motion.div>
        </section>


        {/* CHECKLIST SECTION (Professional List) */}
        <section className="max-w-4xl mx-auto w-full">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-2 flex items-center gap-3">
                <ShieldCheck className="text-[#3b82f6]" /> Compliance Proficiency
              </h2>
              <p className="text-slate-400">Track your organizational readiness against DPDP mandates.</p>
            </motion.div>

          </div>

          <div className="space-y-12">
            {checklistSections.map((section, sIdx) => (
              <div key={section.category}>
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: sIdx * 0.1 }}
                  className="mb-4 flex items-center gap-4"
                >
                  <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest">{section.category}</h3>
                  <div className="h-px bg-slate-800 flex-1"></div>
                </motion.div>

                <div className="grid gap-3">
                  {section.items.map((item, idx) => (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: (sIdx * 0.1) + (idx * 0.05) }}
                      className={`group rounded-xl border transition-all duration-300 overflow-hidden
                        ${expandedItems.includes(item.id)
                          ? 'bg-slate-900/80 border-[#3b82f6]/50 shadow-[0_0_20px_-12px_#3b82f6]'
                          : 'bg-slate-900/40 border-slate-800 hover:border-slate-700 hover:bg-slate-900/60'}`}
                    >
                      <div className="p-4 flex flex-col md:flex-row md:items-center gap-4 cursor-pointer" onClick={() => toggleItem(item.id)}>
                        {/* Icon */}
                        <div className={`p-3 rounded-lg bg-slate-800/50 text-slate-400 group-hover:text-[#3b82f6] group-hover:bg-[#3b82f6]/10 transition-colors`}>
                          <item.icon className="w-5 h-5" />
                        </div>

                        {/* Content */}
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-1">
                            <h3 className={`text-base font-semibold transition-colors ${expandedItems.includes(item.id) ? 'text-[#3b82f6]' : 'text-slate-200 group-hover:text-white'}`}>
                              {item.title}
                            </h3>
                            {/* Priority Badge - Subtle */}
                            {(item.priority === 'Mandatory' || item.priority === 'Critical') && (
                              <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-slate-500">{item.desc}</p>
                        </div>

                        {/* Status & Action */}
                        <div className="flex items-center gap-4 md:pl-4 md:border-l border-slate-800">
                          <button
                            className={`flex items-center justify-center w-8 h-8 rounded hover:bg-slate-800 transition-all duration-300 ${expandedItems.includes(item.id) ? 'text-[#3b82f6] rotate-180 bg-slate-800' : 'text-slate-500'}`}
                          >
                            <ChevronDown className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {/* Expanded Explanation */}
                      <AnimatePresence>
                        {expandedItems.includes(item.id) && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="bg-slate-950/30 border-t border-slate-800/50"
                          >
                            <div className="p-4 pl-[4.5rem] pr-6">
                              <div className="flex items-start gap-3 text-sm text-slate-300 leading-relaxed">
                                <BookOpen className="w-4 h-4 text-[#3b82f6] mt-1 shrink-0" />
                                <span>{item.explanation}</span>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                    </motion.div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>


        {/* CHALLENGES SECTION */}
        <section className="relative">
          <div className="bg-slate-800/30 rounded-3xl p-8 md:p-12 border border-slate-700/50">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-bold text-white mb-12 flex items-center gap-3 justify-center"
            >
              <ShieldCheck className="text-[#14b8a6]" /> Compliance Hurdles
            </motion.h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {challenges.map((item, idx) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex flex-col items-center text-center group"
                >
                  <div className="w-16 h-16 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center mb-4 group-hover:border-[#3b82f6] group-hover:scale-110 transition-all shadow-lg">
                    <item.icon className="w-8 h-8 text-slate-400 group-hover:text-[#3b82f6] transition-colors" />
                  </div>
                  <h3 className="text-slate-100 font-semibold mb-1">{item.title}</h3>
                  <div className="text-sm font-mono text-[#14b8a6] font-medium mb-1">{item.value} impact</div>
                  <p className="text-xs text-slate-500 max-w-[200px]">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>




      </div>
    </div>
  );
}
