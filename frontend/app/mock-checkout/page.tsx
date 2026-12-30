"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useState, useEffect, Suspense } from "react";

function MockCheckoutContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const orderId = searchParams.get("orderId") || "DR-PRO-DEMO";
  const plan = (searchParams.get("plan") || "pro").toLowerCase();
  const rawAmount = searchParams.get("amount") || (plan === "business" || plan === "ultra" ? "79" : "25");
  const amount = Number(rawAmount).toFixed(2).replace(/\.00$/, "");

  const [authorized, setAuthorized] = useState(false);
  const [lang, setLang] = useState<"en" | "ka">("en");
  const [cardNumber, setCardNumber] = useState("");
  const [cardHolder, setCardHolder] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const token =
      localStorage.getItem("token") ||
      localStorage.getItem("accessToken") ||
      localStorage.getItem("authToken") ||
      localStorage.getItem("jwt");

    if (!token) {
      router.replace(`/register?plan=${encodeURIComponent(plan)}`);
      return;
    }

    setAuthorized(true);
  }, [plan, router]);

  const isKa = lang === "ka";

  const features =
    plan === "business" || plan === "ultra"
      ? isKa
        ? ["კონკურენტების ფასების მონიტორინგი", "API წვდომა და ვებჰუკები", "CSV / Excel ექსპორტი", "პრიორიტეტული 24/7 მხარდაჭერა"]
        : ["Competitor price monitoring", "API access & webhooks", "CSV / Excel exports", "Priority 24/7 support"]
      : isKa
        ? ["ულიმიტო პროდუქტების კონტროლი", "საათობრივი ფასების შემოწმება", "ფასების სრული ისტორია", "მყისიერი შეტყობინებები"]
        : ["Unlimited tracked products", "Hourly price checks", "Full historical price charts", "Instant drop notifications"];

  const formatCardNumber = (value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, 16);
    const groups = digits.match(/.{1,4}/g);
    return groups ? groups.join(" ") : digits;
  };

  const formatExpiry = (value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, 4);
    if (digits.length >= 3) {
      return `${digits.slice(0, 2)}/${digits.slice(2)}`;
    }
    return digits;
  };

  const maskedCardPreview = () => {
    if (!cardNumber) return "•••• •••• •••• ••••";
    const digits = cardNumber.replace(/\s/g, "");
    if (digits.length <= 4) return cardNumber;
    const lastFour = digits.slice(-4);
    return `•••• •••• •••• ${lastFour}`;
  };

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      router.push(`/dashboard?payment=success&orderId=${orderId}&plan=${plan}`);
    }, 1100);
  };

  if (!authorized) {
    return (
      <div className="min-h-screen bg-[#070709] flex items-center justify-center text-zinc-400 text-sm">
        Redirecting to registration...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#070709] text-white flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-12 bg-[#101014] border border-zinc-800/80 rounded-3xl overflow-hidden shadow-none">
        <div className="lg:col-span-5 bg-[#0c0c10] p-7 sm:p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-zinc-800/80">
          <div>
            <div className="flex items-center gap-2.5 mb-8">
              <div className="w-9 h-9 rounded-xl bg-amber-500 flex items-center justify-center text-black font-black text-lg">
                D
              </div>
              <div>
                <p className="font-bold tracking-tight text-white leading-none">DealRadar</p>
                <p className="text-[11px] text-zinc-400 mt-1">
                  {isKa ? "საქართველოს ბანკის გადახდა" : "Bank of Georgia Checkout"}
                </p>
              </div>
            </div>

            <div className="mb-6">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-medium mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                {plan.toUpperCase()} {isKa ? "გამოწერა" : "Subscription"}
              </span>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-extrabold tracking-tight text-white">{amount} ₾</span>
                <span className="text-sm text-zinc-400">{isKa ? "/ თვე" : "/ month"}</span>
              </div>
              <p className="text-xs text-zinc-500 mt-2 font-mono">Order ID: {orderId}</p>
            </div>

            <div className="space-y-2.5 pt-5 border-t border-zinc-800/70">
              {features.map((item) => (
                <div key={item} className="flex items-center gap-2.5 text-sm text-zinc-300">
                  <svg className="w-4 h-4 text-amber-500 shrink-0" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 pt-5 border-t border-zinc-800/70 flex items-center justify-between text-xs text-zinc-500">
            <div className="flex items-center gap-1.5">
              <svg className="w-3.5 h-3.5 text-emerald-500" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
              </svg>
              <span>SSL Encrypted</span>
            </div>
            <span>BOG Sandbox Mode</span>
          </div>
        </div>

        <div className="lg:col-span-7 p-7 sm:p-8 flex flex-col justify-center">
          <div className="flex items-center justify-end mb-4">
            <div className="inline-flex items-center bg-zinc-900 border border-zinc-800 rounded-lg p-0.5 text-xs">
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`px-2.5 py-1 rounded-md font-medium transition cursor-pointer ${
                  lang === "en" ? "bg-amber-500 text-black" : "text-zinc-400 hover:text-white"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang("ka")}
                className={`px-2.5 py-1 rounded-md font-medium transition cursor-pointer ${
                  lang === "ka" ? "bg-amber-500 text-black" : "text-zinc-400 hover:text-white"
                }`}
              >
                KA
              </button>
            </div>
          </div>

          <div className="rounded-2xl p-5 mb-6 bg-zinc-900 border border-zinc-800">
            <div className="flex items-center justify-between mb-6">
              <div className="w-10 h-7 rounded-md bg-gradient-to-br from-amber-300 to-amber-600/80 opacity-90" />
              <span className="text-xs font-bold tracking-widest text-amber-400 uppercase">BOG PAY</span>
            </div>
            <p className="font-mono text-lg sm:text-xl tracking-[0.18em] text-white mb-5">
              {maskedCardPreview()}
            </p>
            <div className="flex items-end justify-between text-xs">
              <div>
                <p className="text-zinc-500 uppercase text-[10px] mb-0.5">
                  {isKa ? "ბარათის მფლობელი" : "Card Holder"}
                </p>
                <p className="text-zinc-200 font-medium tracking-wider uppercase truncate max-w-[180px]">
                  {cardHolder || "NAME ON CARD"}
                </p>
              </div>
              <div className="text-right">
                <p className="text-zinc-500 uppercase text-[10px] mb-0.5">
                  {isKa ? "ვადა" : "Expires"}
                </p>
                <p className="text-zinc-200 font-mono font-medium">{expiry || "MM/YY"}</p>
              </div>
            </div>
          </div>

          <form onSubmit={handlePay} autoComplete="off" className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-zinc-400 mb-1.5">
                {isKa ? "ბარათის მფლობელის სახელი" : "Cardholder Name"}
              </label>
              <input
                type="text"
                value={cardHolder}
                onChange={(e) => setCardHolder(e.target.value)}
                required
                autoComplete="off"
                placeholder="NAME ON CARD"
                className="w-full bg-zinc-900 border border-zinc-700/80 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-amber-500 transition"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-400 mb-1.5">
                {isKa ? "ბარათის ნომერი" : "Card Number"}
              </label>
              <input
                type="text"
                inputMode="numeric"
                value={cardNumber}
                onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                required
                autoComplete="off"
                placeholder="0000 0000 0000 0000"
                className="w-full bg-zinc-900 border border-zinc-700/80 rounded-xl px-3.5 py-2.5 text-sm font-mono text-white placeholder-zinc-500 focus:outline-none focus:border-amber-500 transition"
              />
            </div>

            <div className="grid grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-medium text-zinc-400 mb-1.5">
                  {isKa ? "მოქმედების ვადა" : "Expiry Date"}
                </label>
                <input
                  type="text"
                  inputMode="numeric"
                  value={expiry}
                  onChange={(e) => setExpiry(formatExpiry(e.target.value))}
                  required
                  autoComplete="off"
                  placeholder="MM/YY"
                  className="w-full bg-zinc-900 border border-zinc-700/80 rounded-xl px-3.5 py-2.5 text-sm font-mono text-white placeholder-zinc-500 focus:outline-none focus:border-amber-500 transition"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-400 mb-1.5">CVV / CVC</label>
                <input
                  type="password"
                  inputMode="numeric"
                  maxLength={3}
                  value={cvv}
                  onChange={(e) => setCvv(e.target.value.replace(/\D/g, "").slice(0, 3))}
                  required
                  autoComplete="new-password"
                  placeholder="•••"
                  className="w-full bg-zinc-900 border border-zinc-700/80 rounded-xl px-3.5 py-2.5 text-sm font-mono text-white placeholder-zinc-500 focus:outline-none focus:border-amber-500 transition"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-amber-500 hover:bg-amber-400 text-black font-bold py-3 rounded-xl transition mt-2 disabled:opacity-60 flex items-center justify-center gap-2 cursor-pointer shadow-none"
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                  {isKa ? "გადახდა მუშავდება..." : "Processing payment..."}
                </>
              ) : isKa ? (
                `გადაიხადე ${amount} ₾ უსაფრთხოდ`
              ) : (
                `Pay ${amount} ₾ securely`
              )}
            </button>

            <button
              type="button"
              onClick={() => router.push("/pricing?payment=fail")}
              className="w-full bg-transparent border border-zinc-800 hover:border-zinc-700 hover:bg-zinc-900/60 text-zinc-400 hover:text-white text-sm py-2.5 rounded-xl transition cursor-pointer shadow-none"
            >
              {isKa ? "გაუქმება და დაბრუნება" : "Cancel and return to Pricing"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default function MockCheckoutPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#070709] flex items-center justify-center text-zinc-400">Loading checkout...</div>}>
      <MockCheckoutContent />
    </Suspense>
  );
}
