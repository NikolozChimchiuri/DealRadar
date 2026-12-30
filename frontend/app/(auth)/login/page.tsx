"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Loader2, TrendingDown } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useAuth } from "@/contexts/AuthContext";
import { authService } from "@/services/auth-service";
import { LanguageSwitcher } from "@/components/shared/LanguageSwitcher";

export default function LoginPage() {
  const { t } = useLanguage();
  const { setUser } = useAuth();
  const router = useRouter();

  const [emailOrUsername, setEmailOrUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await authService.login({ emailOrUsername, password });
      setUser(res.user);
      router.push("/dashboard");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : t.common.error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col justify-between bg-[#070a0d] p-6 sm:p-10">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-white">
          <TrendingDown className="h-5 w-5 text-amber-400" />
          <span className="font-semibold tracking-tight">{t.brand.name}</span>
        </Link>
        <LanguageSwitcher />
      </div>

      <div className="mx-auto w-full max-w-sm rounded-2xl border border-white/[0.08] bg-[#0d1117] p-6 sm:p-8 my-8">
        <h1 className="text-2xl font-bold tracking-tight text-white">{t.auth.loginTitle}</h1>
        <p className="mt-1.5 text-sm text-slate-400">{t.auth.loginSubtitle}</p>

        {error && (
          <div className="mt-4 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-400">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              {t.auth.emailOrUsername}
            </label>
            <input
              required
              value={emailOrUsername}
              onChange={(e) => setEmailOrUsername(e.target.value)}
              className="w-full rounded-lg border border-white/10 bg-[#070a0d] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-600 focus:border-amber-500 focus:outline-none"
              placeholder="name@example.com"
            />
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label className="text-xs font-medium text-slate-300">{t.auth.password}</label>
              <Link href="/forgot-password" className="text-xs text-amber-400 hover:text-amber-300">
                {t.auth.forgotPassword}
              </Link>
            </div>
            <div className="relative">
              <input
                required
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-[#070a0d] px-3.5 py-2.5 pr-10 text-sm text-white placeholder:text-slate-600 focus:border-amber-500 focus:outline-none"
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-2.5 text-slate-500 hover:text-slate-300 cursor-pointer"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-amber-500 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-amber-400 disabled:opacity-60 cursor-pointer"
          >
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            {t.auth.signInButton}
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-slate-400">
          {t.auth.noAccount}{" "}
          <Link href="/register" className="font-medium text-amber-400 hover:text-amber-300">
            {t.nav.register}
          </Link>
        </p>
      </div>

      <p className="text-center text-xs text-slate-600">© 2026 DealRadar</p>
    </div>
  );
}
