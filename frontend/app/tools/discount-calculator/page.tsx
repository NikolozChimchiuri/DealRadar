"use client";
import { useState } from "react";
import Link from "next/link";

export default function DiscountCalculatorPage() {
  const [lang, setLang] = useState<"en" | "ka">("en");
  const [price, setPrice] = useState<string>("100");
  const [discount, setDiscount] = useState<string>("20");

  const p = Math.max(0, Number(price) || 0);
  const d = Math.min(100, Math.max(0, Number(discount) || 0));
  const savings = (p * d) / 100;
  const finalPrice = p - savings;

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 p-6 md:p-10">
      <div className="mx-auto max-w-2xl space-y-6">
        <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
          <div>
            <Link href="/tools" className="text-xs text-zinc-500 hover:text-emerald-400">← /tools</Link>
            <h1 className="text-2xl font-bold text-white mt-1">
              {lang === "en" ? "Discount Calculator" : "ფასდაკლების კალკულატორი"}
            </h1>
          </div>
          <button onClick={() => setLang(lang === "en" ? "ka" : "en")} className="rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-1.5 text-xs text-emerald-400 shadow-none">
            {lang === "en" ? "KA" : "EN"}
          </button>
        </div>

        <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-6 space-y-4 shadow-none">
          <label className="block text-sm text-zinc-300">
            {lang === "en" ? "Original Price (₾)" : "საწყისი ფასი (₾)"}
            <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-950 p-2.5 text-white outline-none focus:border-emerald-500" />
          </label>
          <label className="block text-sm text-zinc-300">
            {lang === "en" ? "Discount (%)" : "ფასდაკლება (%)"}
            <input type="number" value={discount} onChange={(e) => setDiscount(e.target.value)} className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-950 p-2.5 text-white outline-none focus:border-emerald-500" />
          </label>

          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-zinc-800">
            <div className="rounded-lg bg-zinc-950 p-4 border border-zinc-800">
              <div className="text-xs text-zinc-500">{lang === "en" ? "Final Price" : "საბოლოო ფასი"}</div>
              <div className="text-2xl font-bold text-emerald-400">{finalPrice.toFixed(2)} ₾</div>
            </div>
            <div className="rounded-lg bg-zinc-950 p-4 border border-zinc-800">
              <div className="text-xs text-zinc-500">{lang === "en" ? "You Save" : "დანაზოგი"}</div>
              <div className="text-2xl font-bold text-white">{savings.toFixed(2)} ₾</div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
