"use client";
import React from "react";
import { User, Settings, CreditCard, LogOut } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

export default function UserMenu({ displayName }: { displayName?: string | null }) {
  const [open, setOpen] = React.useState(false);
  const router = useRouter();
  const supabase = createClient();

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.replace("/");
  };

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-white/10 transition-colors border border-transparent hover:border-white/10"
      >
        <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-sm font-semibold text-white shadow-sm ring-2 ring-[#020617]">
          {displayName?.charAt(0).toUpperCase() || "U"}
        </div>
        <span className="text-sm font-medium text-slate-300 hidden md:block">{displayName || "User"}</span>
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-full mt-2 w-56 bg-[#0f172a] border border-white/10 rounded-lg shadow-xl z-20 ring-1 ring-black/50">
            <div className="p-3 border-b border-white/10 bg-white/5 rounded-t-lg">
              <div className="text-sm font-semibold text-slate-200">{displayName || "User"}</div>
              <div className="text-xs text-slate-500">Manage your account</div>
            </div>
            <div className="p-1.5">
              <button className="w-full flex items-center gap-3 px-3 py-2 rounded-md hover:bg-white/10 text-sm text-slate-300 transition-colors">
                <User className="w-4 h-4 text-slate-400" />
                Profile
              </button>
              <button className="w-full flex items-center gap-3 px-3 py-2 rounded-md hover:bg-white/10 text-sm text-slate-300 transition-colors">
                <CreditCard className="w-4 h-4 text-slate-400" />
                Billing
              </button>
              <button className="w-full flex items-center gap-3 px-3 py-2 rounded-md hover:bg-white/10 text-sm text-slate-300 transition-colors">
                <Settings className="w-4 h-4 text-slate-400" />
                Settings
              </button>
              <hr className="my-1.5 border-white/10" />
              <button
                onClick={handleSignOut}
                className="w-full flex items-center gap-3 px-3 py-2 rounded-md hover:bg-red-500/10 text-sm text-red-400 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                Log Out
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
