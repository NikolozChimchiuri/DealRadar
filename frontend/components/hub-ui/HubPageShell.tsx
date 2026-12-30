"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, ArrowRight, Globe } from "lucide-react";
import { EXPANSION_ROUTES } from "@/constants/expansion-routes";

interface SubLink {
  labelEn: string;
  labelKa: string;
  href: string;
}

interface HubStat {
  labelEn: string;
  labelKa: string;
  value: string;
  hintEn: string;
  hintKa: string;
}

interface HubPageShellProps {
  sectionEn: string;
  sectionKa: string;
  titleEn: string;
  titleKa: string;
  descriptionEn: string;
  descriptionKa: string;
  subLinks?: SubLink[];
  stats?: HubStat[];
  primaryActionEn?: string;
  primaryActionKa?: string;
  primaryActionHref?: string;
}

export function HubPageShell({
  sectionEn,
  sectionKa,
  titleEn,
  titleKa,
  descriptionEn,
  descriptionKa,
  subLinks = [],
  primaryActionEn = "Dashboard",
  primaryActionKa = "დეშბორდი",
  primaryActionHref = "/dashboard",
}: HubPageShellProps) {
  const pathname = usePathname();
  const [lang, setLang] = useState<"en" | "ka">("en");
  const isKa = lang === "ka";

  return (
    <div className="min-h-screen bg-[#111317] text-[#E6E9EF]">
      <header className="sticky top-0 z-30 border-b border-[#272B35] bg-[#111317]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <div className="flex items-center gap-2.5 min-w-0">
            <Link href="/" className="flex items-center gap-2 shrink-0">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#4F7CAC] font-bold text-white">
                D
              </div>
              <span className="font-semibold text-[#E6E9EF]">DealRadar</span>
            </Link>
            <ChevronRight className="h-4 w-4 text-[#6B7280]" />
            <span className="truncate text-sm text-[#9AA3B2]">
              {isKa ? sectionKa : sectionEn}
            </span>
          </div>

          <div className="inline-flex items-center rounded-lg border border-[#272B35] bg-[#181B21] p-0.5 text-xs">
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 font-medium cursor-pointer ${
                lang === "en" ? "bg-[#4F7CAC] text-white" : "text-[#9AA3B2] hover:text-white"
              }`}
            >
              <Globe className="h-3 w-3" />
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang("ka")}
              className={`rounded-md px-2.5 py-1 font-medium cursor-pointer ${
                lang === "ka" ? "bg-[#4F7CAC] text-white" : "text-[#9AA3B2] hover:text-white"
              }`}
            >
              KA
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-10">
        <div className="mb-8 flex flex-col justify-between gap-5 rounded-xl border border-[#272B35] bg-[#181B21] p-6 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-semibold text-[#E6E9EF]">
              {isKa ? titleKa : titleEn}
            </h1>
            <p className="mt-1.5 text-sm text-[#9AA3B2]">
              {isKa ? descriptionKa : descriptionEn}
            </p>
          </div>
          <Link
            href={primaryActionHref}
            className="inline-flex items-center gap-2 rounded-lg bg-[#4F7CAC] px-4 py-2 text-sm font-medium text-white hover:bg-[#436C98] transition shrink-0"
          >
            <span>{isKa ? primaryActionKa : primaryActionEn}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {subLinks.length > 0 && (
          <div className="mb-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {subLinks.slice(0, 6).map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-xl border p-4 text-sm font-medium transition ${
                    active
                      ? "border-[#4F7CAC] bg-[#4F7CAC]/15 text-white"
                      : "border-[#272B35] bg-[#181B21] text-[#E6E9EF] hover:border-[#4F7CAC]"
                  }`}
                >
                  {isKa ? item.labelKa : item.labelEn}
                </Link>
              );
            })}
          </div>
        )}

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {EXPANSION_ROUTES.map((hub) => (
            <Link
              key={hub.path}
              href={hub.path}
              className="rounded-lg border border-[#272B35] bg-[#181B21] px-3 py-2.5 text-center text-xs font-medium text-[#9AA3B2] hover:border-[#4F7CAC] hover:text-white transition"
            >
              {isKa ? hub.titleKa : hub.titleEn}
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
