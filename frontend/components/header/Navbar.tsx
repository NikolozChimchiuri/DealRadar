"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, TrendingDown, X } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useAuth } from "@/contexts/AuthContext";
import { LanguageSwitcher } from "@/components/shared/LanguageSwitcher";

export function Navbar() {
  const { t } = useLanguage();
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.07] bg-[#070a0d]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-amber-500/30 bg-amber-500/10">
            <TrendingDown className="h-4 w-4 text-amber-400" />
          </div>
          <span className="text-lg font-semibold tracking-tight text-white">
            {t.brand.name}
          </span>
        </Link>

        <nav className="hidden items-center gap-7 text-sm text-slate-400 md:flex">
          <Link href="/features" className="transition hover:text-white">{t.nav.features}</Link>
          <Link href="/how-it-works" className="transition hover:text-white">{t.nav.howItWorks}</Link>
          <Link href="/pricing" className="transition hover:text-white">{t.nav.pricing}</Link>
          <Link href="/deals" className="transition hover:text-white">{t.nav.deals}</Link>
          <Link href="/blog" className="transition hover:text-white">{t.nav.blog}</Link>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <LanguageSwitcher />
          {user ? (
            <>
              <Link
                href="/dashboard"
                className="rounded-lg bg-amber-500 text-slate-950 px-3.5 py-1.5 text-sm font-semibold text-white transition hover:bg-amber-400"
              >
                {t.nav.dashboard}
              </Link>
              <button
                onClick={logout}
                className="rounded-lg border border-white/10 px-3.5 py-1.5 text-sm text-slate-300 transition hover:bg-white/5 hover:text-white cursor-pointer"
              >
                {t.nav.logout}
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="rounded-lg px-3.5 py-1.5 text-sm text-slate-300 transition hover:text-white"
              >
                {t.nav.login}
              </Link>
              <Link
                href="/register"
                className="rounded-lg bg-amber-500 text-slate-950 px-3.5 py-1.5 text-sm font-semibold text-white transition hover:bg-amber-400"
              >
                {t.nav.register}
              </Link>
            </>
          )}
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="rounded-lg p-2 text-slate-300 hover:bg-white/5 md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/[0.07] bg-[#0d1117] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3 text-sm text-slate-300">
            <Link href="/features" onClick={() => setOpen(false)}>{t.nav.features}</Link>
            <Link href="/how-it-works" onClick={() => setOpen(false)}>{t.nav.howItWorks}</Link>
            <Link href="/pricing" onClick={() => setOpen(false)}>{t.nav.pricing}</Link>
            <Link href="/deals" onClick={() => setOpen(false)}>{t.nav.deals}</Link>
            <Link href="/blog" onClick={() => setOpen(false)}>{t.nav.blog}</Link>
            <div className="mt-2 flex items-center justify-between border-t border-white/10 pt-3">
              <LanguageSwitcher />
              <div className="flex gap-2">
                <Link href="/login" onClick={() => setOpen(false)} className="rounded-lg border border-white/10 px-3 py-1.5 text-xs">
                  {t.nav.login}
                </Link>
                <Link href="/register" onClick={() => setOpen(false)} className="rounded-lg bg-amber-500 text-slate-950 px-3 py-1.5 text-xs font-semibold text-white">
                  {t.nav.register}
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
