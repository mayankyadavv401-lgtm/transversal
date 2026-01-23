"use client";
import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

const HexChart = ({ percent = 82 }) => (
  <div className="relative w-28 h-28 flex items-center justify-center">
    <svg viewBox="0 0 100 100" className="w-full h-full rotate-90">
      <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="6" />
      <circle cx="50" cy="50" r="45" fill="none" stroke="#34D399" strokeWidth="6"
        strokeDasharray={`${(percent / 100) * 283} 283`} strokeLinecap="round" className="drop-shadow-lg" />
    </svg>
    <div className="absolute inset-0 flex flex-col items-center justify-center">
      <span className="text-3xl font-bold text-white">{percent}%</span>
      <span className="text-[10px] font-medium text-emerald-400 uppercase tracking-wide">Secure</span>
    </div>
  </div>
);

export default function CompliancePosture() {
  return (
    <div className="dashboard-widget p-6">
      <div className="flex items-center gap-3 mb-6">
        <h3 className="text-lg font-semibold text-white">Security Posture</h3>
      </div>

      <div className="flex flex-col items-center mb-6">
        <HexChart />
      </div>

      <div className="space-y-3">
        <div className="flex justify-between items-center text-sm py-2 border-b border-white/5">
          <span className="text-slate-400">Data Sources</span>
          <span className="text-white font-medium">90%</span>
        </div>
        <div className="flex justify-between items-center text-sm py-2 border-b border-white/5">
          <span className="text-slate-400">Policies</span>
          <span className="text-white font-medium">100%</span>
        </div>
        <div className="flex justify-between items-center text-sm py-2">
          <span className="text-slate-400">Risk Mitigation</span>
          <span className="text-white font-medium">70%</span>
        </div>
      </div>
    </div>
  );
}
