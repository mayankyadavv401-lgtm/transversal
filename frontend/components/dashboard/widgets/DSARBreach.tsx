"use client";
import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function DSARBreach() {
  const router = useRouter();
  const [dsars] = React.useState(0);
  const [breaches] = React.useState(0);

  return (
    <div className="flex flex-col gap-4">
      {/* Alert Module 1 */}
      <div className="dashboard-widget p-4 flex items-center justify-between">
        <div>
          <div className="text-xs text-slate-400 uppercase tracking-wide mb-1">DSAR Requests</div>
          <div className="text-3xl font-bold text-white">{dsars}</div>
        </div>
        <div className={`w-2 h-2 rounded-full ${dsars > 0 ? 'bg-yellow-500' : 'bg-emerald-500'}`} />
      </div>

      {/* Alert Module 2 */}
      <div className={`dashboard-widget p-4 border transition-colors ${breaches > 0 ? 'border-red-500/50 bg-red-500/5' : 'border-white/10'}`}>
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="text-xs text-slate-400 uppercase tracking-wide mb-1">Active Breaches</div>
            <div className={`text-3xl font-bold ${breaches > 0 ? 'text-red-500' : 'text-white'}`}>{breaches}</div>
          </div>
          <div className={`w-2 h-2 rounded-full ${breaches > 0 ? 'bg-red-500 animate-pulse' : 'bg-emerald-500'}`} />
        </div>

        <Button
          variant={breaches > 0 ? "default" : "outline"}
          className={`w-full h-8 text-xs ${breaches > 0 ? "bg-red-600 hover:bg-red-700" : ""}`}
          onClick={() => router.push("/dashboard/breach")}
        >
          {breaches > 0 ? 'Report Incident' : 'No Incidents'}
        </Button>
      </div>
    </div>
  );
}
