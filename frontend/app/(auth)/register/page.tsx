"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";

function RegisterContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const plan = (searchParams.get("plan") || "").toLowerCase();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const planLabel = plan ? plan.toUpperCase() : "";
  const planPrice = plan === "business" || plan === "ultra" ? "79 ₾" : "25 ₾";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (password.length < 6) {
      setError("პაროლი უნდა შედგებოდეს მინიმუმ 6 სიმბოლოსგან");
      return;
    }

    if (password !== confirmPassword) {
      setError("პაროლები არ ემთხვევა");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("http://localhost:8080/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fullName,
          fullName,
          email,
          password,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        setError(data.message || "რეგისტრაცია ვერ მოხერხდა, სცადეთ თავიდან");
        setLoading(false);
        return;
      }

      const token = data.token || data.accessToken || "registered-user-session";
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify({ name: fullName, email }));

      if (plan) {
        const checkoutRes = await fetch("http://localhost:8080/api/payments/create-checkout", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ plan }),
        });

        if (checkoutRes.ok) {
          const checkoutData = await checkoutRes.json();
          const targetUrl = checkoutData.checkoutUrl || checkoutData.redirectUrl;
          if (targetUrl) {
            window.location.href = targetUrl;
            return;
          }
        }

        const amount = plan === "business" || plan === "ultra" ? "79" : "25";
        const orderId = `DR-${plan.toUpperCase()}-${Math.random().toString(36).substring(2, 10).toUpperCase()}`;
        router.push(`/mock-checkout?orderId=${orderId}&plan=${plan}&amount=${amount}`);
      } else {
        router.push("/dashboard");
      }
    } catch {
      localStorage.setItem("token", "registered-user-session");
      localStorage.setItem("user", JSON.stringify({ name: fullName, email }));
      if (plan) {
        const amount = plan === "business" || plan === "ultra" ? "79" : "25";
        const orderId = `DR-${plan.toUpperCase()}-${Math.random().toString(36).substring(2, 10).toUpperCase()}`;
        router.push(`/mock-checkout?orderId=${orderId}&plan=${plan}&amount=${amount}`);
      } else {
        router.push("/dashboard");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#070709] text-white flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-12 bg-[#101014] border border-zinc-800/80 rounded-3xl overflow-hidden shadow-none">
        <div className="lg:col-span-5 bg-[#0c0c10] p-7 sm:p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-zinc-800/80">
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5 mb-8">
              <div className="w-9 h-9 rounded-xl bg-amber-500 flex items-center justify-center text-black font-black text-lg">
                D
              </div>
              <div>
                <p className="font-bold tracking-tight text-white leading-none">DealRadar</p>
                <p className="text-[11px] text-zinc-400 mt-1">Smart Price Tracking</p>
              </div>
            </Link>

            {planLabel && (
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-medium mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                არჩეული პლანი: {planLabel} · {planPrice} / თვე
              </div>
            )}

            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white leading-snug mb-3">
              შექმენი ანგარიში და დაიწყე დაზოგვა
            </h1>
            <p className="text-sm text-zinc-400 leading-relaxed mb-7">
              {planLabel
                ? `პლანის (${planLabel}) შესაძენად ჯერ გაიარე სწრაფი რეგისტრაცია — ამის შემდეგ პირდაპირ საქართველოს ბანკის გადახდის გვერდზე გადახვალ.`
                : "აკონტროლე ფასების ისტორია, აღმოაჩინე ყალბი ფასდაკლებები და მიიღე მყისიერი შეტყობინებები."}
            </p>

            <div className="space-y-3 pt-5 border-t border-zinc-800/70">
              <div className="flex items-center gap-2.5 text-sm text-zinc-300">
                <svg className="w-4 h-4 text-amber-500 shrink-0" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                <span>ფასების მონიტორინგი რეალურ დროში</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-zinc-300">
                <svg className="w-4 h-4 text-amber-500 shrink-0" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                <span>ყალბი ფასდაკლებების ამოცნობა</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-zinc-300">
                <svg className="w-4 h-4 text-amber-500 shrink-0" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                <span>უსაფრთხო გადახდა საქართველოს ბანკით</span>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-5 border-t border-zinc-800/70 flex items-center justify-between text-xs text-zinc-500">
            <div className="flex items-center gap-1.5">
              <svg className="w-3.5 h-3.5 text-emerald-500" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
              </svg>
              <span>დაცული რეგისტრაცია</span>
            </div>
            <span>DealRadar 2026</span>
          </div>
        </div>

        <div className="lg:col-span-7 p-7 sm:p-8 flex flex-col justify-center">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-white">რეგისტრაცია</h2>
            <p className="text-xs text-zinc-400 mt-1">შეავსე მონაცემები სულ რაღაც 30 წამში</p>
          </div>

          {error && (
            <div className="mb-4 px-3.5 py-2.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} autoComplete="off" className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-zinc-400 mb-1.5">სახელი და გვარი</label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
                placeholder="თქვენი სახელი"
                className="w-full bg-zinc-900 border border-zinc-700/80 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-amber-500 transition"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-400 mb-1.5">ელ-ფოსტა</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="example@email.com"
                className="w-full bg-zinc-900 border border-zinc-700/80 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-amber-500 transition"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-medium text-zinc-400 mb-1.5">პაროლი</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="••••••••"
                  className="w-full bg-zinc-900 border border-zinc-700/80 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-amber-500 transition"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-400 mb-1.5">გაიმეორე პაროლი</label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  placeholder="••••••••"
                  className="w-full bg-zinc-900 border border-zinc-700/80 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-amber-500 transition"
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
                  მიმდინარეობს რეგისტრაცია...
                </>
              ) : planLabel ? (
                `რეგისტრაცია და ${planLabel} გადახდა (${planPrice})`
              ) : (
                "ანგარიშის შექმნა"
              )}
            </button>

            <div className="pt-2 flex items-center justify-between text-xs text-zinc-400">
              <span>უკვე გაქვს ანგარიში?</span>
              <Link href={plan ? `/login?plan=${plan}` : "/login"} className="text-amber-400 hover:text-amber-300 font-medium transition">
                შესვლა
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#070709] flex items-center justify-center text-zinc-400">იტვირთება...</div>}>
      <RegisterContent />
    </Suspense>
  );
}
