"use client";
import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function Onboarding() {
  const router = useRouter();
  const [progress] = React.useState(20);
  const steps = [
    { label: "Account Created", done: true, id: "INIT_01" },
    { label: "Data Source Connection", done: false, id: "CONN_02" },
    { label: "Compliance Scan", done: false, id: "SCAN_03" },
    { label: "Team Invitation", done: false, id: "TEAM_04" },
    { label: "Risk Assessment", done: false, id: "RISK_05" },
  ];

  return (
    <div className="dashboard-widget p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-white">Get Started</h3>
          <p className="text-sm text-slate-400">Complete these steps to set up your account.</p>
        </div>
        <div className="text-right">
          <span className="text-2xl font-bold text-white">{progress}%</span>
          <p className="text-xs text-slate-500">COMPLETED</p>
        </div>
      </div>

      <div className="w-full bg-slate-800 rounded-full h-2 mb-8 overflow-hidden">
        <div className="h-full bg-blue-500 transition-all duration-500 ease-out" style={{ width: `${progress}%` }} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 relative">
        {/* Connecting Line (Desktop) */}
        <div className="hidden md:block absolute top-[15px] left-0 right-0 h-0.5 bg-slate-800 -z-10" />

        {steps.map((s, i) => (
          <div key={i} className={`relative flex flex-col gap-3 group ${s.done ? 'opacity-100' : 'opacity-60'}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold z-10 
                  ${s.done ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20' : 'bg-slate-800 text-slate-400 border border-slate-700'}`}>
              {s.done ? '✓' : i + 1}
            </div>
            <span className="text-sm font-medium text-slate-300 leading-tight">
              {s.label}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-8 flex justify-end">
        <Button onClick={() => router.push("/dashboard/data-inventory")}>
          Continue Setup
        </Button>
      </div>
    </div>
  );
}
