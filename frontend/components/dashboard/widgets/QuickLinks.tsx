"use client";
import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function QuickLinks() {
  const router = useRouter();
  const links = [
    { label: "Generate Report", action: "/dashboard/risks" },
    { label: "Policy Library", action: "/dashboard/policies" },
    { label: "Invite Member", action: "/dashboard/team" },
  ];

  return (
    <div className="dashboard-widget p-5">
      <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wide mb-4">Quick Actions</h3>
      <div className="space-y-2">
        {links.map((l, i) => (
          <button
            key={i}
            className="w-full flex items-center justify-between p-3 rounded-lg bg-white/5 hover:bg-white/10 hover:text-white text-slate-300 transition-all text-left"
            onClick={() => router.push(l.action)}
          >
            <span className="text-sm font-medium">{l.label}</span>
            <span className="text-slate-500">→</span>
          </button>
        ))}
        <button
          className="w-full flex items-center justify-between p-3 rounded-lg bg-blue-500/10 hover:bg-blue-500/20 text-blue-300 hover:text-blue-200 transition-all text-left border border-blue-500/20"
          onClick={() => { window.location.href = "mailto:support@transversal.ai"; }}
        >
          <span className="text-sm font-medium">Contact Support</span>
        </button>
      </div>
    </div>
  );
}
