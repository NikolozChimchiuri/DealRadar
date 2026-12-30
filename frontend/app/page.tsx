"use client";

import Link from "next/link";
import { ArrowRight, BarChart3, ShieldAlert, Sparkles, TrendingDown, CheckCircle2 } from "lucide-react";
import { Navbar } from "@/components/header/Navbar";
import { Footer } from "@/components/footer/Footer";
import { useLanguage } from "@/contexts/LanguageContext";

export default function HomePage() {
  const { t, locale } = useLanguage();

  const isKa = locale === "ka";

  return (
    <div className="min-h-screen bg-[#070a0d] text-slate-100 flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-white/[0.06]">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(245,158,11,0.12),transparent_60%)]" />
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 text-center relative">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/25 bg-amber-500/10 px-3.5 py-1 text-xs font-medium text-amber-400 mb-6">
              <Sparkles className="h-3.5 w-3.5" />
              {isKa ? "ფასების ჭკვიანი მონიტორინგი" : "Smart Price Intelligence Platform"}
            </div>

            <h1 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight text-white sm:text-6xl leading-[1.1]">
              {isKa
                ? "აღმოაჩინე რეალური ფასდაკლებები და აირიდე ყალბი აქციები"
                : "Track real prices. Expose fake discounts."}
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base text-slate-400 sm:text-lg leading-relaxed">
              {isKa
                ? "DealRadar აკვირდება პროდუქტების ფასების ისტორიას, გატყობინებს რეალური ვარდნის შესახებ და ავტომატურად ავლენს ხელოვნურად გაზრდილ ფასდაკლებებს."
                : "DealRadar monitors historical product prices across online stores, alerts you on genuine drops, and flags inflated discounts before you buy."}
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/register"
                className="inline-flex items-center gap-2 rounded-lg bg-amber-500 text-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-amber-400"
              >
                {t.nav.register}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-6 py-3 text-sm font-medium text-white transition hover:bg-white/10"
              >
                {t.nav.dashboard}
              </Link>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-white/[0.08] bg-[#0d1117] p-6 transition hover:border-amber-500/30">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg border border-amber-500/20 bg-amber-500/10">
                <TrendingDown className="h-5 w-5 text-amber-400" />
              </div>
              <h3 className="text-lg font-semibold text-white">
                {isKa ? "ფასების მონიტორინგი" : "Real-Time Price Tracking"}
              </h3>
              <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                {isKa
                  ? "ავტომატური შემოწმება ონლაინ მაღაზიებში და ფასის ცვლილების მომენტალური აღრიცხვა."
                  : "Automated checks across supported stores with instant logging of every price change."}
              </p>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-[#0d1117] p-6 transition hover:border-rose-500/30">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg border border-rose-500/20 bg-rose-500/10">
                <ShieldAlert className="h-5 w-5 text-rose-400" />
              </div>
              <h3 className="text-lg font-semibold text-white">
                {isKa ? "ყალბი ფასდაკლების დეტექტორი" : "Fake Discount Detection"}
              </h3>
              <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                {isKa
                  ? "სისტემა ადარებს მიმდინარე და ძველ ფასებს და გაფრთხილებს საეჭვო ფასდაკლებებზე."
                  : "Compare current offers against historical baselines to spot artificial markups."}
              </p>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-[#0d1117] p-6 transition hover:border-amber-500/30">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg border border-amber-500/20 bg-amber-500/10">
                <BarChart3 className="h-5 w-5 text-amber-400" />
              </div>
              <h3 className="text-lg font-semibold text-white">
                {isKa ? "ისტორიული გრაფიკები" : "Historical Analytics"}
              </h3>
              <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                {isKa
                  ? "მინიმალური, მაქსიმალური და საშუალო ფასების ვიზუალური ანალიზი Recharts გრაფიკებით."
                  : "Interactive charts showing minimum, maximum, and average price trends over time."}
              </p>
            </div>
          </div>

          <div className="mt-16 rounded-2xl border border-white/[0.08] bg-gradient-to-r from-[#0d1117] via-[#18130b] to-[#0d1117] p-8 sm:p-12 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl font-bold text-white">
                {isKa ? "მზად ხარ დასაწყებად?" : "Ready to stop overpaying?"}
              </h2>
              <p className="mt-1 text-sm text-slate-400 flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-amber-400" />
                {isKa ? "უფასო რეგისტრაცია • EN / KA მხარდაჭერა" : "Free account • Full EN / KA support"}
              </p>
            </div>
            <Link
              href="/register"
              className="rounded-lg bg-amber-500 text-slate-950 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-amber-400 shrink-0"
            >
              {t.nav.register}
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
