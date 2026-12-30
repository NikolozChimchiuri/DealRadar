"use client";

import Link from "next/link";
import { BarChart3, Bell, Radar, ShieldAlert, TrendingDown, Zap } from "lucide-react";
import { Navbar } from "@/components/header/Navbar";
import { Footer } from "@/components/footer/Footer";
import { useLanguage } from "@/contexts/LanguageContext";

export default function FeaturesPage() {
  const { locale } = useLanguage();
  const isKa = locale === "ka";

  const features = [
    {
      icon: Radar,
      title: isKa ? "ავტომატური მონიტორინგი" : "Automated Monitoring",
      desc: isKa
        ? "სისტემა რეგულარულად ამოწმებს პროდუქტების ფასებს და აღრიცხავს ყოველ ცვლილებას."
        : "Scheduled price checks track every fluctuation across supported online stores.",
    },
    {
      icon: ShieldAlert,
      title: isKa ? "ყალბი ფასდაკლების დეტექტორი" : "Fake Discount Detector",
      desc: isKa
        ? "ამოიცნობს ხელოვნურად გაზრდილ საწყის ფასებს და გაფრთხილებს რეალურად გადახდამდე."
        : "Detects artificially inflated original prices before you click buy.",
    },
    {
      icon: BarChart3,
      title: isKa ? "ისტორიული გრაფიკები" : "Historical Charts",
      desc: isKa
        ? "ნახე მინიმალური, მაქსიმალური და საშუალო ფასები ინტერაქტიულ Recharts გრაფიკებზე."
        : "Visualize minimum, maximum, and average price trends with interactive charts.",
    },
    {
      icon: Bell,
      title: isKa ? "ფასის შეტყობინებები" : "Price Drop Alerts",
      desc: isKa
        ? "მიიღე შეტყობინება მაშინვე, როცა სასურველი პროდუქტი შენს მიზნობრივ ფასს მიაღწევს."
        : "Get notified instantly when tracked products hit your target price.",
    },
    {
      icon: TrendingDown,
      title: isKa ? "მაღაზიების შედარება" : "Cross-Store Comparison",
      desc: isKa
        ? "შეადარე ერთი და იგივე პროდუქტის ფასები სხვადასხვა მაღაზიაში ერთ ეკრანზე."
        : "Compare identical items across multiple retailers in one clean view.",
    },
    {
      icon: Zap,
      title: isKa ? "სწრაფი და უსაფრთხო API" : "Fast & Secure Backend",
      desc: isKa
        ? "აგებულია Spring Boot-ზე, PostgreSQL-ზე და BCrypt უსაფრთხოების სტანდარტებით."
        : "Powered by Spring Boot, PostgreSQL, and industry-standard BCrypt security.",
    },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-[#070a0d] text-slate-100">
      <Navbar />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-16 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
            {isKa ? "ყველაფერი, რაც რეალური ეკონომიისთვის გჭირდება" : "Everything you need to shop smarter"}
          </h1>
          <p className="mt-4 text-sm text-slate-400 sm:text-base">
            {isKa
              ? "DealRadar გაძლევს სრულ გამჭვირვალობას ონლაინ ფასებზე."
              : "DealRadar brings full transparency to online pricing and promotions."}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <div key={f.title} className="rounded-2xl border border-white/[0.08] bg-[#0d1117] p-6 transition hover:border-amber-500/30">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg border border-amber-500/20 bg-amber-500/10">
                  <Icon className="h-5 w-5 text-amber-400" />
                </div>
                <h3 className="text-base font-semibold text-white">{f.title}</h3>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed">{f.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-14 text-center">
          <Link href="/register" className="inline-flex rounded-lg bg-amber-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-amber-400">
            {isKa ? "დაიწყე უფასოდ" : "Get Started Free"}
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
