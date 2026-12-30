"use client";

import { useEffect, useState } from "react";
import { Navbar } from "@/components/header/Navbar";
import { Footer } from "@/components/footer/Footer";
import { ProductCard } from "@/components/products/ProductCard";
import { productService } from "@/services/product-service";
import type { Product } from "@/types";
import { useLanguage } from "@/contexts/LanguageContext";

export default function DealsPage() {
  const { locale } = useLanguage();
  const isKa = locale === "ka";
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    productService
      .getAll()
      .then((data) => setProducts(Array.isArray(data) ? data : []))
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-[#070a0d] text-slate-100">
      <Navbar />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-14 sm:px-6">
        <h1 className="text-3xl font-bold text-white sm:text-4xl">
          {isKa ? "აქტიური შეთავაზებები" : "Verified Deals & Offers"}
        </h1>
        <p className="mt-2 mb-8 text-sm text-slate-400">
          {isKa ? "რეალური და საეჭვო ფასდაკლებების ლაივ სია." : "Live feed of tracked deals from our backend."}
        </p>

        {loading ? (
          <p className="py-16 text-center text-sm text-slate-400">Loading...</p>
        ) : products.length === 0 ? (
          <div className="rounded-2xl border border-white/[0.08] bg-[#0d1117] py-16 text-center text-sm text-slate-400">
            {isKa ? "შეთავაზებები ჯერ არ არის." : "No deals found yet."}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onScrape={() => {}}
                onViewHistory={() => {}}
              />
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
