"use client";
import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function ActivityLog() {
  const entries = [
    { time: '3:15 PM', text: 'You completed task "Update Privacy Policy."' },
    { time: '3:10 PM', text: 'Scan on yourwebsite.com finished. 3 new risks found.' },
    { time: '2:50 PM', text: 'Alice was invited to the workspace.' },
    { time: 'Yesterday', text: 'Database_Prod was successfully connected.' },
  ];

  return (
    <div className="dashboard-widget p-6 h-full">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-white">Activity Log</h3>
      </div>

      <div className="space-y-6 relative">
        <div className="absolute left-[7px] top-2 bottom-2 w-px bg-slate-800" />

        {entries.map((e, i) => (
          <div key={i} className="flex gap-4 relative group">
            <div className="w-3.5 h-3.5 rounded-full bg-slate-900 border border-slate-700 mt-1.5 z-10 group-hover:border-blue-500 group-hover:bg-blue-500/20 transition-colors" />
            <div>
              <div className="text-sm text-slate-300">{e.text}</div>
              <div className="text-xs text-slate-500 mt-0.5">{e.time}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
