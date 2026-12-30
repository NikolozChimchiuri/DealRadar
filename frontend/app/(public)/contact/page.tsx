"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { Navbar } from "@/components/header/Navbar";
import { Footer } from "@/components/footer/Footer";
import { useLanguage } from "@/contexts/LanguageContext";

export default function ContactPage() {
  const { locale } = useLanguage();
  const isKa = locale === "ka";
  const [sent, setSent] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-[#070a0d] text-slate-100">
      <Navbar />
      <main className="mx-auto w-full max-w-xl flex-1 px-4 py-16 sm:px-6">
        <h1 className="text-3xl font-bold text-white">{isKa ? "კონტაქტი" : "Contact Us"}</h1>
        <p className="mt-2 text-sm text-slate-400">
          {isKa ? "გაქვს კითხვა ან შეთავაზება? მოგვწერე." : "Have a question or feedback? Send us a message."}
        </p>

        {sent ? (
          <div className="mt-8 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-6 text-center">
            <CheckCircle2 className="mx-auto h-8 w-8 text-amber-400" />
            <p className="mt-3 text-sm font-medium text-white">
              {isKa ? "შეტყობინება მიღებულია!" : "Message received! We'll get back to you soon."}
            </p>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="mt-8 space-y-4 rounded-2xl border border-white/[0.08] bg-[#0d1117] p-6"
          >
            <input required placeholder={isKa ? "სახელი" : "Your name"} className="w-full rounded-lg border border-white/10 bg-[#070a0d] px-3.5 py-2.5 text-sm text-white focus:border-amber-500 focus:outline-none" />
            <input required type="email" placeholder={isKa ? "ელფოსტა" : "Email address"} className="w-full rounded-lg border border-white/10 bg-[#070a0d] px-3.5 py-2.5 text-sm text-white focus:border-amber-500 focus:outline-none" />
            <textarea required rows={4} placeholder={isKa ? "შეტყობინება..." : "Your message..."} className="w-full rounded-lg border border-white/10 bg-[#070a0d] px-3.5 py-2.5 text-sm text-white focus:border-amber-500 focus:outline-none" />
            <button type="submit" className="w-full rounded-lg bg-amber-500 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-amber-400 cursor-pointer">
              {isKa ? "გაგზავნა" : "Send Message"}
            </button>
          </form>
        )}
      </main>
      <Footer />
    </div>
  );
}
