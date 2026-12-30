"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  BarChart3,
  Bell,
  Bookmark,
  Compass,
  LayoutDashboard,
  Radar,
  Settings,
  ShieldCheck,
  Tag,
  TrendingDown,
  User,
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useAuth } from "@/contexts/AuthContext";

export function Sidebar() {
  const pathname = usePathname();
  const { t } = useLanguage();
  const { user } = useAuth();

  const items = [
    { href: "/dashboard", label: t.nav.dashboard, icon: LayoutDashboard },
    { href: "/explore", label: t.nav.explore, icon: Compass },
    { href: "/deals", label: t.nav.deals, icon: Tag },
    { href: "/tracking", label: t.nav.tracking, icon: Radar },
    { href: "/watchlist", label: t.nav.watchlist, icon: Bookmark },
    { href: "/price-history", label: t.nav.priceHistory, icon: Activity },
    { href: "/price-alerts", label: t.nav.priceAlerts, icon: Bell },
    { href: "/analytics", label: t.nav.analytics, icon: BarChart3 },
    { href: "/notifications", label: t.nav.notifications, icon: Bell },
    { href: "/profile", label: t.nav.profile, icon: User },
    { href: "/settings", label: t.nav.settings, icon: Settings },
  ];

  if (user?.role === "ADMIN") {
    items.push({ href: "/admin", label: t.nav.admin, icon: ShieldCheck });
  }

  return (
    <aside className="hidden w-64 shrink-0 border-r border-white/[0.07] bg-[#0a0e13] lg:flex lg:flex-col">
      <div className="flex h-16 items-center gap-2.5 border-b border-white/[0.07] px-5">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-amber-500/30 bg-amber-500/10">
          <TrendingDown className="h-4 w-4 text-amber-400" />
        </div>
        <span className="font-semibold tracking-tight text-white">{t.brand.name}</span>
      </div>
      <nav className="flex-1 space-y-1 p-3">
        {items.map((item) => {
          const active = pathname === item.href || pathname.startsWith(item.href + "/");
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition ${
                active
                  ? "bg-amber-500/10 font-medium text-amber-400 border border-amber-500/20"
                  : "text-slate-400 hover:bg-white/5 hover:text-slate-200 border border-transparent"
              }`}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
