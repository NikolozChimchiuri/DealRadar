"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Navbar } from "@/components/header/Navbar";
import { Footer } from "@/components/footer/Footer";
import { useLanguage } from "@/contexts/LanguageContext";

export default function FaqPage() {
  const { locale } = useLanguage();
  const isKa = locale === "ka";
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const items = [
    {
      q: isKa ? "როგორ ამოიცნობს DealRadar ყალბ ფასდაკლებას?" : "How does DealRadar detect fake discounts?",
      a: isKa
        ? "სისტემა ადარებს მიმდინარე და წინა ფასების ისტორიას. თუ მაღაზიამ ფასი ხელოვნურად გაზარდა ფასდაკლებამდე, პროდუქტი მოინიშნება როგორც საეჭვო."
        : "We compare the claimed original price against recorded historical prices to spot artificial markups.",
    },
    {
      q: isKa ? "არის თუ არა DealRadar უფასო?" : "Is DealRadar free to use?",
      a: isKa
        ? "დიახ, Starter გეგმა სრულიად უფასოა და მოიცავს ძირითად მონიტორინგს."
        : "Yes, our Starter plan is free and includes core price tracking and alerts.",
    },
    {
      q: isKa ? "შემიძლია ენის შეცვლა?" : "Can I switch between English and Georgian?",
      a: isKa
        ? "დიახ, ზედა მენიუში განთავსებული EN/KA გადამრთველით ნებისმიერ დროს შეგიძლია ენის შეცვლა."
        : "Yes, use the EN/KA toggle in the navigation bar at any time.",
    },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-[#070a0d] text-slate-100">
      <Navbar />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-16 sm:px-6">
        <h1 className="mb-10 text-center text-3xl font-bold text-white sm:text-4xl">
          {isKa ? "ხშირად დასმული კითხვები" : "Frequently Asked Questions"}
        </h1>
        <div className="space-y-3">
          {items.map((item, idx) => (
            <div key={idx} className="rounded-xl border border-white/[0.08] bg-[#0d1117]">
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-medium text-white cursor-pointer"
              >
                {item.q}
                <ChevronDown className={`h-4 w-4 text-amber-400 transition ${openIndex === idx ? "rotate-180" : ""}`} />
              </button>
              {openIndex === idx && (
                <div className="border-t border-white/[0.06] px-5 py-4 text-sm text-slate-400 leading-relaxed">
                  {item.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
