"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Database, ShieldCheck, ClipboardList, FileText, AlertCircle, BookOpen, CirclePercent, Users, Settings, FolderOpen, ChevronLeft, ChevronRight } from "lucide-react";

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

const NavItem = ({ icon: Icon, label, href, collapsed }: { icon: any; label: string; href: string; collapsed: boolean }) => {
  const pathname = usePathname();
  const isActive = pathname === href || pathname.startsWith(href + "/");

  return (
    <Link
      href={href}
      title={collapsed ? label : undefined}
      className={`w-full flex items-center ${collapsed ? 'justify-center px-2' : 'gap-3 px-4'} py-2.5 rounded-lg transition-all duration-200 group ${isActive
        ? "bg-blue-600/10 text-blue-400 font-semibold"
        : "text-slate-400 hover:text-slate-100 hover:bg-slate-800/50"
        }`}
    >
      <Icon className={`w-5 h-5 min-w-[20px] transition-colors ${isActive ? "text-blue-400" : "group-hover:text-slate-100"}`} strokeWidth={1.5} />
      {!collapsed && <span className="text-sm whitespace-nowrap overflow-hidden transition-all duration-300">{label}</span>}
    </Link>
  );
};

export default function Sidebar({ collapsed, onToggle }: SidebarProps) {
  return (
    <aside className={`sticky top-24 hidden lg:flex flex-col h-[calc(100vh-8rem)] transition-all duration-300 ${collapsed ? 'w-[70px]' : 'w-full'}`}>
      <div className={`bg-[#020617] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-[#020617] to-[#020617] border border-white/5 rounded-xl flex-1 flex flex-col p-3 relative`}>
        <nav className="space-y-1 flex-1">
          <NavItem icon={Home} label="Dashboard" href="/dashboard" collapsed={collapsed} />
          <NavItem icon={FolderOpen} label="Document Library" href="/dashboard/documents" collapsed={collapsed} />
          <NavItem icon={Database} label="Data Inventory" href="/dashboard/data-inventory" collapsed={collapsed} />
          <NavItem icon={ShieldCheck} label="Risk Management" href="/dashboard/risks" collapsed={collapsed} />
          <NavItem icon={ClipboardList} label="Compliance Tasks" href="/dashboard/tasks" collapsed={collapsed} />
          <NavItem icon={FileText} label="DSAR Workflow" href="/dashboard/dsar" collapsed={collapsed} />
          <NavItem icon={AlertCircle} label="Breach Reporting" href="/dashboard/breach" collapsed={collapsed} />
          <NavItem icon={BookOpen} label="Policy Library" href="/dashboard/policies" collapsed={collapsed} />
          <NavItem icon={CirclePercent} label="Consent Logs" href="/dashboard/consent" collapsed={collapsed} />
          <NavItem icon={Users} label="Team & Settings" href="/dashboard/team" collapsed={collapsed} />
          <NavItem icon={Settings} label="Platform Settings" href="/dashboard/settings" collapsed={collapsed} />
        </nav>

        <button
          onClick={onToggle}
          className="absolute -right-3 top-6 bg-slate-800 border border-slate-700 text-slate-400 hover:text-white rounded-full p-1 shadow-lg hover:bg-slate-700 transition-colors z-50"
        >
          {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
        </button>
      </div>
    </aside>
  );
}