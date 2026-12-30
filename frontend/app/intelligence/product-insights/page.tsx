"use client";
import { useState } from "react";
import Link from "next/link";

export default function Page() {
  const [lang, setLang] = useState<"en" | "ka">("en");
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 p-6 md:p-10">
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800 pb-4">
          <div>
            <nav className="text-xs text-zinc-500 mb-1">
              <Link href="/" className="hover:text-emerald-400">DealRadar</Link> / <span>intelligence/product-insights</span>
            </nav>
            <h1 className="text-2xl font-bold text-white">
              {lang === "en" ? "Product Insights" : "პროდუქტის ინსაითები"}
            </h1>
            <p className="mt-1 text-sm text-zinc-400">
              {lang === "en" ? "Detailed product analytics and popularity metrics." : "პროდუქტის დეტალური ანალიტიკა და პოპულარობის მაჩვენებლები."}
            </p>
          </div>
          <button
            onClick={() => setLang(lang === "en" ? "ka" : "en")}
            className="rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-1.5 text-xs font-medium text-emerald-400 hover:border-emerald-500 shadow-none"
          >
            {lang === "en" ? "KA" : "EN"}
          </button>
        </div>

        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 shadow-none">
          <p className="text-sm text-zinc-300">
            {lang === "en"
              ? "Module initialized. Connect to live backend data to populate real records."
              : "მოდული ინიციალიზებულია. რეალური ჩანაწერების სანახავად დაუკავშირდით ბექენდს."}
          </p>
        </div>
      </div>
    </main>
  );
}
