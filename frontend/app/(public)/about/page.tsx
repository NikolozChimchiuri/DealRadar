"use client";

import { Navbar } from "@/components/header/Navbar";
import { Footer } from "@/components/footer/Footer";
import { useLanguage } from "@/contexts/LanguageContext";

export default function AboutPage() {
  const { locale } = useLanguage();
  const isKa = locale === "ka";

  return (
    <div className="flex min-h-screen flex-col bg-[#070a0d] text-slate-100">
      <Navbar />
      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-16 sm:px-6 space-y-6">
        <h1 className="text-3xl font-bold text-white sm:text-5xl">
          {isKa ? "DealRadar-ის შესახებ" : "About DealRadar"}
        </h1>
        <p className="text-base text-slate-400 leading-relaxed">
          {isKa
            ? "DealRadar შეიქმნა იმისთვის, რომ მომხმარებლებმა რეალურად დაინახონ ონლაინ მაღაზიების ფასების ისტორია და აღარ მოტყუვდნენ ხელოვნურად გაზრდილი ფასდაკლებებით."
            : "DealRadar was built to give shoppers honest visibility into historical prices so no one falls for artificially inflated discounts."}
        </p>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 pt-6">
          <div className="rounded-xl border border-white/[0.08] bg-[#0d1117] p-5">
            <p className="text-2xl font-bold text-amber-400">24/7</p>
            <p className="mt-1 text-xs text-slate-400">{isKa ? "ავტომატური მონიტორინგი" : "Automated tracking"}</p>
          </div>
          <div className="rounded-xl border border-white/[0.08] bg-[#0d1117] p-5">
            <p className="text-2xl font-bold text-amber-400">EN / KA</p>
            <p className="mt-1 text-xs text-slate-400">{isKa ? "ორენოვანი ინტერფეისი" : "Bilingual experience"}</p>
          </div>
          <div className="rounded-xl border border-white/[0.08] bg-[#0d1117] p-5">
            <p className="text-2xl font-bold text-amber-400">100%</p>
            <p className="mt-1 text-xs text-slate-400">{isKa ? "გამჭვირვალე მონაცემები" : "Transparent data"}</p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
