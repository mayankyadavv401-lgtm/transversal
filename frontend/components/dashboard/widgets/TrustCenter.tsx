"use client";
import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Shield, Check } from "lucide-react";

export default function TrustCenter() {
  const checks = [
    { label: "Platform Status", status: "Operational", color: "text-emerald-400" },
    { label: "Encryption", status: "AES-256", color: "text-blue-400" },
    { label: "Last Login", status: "Today 14:00", color: "text-slate-400" },
    { label: "Auto Scan", status: "Scheduled", color: "text-purple-400" },
  ];

  return (
    <div className="dashboard-widget p-6 h-full flex flex-col">
      <div className="flex items-center gap-3 mb-6">
        <Shield className="w-5 h-5 text-blue-400" />
        <h3 className="text-lg font-semibold text-white">Trust Center</h3>
      </div>

      <div className="space-y-4 flex-1">
        {checks.map((c, i) => (
          <div key={i} className="flex justify-between items-center text-sm border-b border-white/5 last:border-0 pb-3 last:pb-0">
            <span className="text-slate-400">{c.label}</span>
            <div className="flex items-center gap-2">
              {c.status === "Operational" && <Check className="w-4 h-4 text-emerald-500" />}
              <span className={`${c.color} font-medium`}>{c.status}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
