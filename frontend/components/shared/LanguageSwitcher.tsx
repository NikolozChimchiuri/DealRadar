"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { Globe } from "lucide-react";

export function LanguageSwitcher() {
  const { locale, setLocale } = useLanguage();

  return (
    <button
      onClick={() => setLocale(locale === "en" ? "ka" : "en")}
      className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs font-medium text-slate-300 transition hover:border-amber-500/40 hover:bg-white/10 hover:text-white cursor-pointer"
      title="Switch language"
    >
      <Globe className="h-3.5 w-3.5 text-amber-400" />
      <span className="uppercase">{locale}</span>
    </button>
  );
}
