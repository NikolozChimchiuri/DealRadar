"use client";

import Link from "next/link";
import { Navbar } from "@/components/header/Navbar";
import { Footer } from "@/components/footer/Footer";
import { useLanguage } from "@/contexts/LanguageContext";

export default function BlogPage() {
  const { locale } = useLanguage();
  const isKa = locale === "ka";

  const posts = [
    {
      slug: "spot-fake-discounts",
      title: isKa ? "როგორ ამოვიცნოთ ყალბი ფასდაკლება ონლაინ მაღაზიებში" : "How to Spot Fake Discounts Online",
      date: "Dec 2026",
      excerpt: isKa
        ? "პრაქტიკული რჩევები, როგორ შეამოწმოთ რეალურია თუ არა Black Friday და სხვა აქციები."
        : "Practical tips to verify whether a seasonal sale is genuinely a bargain.",
    },
    {
      slug: "why-price-history-matters",
      title: isKa ? "რატომ არის ფასების ისტორია მნიშვნელოვანი" : "Why Historical Price Data Matters",
      date: "Dec 2026",
      excerpt: isKa
        ? "მინიმალური და საშუალო ფასის შედარება დაზოგვის ყველაზე ეფექტური გზაა."
        : "Comparing current prices to 90-day baselines helps you buy at the right time.",
    },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-[#070a0d] text-slate-100">
      <Navbar />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-16 sm:px-6">
        <h1 className="mb-10 text-3xl font-bold text-white sm:text-5xl">Blog</h1>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {posts.map((p) => (
            <div key={p.slug} className="rounded-2xl border border-white/[0.08] bg-[#0d1117] p-6 transition hover:border-amber-500/30">
              <span className="text-xs text-amber-400">{p.date}</span>
              <h2 className="mt-2 text-lg font-semibold text-white">{p.title}</h2>
              <p className="mt-2 text-sm text-slate-400">{p.excerpt}</p>
              <Link href="/features" className="mt-4 inline-block text-xs font-medium text-amber-400 hover:underline">
                {isKa ? "მეტის ნახვა →" : "Read more →"}
              </Link>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
