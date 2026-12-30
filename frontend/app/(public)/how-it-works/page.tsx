"use client";

import Link from "next/link";
import { Navbar } from "@/components/header/Navbar";
import { Footer } from "@/components/footer/Footer";
import { useLanguage } from "@/contexts/LanguageContext";

export default function HowItWorksPage() {
  const { locale } = useLanguage();
  const isKa = locale === "ka";

  const steps = [
    {
      num: "01",
      title: isKa ? "დაამატე პროდუქტის ბმული" : "Add a product URL",
      desc: isKa
        ? "ჩასვი სასურველი პროდუქტის ლინკი ნებისმიერი მხარდაჭერილი მაღაზიიდან."
        : "Paste the product link from any supported online retailer into your dashboard.",
    },
    {
      num: "02",
      title: isKa ? "DealRadar აკონტროლებს ფასს" : "We track every price change",
      desc: isKa
        ? "სისტემა ინახავს ფასების ისტორიას და აანალიზებს, რეალურია თუ არა ფასდაკლება."
        : "Our backend logs historical prices and automatically detects suspicious markups.",
    },
    {
      num: "03",
      title: isKa ? "იყიდე საუკეთესო მომენტში" : "Buy at the true lowest price",
      desc: isKa
        ? "მიიღე შეტყობინება რეალური ფასის ვარდნისას და დაზოგე თანხა."
        : "Receive alerts on verified drops and avoid overpaying during fake sales.",
    },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-[#070a0d] text-slate-100">
      <Navbar />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-16 sm:px-6">
        <div className="text-center mb-14">
          <h1 className="text-3xl font-bold text-white sm:text-5xl">
            {isKa ? "როგორ მუშაობს DealRadar" : "How DealRadar Works"}
          </h1>
          <p className="mt-4 text-sm text-slate-400">
            {isKa ? "სამი მარტივი ნაბიჯი გონივრულ შოპინგამდე." : "Three simple steps to smarter purchasing decisions."}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {steps.map((s) => (
            <div key={s.num} className="rounded-2xl border border-white/[0.08] bg-[#0d1117] p-6">
              <span className="text-3xl font-bold text-amber-400">{s.num}</span>
              <h3 className="mt-4 text-lg font-semibold text-white">{s.title}</h3>
              <p className="mt-2 text-sm text-slate-400 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 text-center">
          <Link href="/dashboard" className="inline-flex rounded-lg bg-amber-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-amber-400">
            {isKa ? "გადადი დაშბორდზე" : "Open Dashboard"}
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
