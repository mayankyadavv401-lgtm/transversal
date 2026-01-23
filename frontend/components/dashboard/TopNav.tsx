"use client";
import React from "react";
import Link from "next/link";
import { Search, HelpCircle } from "lucide-react";
import NotificationPanel from "./NotificationPanel";
import UserMenu from "./UserMenu";
import Tooltip from "./Tooltip";

interface TopNavProps {
  displayName?: string | null;
}

export default function TopNav({ displayName }: TopNavProps) {
  return (
    <header className="w-full flex items-center justify-between gap-4 py-3 px-6 bg-slate-950/80 backdrop-blur-md border-b border-white/5 sticky top-0 z-40">
      <div className="flex items-center gap-4">
        <Link href="/" className="font-bold text-lg text-white tracking-tight flex items-center gap-2">
          <div className="relative h-8 w-8">
            <img src="/logo.png" alt="Transversal Logo" className="h-full w-full object-contain" />
          </div>
          <span className="font-bold text-lg text-white tracking-tight">
            Transvers<span className="text-blue-500">al</span>
          </span>
        </Link>
        <div className="hidden md:flex items-center bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 gap-2 w-[420px] focus-within:ring-1 focus-within:ring-blue-500/50 transition-all">
          <Search className="w-4 h-4 text-slate-500" />
          <input placeholder="Search risks, policies, data sources..." className="bg-transparent outline-none text-sm text-slate-200 placeholder:text-slate-500 w-full" />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Tooltip text="Help Center">
          <button className="p-2 rounded-md hover:bg-slate-800 text-slate-400 hover:text-white transition-colors">
            <HelpCircle className="w-5 h-5" />
          </button>
        </Tooltip>
        <NotificationPanel />
        <UserMenu displayName={displayName} />
      </div>
    </header>
  );
}
