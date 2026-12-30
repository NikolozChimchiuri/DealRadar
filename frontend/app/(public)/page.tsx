"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Globe, Search, ShieldCheck, TrendingDown, Layers } from "lucide-react";
import { EXPANSION_ROUTES } from "@/constants/expansion-routes";

export default function HomePage() {
  const [lang, setLang] = useState<"en" | "ka">("en");
  const [query, setQuery] = useState("");
  const isKa = lang === "ka";

  const filtered = EXPANSION_ROUTES.filter((hub) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      hub.titleEn.toLowerCase().includes(q) ||
      hub.titleKa.toLowerCase().includes(q) ||
      hub.descEn.toLowerCase().includes(q) ||
      hub.descKa.toLowerCase().includes(q)
    );
  });

  const t = {
    title: isKa ? "ფასების სუფთა კონტროლი" : "Calm, honest price tracking",
    desc: isKa
      ? "გადაამოწმე რეალური ფასდაკლებები, შეადარე მაღაზიები და დაგეგმე შენაძენები მშვიდ, მოწესრიგებულ სივრცეში."
      : "Verify real discounts, compare stores, and plan your purchases in one calm, uncluttered workspace.",
    ctaPrimary: isKa ? "დაწყება" : "Get Started",
    ctaSecondary: isKa ? "დეშბორდი" : "Dashboard",
    searchPh: isKa ? "მოძებნე სექცია..." : "Filter sections...",
    open: isKa ? "გახსნა" : "Open",
    pricing: isKa ? "ტარიფები" : "Pricing",
    empty: isKa ? "შესაბამისი სექცია ვერ მოიძებნა." : "No matching sections found.",
    f1: isKa ? "რეალური ფასების ისტორია" : "Historical price baselines",
    f2: isKa ? "ხელოვნური ფასდაკლების ფილტრი" : "Inflated discount detection",
    f3: isKa ? "ერთიანი სამუშაო სივრცე" : "Unified personal workspace",
  };

  return (
    <div className="min-h-screen bg-[#161816] text-[#EAECE8]">
      {/* Minimal Header */}
      <header className="sticky top-0 z-30 border-b border-[#2D322D] bg-[#161816]">
        <div className="mx-auto flex max-w-[1520px] items-center justify-between px-6 py-4 lg:px-10">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#7C9A82] font-bold text-[#161816]">
              D
            </div>
            <span className="text-base font-semibold tracking-tight text-[#EAECE8]">DealRadar</span>
          </Link>

          <nav className="hidden md:flex items-center gap-7 text-sm text-[#98A095]">
            <Link href="/discover" className="hover:text-[#EAECE8] transition">
              {isKa ? "აღმოჩენა" : "Discover"}
            </Link>
            <Link href="/insights" className="hover:text-[#EAECE8] transition">
              {isKa ? "ანალიტიკა" : "Insights"}
            </Link>
            <Link href="/price-center" className="hover:text-[#EAECE8] transition">
              {isKa ? "ფასები" : "Prices"}
            </Link>
            <Link href="/pricing" className="hover:text-[#EAECE8] transition">
              {t.pricing}
            </Link>
            <Link href="/dashboard" className="hover:text-[#EAECE8] transition">
              {t.ctaSecondary}
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <div className="inline-flex items-center rounded-lg border border-[#2D322D] bg-[#1E211E] p-0.5 text-xs">
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 font-medium cursor-pointer transition ${
                  lang === "en" ? "bg-[#7C9A82] text-[#161816]" : "text-[#98A095] hover:text-[#EAECE8]"
                }`}
              >
                <Globe className="h-3 w-3" />
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang("ka")}
                className={`rounded-md px-2.5 py-1 font-medium cursor-pointer transition ${
                  lang === "ka" ? "bg-[#7C9A82] text-[#161816]" : "text-[#98A095] hover:text-[#EAECE8]"
                }`}
              >
                KA
              </button>
            </div>
            <Link
              href="/register"
              className="hidden sm:inline-flex rounded-lg bg-[#7C9A82] px-4 py-1.5 text-xs font-semibold text-[#161816] hover:bg-[#8CAB92] transition"
            >
              {t.ctaPrimary}
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1520px] px-6 pb-20 pt-16 lg:px-10 lg:pt-24">
        {/* Centered Editorial Hero */}
        <section className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-semibold tracking-tight text-[#EAECE8] sm:text-6xl sm:leading-[1.1]">
            {t.title}
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#98A095] sm:text-lg">
            {t.desc}
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/discover"
              className="inline-flex items-center gap-2 rounded-xl bg-[#7C9A82] px-6 py-3 text-sm font-semibold text-[#161816] hover:bg-[#8CAB92] transition"
            >
              <span>{t.ctaPrimary}</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 rounded-xl border border-[#2D322D] bg-[#1E211E] px-6 py-3 text-sm font-medium text-[#EAECE8] hover:border-[#424942] transition"
            >
              <span>{t.ctaSecondary}</span>
            </Link>
          </div>
        </section>

        {/* Quiet Feature Strip */}
        <section className="mt-16 grid grid-cols-1 gap-4 border-y border-[#2D322D] py-6 md:grid-cols-3">
          <div className="flex items-center justify-center gap-3 text-sm text-[#C4C9C1]">
            <TrendingDown className="h-4 w-4 text-[#7C9A82]" />
            <span>{t.f1}</span>
          </div>
          <div className="flex items-center justify-center gap-3 text-sm text-[#C4C9C1]">
            <ShieldCheck className="h-4 w-4 text-[#7C9A82]" />
            <span>{t.f2}</span>
          </div>
          <div className="flex items-center justify-center gap-3 text-sm text-[#C4C9C1]">
            <Layers className="h-4 w-4 text-[#7C9A82]" />
            <span>{t.f3}</span>
          </div>
        </section>

        {/* Search & Bento Grid */}
        <section className="mt-14">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <h2 className="text-xl font-semibold text-[#EAECE8]">
              {isKa ? "ძირითადი სექციები" : "Core Sections"}
            </h2>
            <div className="relative w-full sm:w-80">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6F776D]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.searchPh}
                className="w-full rounded-xl border border-[#2D322D] bg-[#1E211E] py-2.5 pl-10 pr-4 text-sm text-[#EAECE8] placeholder-[#6F776D] focus:border-[#7C9A82] focus:outline-none"
              />
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#2D322D] bg-[#1E211E] p-10 text-center text-sm text-[#98A095]">
              {t.empty}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((hub) => (
                <Link
                  key={hub.path}
                  href={hub.path}
                  className="group flex flex-col justify-between rounded-2xl border border-[#2D322D] bg-[#1E211E] p-7 transition hover:border-[#7C9A82]"
                >
                  <div>
                    <h3 className="text-lg font-medium text-[#EAECE8] group-hover:text-[#A3BEA8] transition">
                      {isKa ? hub.titleKa : hub.titleEn}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#98A095]">
                      {isKa ? hub.descKa : hub.descEn}
                    </p>
                  </div>
                  <div className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-[#7C9A82]">
                    <span>{t.open}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
