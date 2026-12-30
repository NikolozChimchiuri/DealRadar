"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Search, X, ArrowRight } from "lucide-react";
import { EXPANSION_ROUTES } from "@/constants/expansion-routes";
import { Lang } from "@/types/expansion";

export function CommandPalette({
  open,
  onClose,
  lang,
}: {
  open: boolean;
  onClose: () => void;
  lang: Lang;
}) {
  const [query, setQuery] = useState("");
  const isKa = lang === "ka";

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (open) onClose();
      } else if (e.key === "Escape" && open) {
        onClose();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const items = EXPANSION_ROUTES.filter((r) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      r.titleEn.toLowerCase().includes(q) ||
      r.titleKa.toLowerCase().includes(q) ||
      r.path.toLowerCase().includes(q)
    );
  });

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-20 backdrop-blur-sm">
      <div className="w-full max-w-xl overflow-hidden rounded-2xl border border-zinc-800 bg-[#0d1013]">
        <div className="flex items-center gap-3 border-b border-zinc-800 px-4 py-3">
          <Search className="h-4 w-4 text-zinc-400" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={isKa ? "მოძებნე გვერდი ან მოდული..." : "Jump to a hub or module..."}
            className="w-full bg-transparent text-sm text-white placeholder-zinc-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-zinc-400 hover:bg-zinc-800 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="max-h-80 overflow-y-auto p-2">
          {items.map((item) => (
            <Link
              key={item.path}
              href={item.path}
              onClick={onClose}
              className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm text-zinc-200 transition hover:bg-emerald-500/10 hover:text-emerald-300"
            >
              <div>
                <p className="font-medium">{isKa ? item.titleKa : item.titleEn}</p>
                <p className="text-xs text-zinc-500 font-mono">{item.path}</p>
              </div>
              <ArrowRight className="h-4 w-4 text-zinc-500" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
