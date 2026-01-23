"use client";
import React from "react";
import { Bell, X } from "lucide-react";

type Notification = {
  id: string;
  title: string;
  message: string;
  time: string;
  type: "info" | "warning" | "danger";
  read?: boolean;
};

export default function NotificationPanel() {
  const [open, setOpen] = React.useState(false);
  const [notifications, setNotifications] = React.useState<Notification[]>([
    { id: "1", title: "High Risk Found", message: "New high-priority risk detected in contact form", time: "5 mins ago", type: "danger" },
    { id: "2", title: "Task Pending", message: "Review privacy policy update", time: "1 hour ago", type: "warning" },
    { id: "3", title: "Data Source Connected", message: "Analytics database successfully connected", time: "2 hours ago", type: "info", read: true },
  ]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAsRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="relative p-2 rounded-md hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
        title="Notifications"
      >
        <Bell className="w-5 h-5" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-[10px] text-white rounded-full px-1 min-w-[18px] h-[18px] flex items-center justify-center border border-[#020617]">
            {unreadCount}
          </span>
        )}
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-full mt-2 w-80 bg-[#0f172a] border border-white/10 rounded-lg shadow-xl z-20 max-h-96 overflow-y-auto ring-1 ring-black/50">
            <div className="p-3 border-b border-white/10 flex items-center justify-between bg-white/5">
              <div className="text-sm font-semibold text-slate-200">Notifications</div>
              <button onClick={() => setOpen(false)} className="p-1 hover:bg-white/10 rounded text-slate-400 hover:text-white transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="divide-y divide-white/5">
              {notifications.map((n) => (
                <div
                  key={n.id}
                  onClick={() => markAsRead(n.id)}
                  className={`p-3 hover:bg-white/5 cursor-pointer transition-colors ${!n.read ? "bg-indigo-500/10" : ""}`}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${n.type === "danger"
                          ? "bg-red-500"
                          : n.type === "warning"
                            ? "bg-amber-500"
                            : "bg-blue-500"
                        }`}
                    />
                    <div className="flex-1">
                      <div className={`text-sm ${!n.read ? "font-semibold text-slate-200" : "font-medium text-slate-400"}`}>{n.title}</div>
                      <div className="text-xs text-slate-400 mt-0.5">{n.message}</div>
                      <div className="text-xs text-slate-500 mt-1.5">{n.time}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
