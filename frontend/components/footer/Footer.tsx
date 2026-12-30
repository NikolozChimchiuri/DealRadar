"use client";

import Link from "next/link";
import { TrendingDown } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-white/[0.07] bg-[#070a0d] py-12 text-sm text-slate-400">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 sm:grid-cols-4 sm:px-6">
        <div className="col-span-2 sm:col-span-1">
          <Link href="/" className="flex items-center gap-2 text-white">
            <TrendingDown className="h-5 w-5 text-amber-400" />
            <span className="font-semibold">{t.brand.name}</span>
          </Link>
          <p className="mt-3 text-xs leading-relaxed text-slate-500">
            {t.brand.tagline}
          </p>
        </div>
        <div>
          <h4 className="mb-3 font-medium text-white">Product</h4>
          <ul className="space-y-2 text-xs">
            <li><Link href="/features" className="hover:text-white">{t.nav.features}</Link></li>
            <li><Link href="/pricing" className="hover:text-white">{t.nav.pricing}</Link></li>
            <li><Link href="/deals" className="hover:text-white">{t.nav.deals}</Link></li>
            <li><Link href="/compare" className="hover:text-white">{t.nav.compare}</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 font-medium text-white">Resources</h4>
          <ul className="space-y-2 text-xs">
            <li><Link href="/blog" className="hover:text-white">{t.nav.blog}</Link></li>
            <li><Link href="/help" className="hover:text-white">{t.nav.help}</Link></li>
            <li><Link href="/faq" className="hover:text-white">FAQ</Link></li>
            <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 font-medium text-white">Legal</h4>
          <ul className="space-y-2 text-xs">
            <li><Link href="/privacy" className="hover:text-white">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-white">Terms of Service</Link></li>
            <li><Link href="/about" className="hover:text-white">About</Link></li>
            <li><Link href="/careers" className="hover:text-white">Careers</Link></li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-7xl border-t border-white/[0.06] px-4 pt-6 text-center text-xs text-slate-600 sm:px-6">
        © 2026 DealRadar. All rights reserved.
      </div>
    </footer>
  );
}
