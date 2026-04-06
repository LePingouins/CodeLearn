"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { api } from "@/lib/api";
import Sidebar from "./Sidebar";
import dynamic from "next/dynamic";
import { Bell } from "lucide-react";

const FloatingNotepad = dynamic(
  () => import("@/components/notes/FloatingNotepad"),
  { ssr: false }
);

function NotificationBell() {
  const [count, setCount] = useState(0);
  const [open, setOpen] = useState(false);
  const [notifications, setNotifications] = useState<any[]>([]);

  useEffect(() => {
    api.getUnreadCount()
      .then((res) => setCount(res.count || 0))
      .catch(() => {});
  }, []);

  const toggle = async () => {
    if (!open) {
      try {
        const items = await api.getNotifications();
        setNotifications(items.slice(0, 10));
      } catch {}
    }
    setOpen(!open);
  };

  const markRead = async () => {
    const unreadIds = notifications.filter((n) => !n.read).map((n) => n.id);
    if (unreadIds.length) {
      try {
        await api.markNotificationsRead(unreadIds);
        setCount(0);
        setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
      } catch {}
    }
  };

  return (
    <div className="relative">
      <button
        onClick={toggle}
        className="relative rounded-lg p-2 text-surface-400 hover:bg-surface-800 hover:text-white transition-colors"
      >
        <Bell className="h-5 w-5" />
        {count > 0 && (
          <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
            {count > 9 ? "9+" : count}
          </span>
        )}
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-full mt-2 z-50 w-80 rounded-xl border border-surface-800 bg-surface-900 shadow-2xl">
            <div className="flex items-center justify-between px-4 py-3 border-b border-surface-800">
              <span className="text-sm font-semibold text-white">Notifications</span>
              {count > 0 && (
                <button onClick={markRead} className="text-xs text-brand-400 hover:text-brand-300">
                  Mark all read
                </button>
              )}
            </div>
            <div className="max-h-64 overflow-y-auto">
              {notifications.length === 0 ? (
                <p className="text-surface-500 text-sm text-center py-6">No notifications</p>
              ) : (
                notifications.map((n) => (
                  <div key={n.id} className={`px-4 py-3 border-b border-surface-800/50 text-sm ${!n.read ? "bg-brand-500/5" : ""}`}>
                    <p className="text-surface-200">{n.title}</p>
                    {n.body && <p className="text-surface-500 text-xs mt-0.5">{n.body}</p>}
                  </div>
                ))
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default function AppShell({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!loading && !user && mounted) {
      router.push("/login");
    }
  }, [user, loading, router, mounted]);

  if (!mounted || loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-surface-950">
        <div className="flex flex-col items-center gap-4">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-surface-700 border-t-brand-500" />
          <p className="text-sm text-surface-400">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="flex min-h-screen bg-surface-950">
      <Sidebar />
      <main className="ml-64 flex-1">
        <div className="flex justify-end px-6 py-3">
          <NotificationBell />
        </div>
        <div className="mx-auto max-w-7xl px-6 pb-8">{children}</div>
      </main>
      <FloatingNotepad />
    </div>
  );
}
