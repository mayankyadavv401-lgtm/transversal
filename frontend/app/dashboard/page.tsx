"use client";
import React from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import dynamic from "next/dynamic";

import TopNav from "@/components/dashboard/TopNav";
import Sidebar from "@/components/dashboard/Sidebar";
import DashboardSkeleton from "@/components/dashboard/DashboardSkeleton";

// Lazy-load widgets to reduce initial bundle and speed up first paint
const Shimmer = ({ className = "h-40" }: { className?: string }) => (
  <div className={`rounded-xl bg-white/5 animate-pulse ${className}`} />
);

import Onboarding from "@/components/dashboard/widgets/Onboarding";
import TasksWidget from "@/components/dashboard/widgets/Tasks";
import ActivityLog from "@/components/dashboard/widgets/ActivityLog";
import DataHub from "@/components/dashboard/widgets/DataHub";
import InventorySnapshot from "@/components/dashboard/widgets/InventorySnapshot";
import CompliancePosture from "@/components/dashboard/widgets/CompliancePosture";
import DSARBreach from "@/components/dashboard/widgets/DSARBreach";
import TrustCenter from "@/components/dashboard/widgets/TrustCenter";
import QuickLinks from "@/components/dashboard/widgets/QuickLinks";

interface UserData {
  uid: string;
  email: string | null;
  displayName: string | null;
  createdAt: any;
  lastLogin: any;
}

export default function DashboardPage() {
  const router = useRouter();
  const [userData, setUserData] = React.useState<UserData | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [sidebarCollapsed, setSidebarCollapsed] = React.useState(false);

  React.useEffect(() => {
    const checkUser = async () => {
      const supabase = createClient();
      const { data: { user }, error } = await supabase.auth.getUser();

      if (error || !user) {
        router.replace("/login");
      } else {
        setUserData({
          uid: user.id,
          email: user.email || null,
          displayName: user.user_metadata?.display_name || user.email,
          createdAt: user.created_at,
          lastLogin: user.last_sign_in_at,
        });
        setLoading(false);
      }
    };

    checkUser();
  }, [router]);

  if (loading) {
    return <DashboardSkeleton />;
  }

  const formatDate = (timestamp: any) => {
    if (!timestamp) return "N/A";
    try {
      const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
      return date.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", hour: "2-digit", minute: "2-digit" });
    } catch {
      return "N/A";
    }
  };



  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 selection:bg-blue-500/30">
      {/* Top nav */}
      <TopNav displayName={userData?.displayName} />

      <div className={`max-w-[1800px] mx-auto px-6 py-8 grid grid-cols-1 transition-all duration-300 gap-8 ${sidebarCollapsed ? 'lg:grid-cols-[70px_1fr]' : 'lg:grid-cols-[260px_1fr]'
        }`}>
        <aside>
          {/* Sidebar */}
          <Sidebar collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />
        </aside>

        <main>
          <div className="grid grid-cols-1 xl:grid-cols-[1fr_360px] gap-8">
            {/* Main Content Column */}
            <div className="space-y-8">

              {/* Header */}
              <div className="flex items-center justify-between pb-2">
                <div>
                  <h1 className="text-3xl font-bold text-white mb-2">
                    Welcome back, {userData?.displayName?.split(' ')[0] || 'User'}
                  </h1>
                  <p className="text-slate-400">
                    Here's what's happening with your compliance today.
                  </p>
                </div>
                <div className="hidden md:block">
                  <Button variant="outline" className="border-slate-700 hover:bg-slate-800">
                    View Full Report
                  </Button>
                </div>
              </div>

              {/* Main Widgets */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <Onboarding />
                </div>
                <TasksWidget />
                <ActivityLog />
                <div className="md:col-span-2">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <InventorySnapshot />
                    <DataHub />
                  </div>
                </div>
              </div>
            </div>

            {/* Status Sidebar */}
            <div className="space-y-6 sticky top-24 self-start">
              <CompliancePosture />
              <DSARBreach />
              <TrustCenter />
              <QuickLinks />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
