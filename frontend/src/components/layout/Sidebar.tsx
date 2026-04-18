"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  BookOpen,
  StickyNote,
  User,
  Code2,
  LogOut,
  GraduationCap,
  Globe,
  Bookmark,
  Brain,
  School,
  ClipboardCheck,
  Award,
  Trophy,
  Bell,
  Timer,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useLocale } from "@/context/LocaleContext";
import type { TranslationKey } from "@/lib/translations";

const navItems: { href: string; label: string; icon: typeof LayoutDashboard }[] = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/languages", label: "Languages", icon: Code2 },
  { href: "/bookmarks", label: "Bookmarks", icon: Bookmark },
  { href: "/flashcards", label: "Flashcards", icon: Brain },
  { href: "/exams", label: "Exams", icon: ClipboardCheck },
  { href: "/classrooms", label: "Classrooms", icon: School },
  { href: "/notes", label: "Notes", icon: StickyNote },
  { href: "/achievements", label: "Achievements", icon: Trophy },
  { href: "/certificates", label: "Certificates", icon: Award },
  { href: "/profile", label: "Profile", icon: User },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { logout, user } = useAuth();
  const { locale, setLocale, t } = useLocale();

  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-64 flex-col border-r border-surface-800 bg-surface-900">
      {/* Logo */}
      <div className="flex h-16 items-center gap-3 border-b border-surface-800 px-6">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600">
          <GraduationCap className="h-5 w-5 text-white" />
        </div>
        <span className="text-lg font-bold text-white">CodeLearn</span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                isActive
                  ? "bg-brand-600/10 text-brand-400"
                  : "text-surface-400 hover:bg-surface-800 hover:text-surface-200"
              }`}
            >
              <Icon className="h-5 w-5 flex-shrink-0" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Locale switcher */}
      <div className="border-t border-surface-800 px-4 py-3">
        <button
          onClick={() => setLocale(locale === "en" ? "fr" : "en")}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-surface-400 hover:bg-surface-800 hover:text-surface-200 transition-colors"
        >
          <Globe className="h-4 w-4 flex-shrink-0" />
          <span>{locale === "en" ? "Français" : "English"}</span>
          <span className="ml-auto rounded bg-surface-800 px-1.5 py-0.5 text-xs font-medium uppercase">
            {locale}
          </span>
        </button>
      </div>

      {/* User section */}
      <div className="border-t border-surface-800 p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-600 text-sm font-semibold text-white">
            {user?.username?.charAt(0).toUpperCase() || "U"}
          </div>
          <div className="flex-1 min-w-0">
            <p className="truncate text-sm font-medium text-surface-200">
              {user?.username}
            </p>
            <p className="truncate text-xs text-surface-500">
              {user?.role === "teacher" ? "👩‍🏫 Teacher" : user?.role === "admin" ? "🛡️ Admin" : "🎓 Student"}
            </p>
          </div>
          <button
            onClick={logout}
            className="rounded-lg p-1.5 text-surface-500 hover:bg-surface-800 hover:text-surface-300 transition-colors"
            title={t("nav.logout")}
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}
