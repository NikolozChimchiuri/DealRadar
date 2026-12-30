"use client";

import Link from "next/link";
import {
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  History,
  RefreshCw,
} from "lucide-react";
import type { Product } from "@/types";
import { useLanguage } from "@/contexts/LanguageContext";

interface ProductCardProps {
  product: Product;
  scraping?: boolean;
  onScrape: (id: number) => void;
  onViewHistory: (product: Product) => void;
}

export function ProductCard({
  product,
  scraping = false,
  onScrape,
  onViewHistory,
}: ProductCardProps) {
  const { t } = useLanguage();

  const hasDiscount = product.originalPrice > product.currentPrice;
  const discountPct = hasDiscount
    ? Math.round(
        ((product.originalPrice - product.currentPrice) /
          product.originalPrice) *
          100
      )
    : 0;

  return (
    <div
      className={`group flex flex-col justify-between rounded-2xl border bg-[#0d1117] p-5 transition ${
        product.isFakeDiscount
          ? "border-rose-500/40 hover:border-rose-500/70"
          : "border-white/[0.08] hover:border-amber-500/30"
      }`}
    >
      <div>
        <div className="mb-3 flex items-start justify-between gap-2">
          <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-medium text-slate-300">
            {product.storeName}
          </span>
          {product.isFakeDiscount ? (
            <span className="flex items-center gap-1 rounded-full border border-rose-500/30 bg-rose-500/10 px-2.5 py-1 text-xs font-semibold text-rose-400">
              <AlertTriangle className="h-3.5 w-3.5" />
              {t.common.fakeDiscount}
            </span>
          ) : (
            <span className="flex items-center gap-1 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 text-xs font-semibold text-amber-400">
              <CheckCircle2 className="h-3.5 w-3.5" />
              {t.common.realDeal}
            </span>
          )}
        </div>

        <Link
          href={`/products/${product.id}`}
          className="block text-base font-semibold leading-snug text-white transition group-hover:text-amber-400"
        >
          {product.name}
        </Link>

        <div className="mt-3 mb-5 flex items-baseline gap-2">
          <span className="text-2xl font-bold tracking-tight text-white">
            {product.currentPrice.toFixed(2)} ₾
          </span>
          {hasDiscount && (
            <>
              <span className="text-sm text-slate-500 line-through">
                {product.originalPrice.toFixed(2)} ₾
              </span>
              <span
                className={`text-xs font-bold ${
                  product.isFakeDiscount ? "text-rose-400" : "text-amber-400"
                }`}
              >
                -{discountPct}%
              </span>
            </>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2 border-t border-white/[0.06] pt-3">
        <button
          onClick={() => onViewHistory(product)}
          className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-white/5 py-2 text-xs font-medium text-slate-200 transition hover:bg-white/10 cursor-pointer"
        >
          <History className="h-3.5 w-3.5" />
          {t.common.viewHistory}
        </button>
        <button
          onClick={() => onScrape(product.id)}
          disabled={scraping}
          className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-white/5 py-2 text-xs font-medium text-slate-200 transition hover:bg-white/10 disabled:opacity-50 cursor-pointer"
        >
          <RefreshCw
            className={`h-3.5 w-3.5 ${scraping ? "animate-spin" : ""}`}
          />
          {t.common.updatePrice}
        </button>
        <a
          href={product.url}
          target="_blank"
          rel="noreferrer"
          className="rounded-lg bg-white/5 p-2 text-slate-300 transition hover:bg-white/10 hover:text-white"
          title={t.common.openStore}
        >
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
}
