"use client";

import Link from "next/link";
import { X, Scale } from "lucide-react";
import { Lang } from "@/types/expansion";

export function CompareDrawer({
  open,
  onClose,
  lang,
}: {
  open: boolean;
  onClose: () => void;
  lang: Lang;
}) {
  if (!open) return null;
  const isKa = lang === "ka";

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-full max-w-sm border-l border-zinc-800 bg-[#0d1013] p-5">
      <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
        <div className="flex items-center gap-2">
          <Scale className="h-4 w-4 text-emerald-400" />
          <h3 className="text-sm font-semibold text-white">
            {isKa ? "შედარების პანელი" : "Compare Drawer"}
          </h3>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="rounded-lg p-1 text-zinc-400 hover:bg-zinc-800 hover:text-white cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
      <div className="mt-6 rounded-xl border border-dashed border-zinc-800 p-6 text-center text-xs text-zinc-400">
        {isKa
          ? "დაამატე პროდუქტები Product Lab-იდან შესადარებლად."
          : "Add products from Product Lab to compare side by side."}
      </div>
      <Link
        href="/product-lab/compare"
        onClick={onClose}
        className="mt-4 block w-full rounded-xl bg-emerald-500 py-2.5 text-center text-sm font-semibold text-black transition hover:bg-emerald-400"
      >
        {isKa ? "სრული შედარების გახსნა" : "Open Full Compare"}
      </Link>
    </div>
  );
}
