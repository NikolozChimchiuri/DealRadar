"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Loader2 } from "lucide-react";
import { Navbar } from "@/components/header/Navbar";
import { Footer } from "@/components/footer/Footer";
import { useLanguage } from "@/contexts/LanguageContext";
import { useAuth } from "@/contexts/AuthContext";
import { paymentService } from "@/services/payment-service";

export default function PricingPage() {
  const { locale } = useLanguage();
  const { user } = useAuth();
  const router = useRouter();
  const isKa = locale === "ka";

  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);
  const [error, setError] = useState("");

  const plans = [
    {
      id: "starter" as const,
      name: "Starter",
      price: "0 ₾",
      desc: isKa ? "პირადი გამოყენებისთვის" : "For individual shoppers",
      features: ["Up to 10 tracked products", "Daily price checks", "Fake discount alerts"],
      highlight: false,
    },
    {
      id: "pro" as const,
      name: "Pro",
      price: "25 ₾",
      desc: isKa ? "აქტიური მომხმარებლებისთვის" : "For power deal hunters",
      features: ["Unlimited tracked products", "Hourly price checks", "Full historical charts", "Instant notifications"],
      highlight: true,
    },
    {
      id: "business" as const,
      name: "Business",
      price: "79 ₾",
      desc: isKa ? "გუნდებისა და მაღაზიებისთვის" : "For teams & e-commerce",
      features: ["Competitor price monitoring", "API access", "CSV / Excel exports", "Priority support"],
      highlight: false,
    },
  ];

  const handleSelectPlan = async (planId: "starter" | "pro" | "business") => {
    setError("");
    if (planId === "starter") {
      router.push(user ? "/dashboard" : "/register");
      return;
    }

    setLoadingPlan(planId);
    try {
      const { checkoutUrl } = await paymentService.createCheckout(
        planId,
        isKa ? "ka" : "en",
        user?.email
      );
      if (checkoutUrl) {
        window.location.href = checkoutUrl;
      }
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : isKa
          ? "BOG გადახდის სისტემა ჯერ არ არის კონფიგურირებული."
          : "BOG payment checkout could not be started."
      );
    } finally {
      setLoadingPlan(null);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#070a0d] text-slate-100">
      <Navbar />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-16 sm:px-6">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-white sm:text-5xl">
            {isKa ? "მარტივი და გამჭვირვალე ტარიფები" : "Simple, transparent pricing"}
          </h1>
          <p className="mt-4 text-sm text-slate-400">
            {isKa ? "დაიწყე უფასოდ და გადაიხადე უსაფრთხოდ საქართველოს ბანკით." : "Start free and pay securely with Bank of Georgia."}
          </p>
        </div>

        {error && (
          <div className="mx-auto mb-8 max-w-xl rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-center text-xs text-amber-300">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {plans.map((p) => (
            <div
              key={p.id}
              className={`rounded-2xl border p-7 flex flex-col justify-between ${
                p.highlight
                  ? "border-amber-500/50 bg-[#14110b]"
                  : "border-white/[0.08] bg-[#0d1117]"
              }`}
            >
              <div>
                <h3 className="text-lg font-semibold text-white">{p.name}</h3>
                <p className="mt-1 text-xs text-slate-400">{p.desc}</p>
                <div className="mt-5 flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-white">{p.price}</span>
                  <span className="text-xs text-slate-500">{isKa ? "/ თვე" : "/ month"}</span>
                </div>
                <ul className="mt-6 space-y-2.5 text-sm text-slate-300">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-amber-400 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <button
                onClick={() => handleSelectPlan(p.id)}
                disabled={loadingPlan === p.id}
                className={`mt-8 flex w-full items-center justify-center gap-2 rounded-lg py-2.5 text-center text-sm font-semibold transition cursor-pointer disabled:opacity-60 ${
                  p.highlight
                    ? "bg-amber-500 text-slate-950 hover:bg-amber-400"
                    : "border border-white/15 bg-white/5 text-white hover:bg-white/10"
                }`}
              >
                {loadingPlan === p.id && <Loader2 className="h-4 w-4 animate-spin" />}
                {isKa ? (p.id === "starter" ? "უფასოდ დაწყება" : "გადახდა BOG-ით") : p.id === "starter" ? "Start Free" : "Pay with BOG"}
              </button>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
