"use client";
import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

type Task = { id: string; title: string; priority: 'high' | 'medium' | 'low'; done?: boolean };

export default function TasksWidget() {
  const router = useRouter();
  const [tasks, setTasks] = React.useState<Task[]>([
    { id: '1', title: "Review 'Contact Us' form consent", priority: 'high' },
    { id: '2', title: "Archive old policy v1.2", priority: 'medium' },
    { id: '3', title: "Connect analytics data source", priority: 'low' },
  ]);

  const toggle = (id: string) => setTasks(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t));
  const activeTasks = tasks.filter(t => !t.done);

  return (
    <div className="dashboard-widget p-6 h-full">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-white">Pending Tasks</h3>
        <span className="text-xs font-medium px-2 py-1 bg-slate-800 rounded-full text-slate-300">{activeTasks.length} active</span>
      </div>

      <div className="space-y-1">
        {activeTasks.length === 0 ? (
          <div className="text-center py-12">
            <span className="text-slate-400">All caught up!</span>
          </div>
        ) : activeTasks.map(t => (
          <div key={t.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-white/5 transition-colors cursor-pointer group" onClick={() => toggle(t.id)}>
            <div className="flex items-center gap-3">
              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${t.done ? 'bg-emerald-500 border-emerald-500' : 'border-slate-600 group-hover:border-blue-400'}`}>
                {t.done && <span className="text-white text-[10px]">✓</span>}
              </div>
              <span className={`text-sm ${t.done ? 'text-slate-500 line-through' : 'text-slate-200'}`}>{t.title}</span>
            </div>
            <span className={`text-[10px] uppercase font-bold px-2 py-1 rounded ${t.priority === 'high' ? 'bg-red-500/10 text-red-400' :
                t.priority === 'medium' ? 'bg-yellow-500/10 text-yellow-400' :
                  'bg-emerald-500/10 text-emerald-400'
              }`}>
              {t.priority}
            </span>
          </div>
        ))}
      </div>

      <Button
        variant="ghost"
        className="mt-4 w-full text-slate-400 hover:text-white hover:bg-white/5 text-sm"
        onClick={() => router.push("/dashboard/tasks")}
      >
        View All Tasks
      </Button>
    </div>
  );
}
