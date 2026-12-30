"use client";

import { useEffect, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Package,
  Plus,
  Search,
  X,
} from "lucide-react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Sidebar } from "@/components/sidebar/Sidebar";
import { LanguageSwitcher } from "@/components/shared/LanguageSwitcher";
import { ProductCard } from "@/components/products/ProductCard";
import { useLanguage } from "@/contexts/LanguageContext";
import { useAuth } from "@/contexts/AuthContext";
import { productService } from "@/services/product-service";
import type { PriceHistory, Product } from "@/types";

interface ChartPoint extends PriceHistory {
  date: string;
}

export default function DashboardPage() {
  const { t, locale } = useLanguage();
  const { user } = useAuth();
  const isKa = locale === "ka";

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "real" | "fake">("all");
  const [scrapingId, setScrapingId] = useState<number | null>(null);

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [history, setHistory] = useState<ChartPoint[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);

  const [form, setForm] = useState({
    name: "",
    storeName: "",
    url: "",
    currentPrice: "",
    originalPrice: "",
  });

  const loadProducts = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await productService.getAll();
      setProducts(Array.isArray(data) ? data : []);
    } catch {
      setError(
        isKa
          ? "Backend სერვერთან დაკავშირება ვერ მოხერხდა (localhost:8080)."
          : "Could not connect to backend API (localhost:8080)."
      );
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await productService.create({
        name: form.name,
        storeName: form.storeName,
        url: form.url,
        currentPrice: parseFloat(form.currentPrice),
        originalPrice: form.originalPrice
          ? parseFloat(form.originalPrice)
          : parseFloat(form.currentPrice),
      });
      setShowAddModal(false);
      setForm({
        name: "",
        storeName: "",
        url: "",
        currentPrice: "",
        originalPrice: "",
      });
      await loadProducts();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : t.common.error);
    }
  };

  const handleScrape = async (id: number) => {
    setScrapingId(id);
    try {
      await productService.scrape(id);
      await loadProducts();
    } catch {
      setError(t.common.error);
    } finally {
      setScrapingId(null);
    }
  };

  const openHistory = async (product: Product) => {
    setSelectedProduct(product);
    try {
      const data = await productService.getHistory(product.id);
      const formatted: ChartPoint[] = Array.isArray(data)
        ? [...data].reverse().map((item) => ({
            ...item,
            date: new Date(item.recordedAt).toLocaleString(
              isKa ? "ka-GE" : "en-US",
              { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" }
            ),
          }))
        : [];
      setHistory(formatted);
    } catch {
      setHistory([]);
    }
  };

  const fakeCount = products.filter((p) => p.isFakeDiscount).length;
  const realCount = products.length - fakeCount;

  const filtered = products.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.storeName.toLowerCase().includes(search.toLowerCase());
    if (!matchesSearch) return false;
    if (filter === "fake") return p.isFakeDiscount;
    if (filter === "real") return !p.isFakeDiscount;
    return true;
  });

  return (
    <div className="flex min-h-screen bg-[#070a0d] text-slate-100">
      <Sidebar />

      <div className="flex flex-1 flex-col min-w-0">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-white/[0.07] bg-[#070a0d]/85 px-6 backdrop-blur-xl">
          <div>
            <h1 className="text-lg font-semibold text-white">
              {t.nav.dashboard}
            </h1>
            <p className="text-xs text-slate-400">
              {user
                ? `${isKa ? "გამარჯობა" : "Welcome back"}, ${user.firstName || user.username}`
                : isKa
                ? "ფასების მონიტორინგის მართვის პანელი"
                : "Price monitoring overview"}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <LanguageSwitcher />
            <button
              onClick={() => setShowAddModal(true)}
              className="flex items-center gap-1.5 rounded-lg bg-amber-500 text-slate-950 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-amber-400 cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              {t.common.add}
            </button>
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 p-6">
          {error && (
            <div className="mb-6 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs text-amber-300">
              {error}
            </div>
          )}

          <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/[0.08] bg-[#0d1117] p-5">
              <div className="flex items-center justify-between text-slate-400">
                <span className="text-xs font-medium">
                  {isKa ? "სულ პროდუქტი" : "Tracked Products"}
                </span>
                <Package className="h-4 w-4 text-slate-500" />
              </div>
              <p className="mt-2 text-3xl font-bold text-white">
                {products.length}
              </p>
            </div>

            <div className="rounded-2xl border border-amber-500/20 bg-[#0d1117] p-5">
              <div className="flex items-center justify-between text-slate-400">
                <span className="text-xs font-medium">
                  {t.common.realDeal}
                </span>
                <CheckCircle2 className="h-4 w-4 text-amber-400" />
              </div>
              <p className="mt-2 text-3xl font-bold text-amber-400">
                {realCount}
              </p>
            </div>

            <div className="rounded-2xl border border-rose-500/20 bg-[#0d1117] p-5">
              <div className="flex items-center justify-between text-slate-400">
                <span className="text-xs font-medium">
                  {t.common.fakeDiscount}
                </span>
                <AlertTriangle className="h-4 w-4 text-rose-400" />
              </div>
              <p className="mt-2 text-3xl font-bold text-rose-400">
                {fakeCount}
              </p>
            </div>
          </div>

          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3.5 top-2.5 h-4 w-4 text-slate-500" />
              <input
                type="text"
                placeholder={t.common.search}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-[#0d1117] py-2 pl-10 pr-4 text-sm text-white placeholder:text-slate-600 focus:border-amber-500 focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-1 rounded-lg border border-white/10 bg-[#0d1117] p-1 text-xs">
              {(["all", "real", "fake"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setFilter(tab)}
                  className={`rounded-md px-3 py-1.5 font-medium transition cursor-pointer ${
                    filter === tab
                      ? "bg-amber-500/15 text-amber-400"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {tab === "all"
                    ? t.common.all
                    : tab === "real"
                    ? t.common.realDeal
                    : t.common.fakeDiscount}
                </button>
              ))}
            </div>
          </div>

          {loading ? (
            <div className="py-20 text-center text-sm text-slate-400">
              {t.common.loading}
            </div>
          ) : filtered.length === 0 ? (
            <div className="rounded-2xl border border-white/[0.08] bg-[#0d1117] py-20 text-center text-sm text-slate-400">
              {isKa
                ? "პროდუქტები ვერ მოიძებნა."
                : "No products found. Add your first product to start tracking."}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
              {filtered.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  scraping={scrapingId === product.id}
                  onScrape={handleScrape}
                  onViewHistory={openHistory}
                />
              ))}
            </div>
          )}
        </main>
      </div>

      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#0d1117] p-6">
            <div className="mb-5 flex items-center justify-between">
              <h3 className="text-base font-semibold text-white">
                {isKa ? "ახალი პროდუქტის დამატება" : "Add Product to Track"}
              </h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleAddProduct} className="space-y-4">
              <input
                required
                placeholder={isKa ? "პროდუქტის სახელი" : "Product name"}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full rounded-lg border border-white/10 bg-[#070a0d] px-3.5 py-2.5 text-sm text-white focus:border-amber-500 focus:outline-none"
              />
              <input
                required
                placeholder={isKa ? "მაღაზია" : "Store name"}
                value={form.storeName}
                onChange={(e) => setForm({ ...form, storeName: e.target.value })}
                className="w-full rounded-lg border border-white/10 bg-[#070a0d] px-3.5 py-2.5 text-sm text-white focus:border-amber-500 focus:outline-none"
              />
              <input
                required
                type="url"
                placeholder="https://..."
                value={form.url}
                onChange={(e) => setForm({ ...form, url: e.target.value })}
                className="w-full rounded-lg border border-white/10 bg-[#070a0d] px-3.5 py-2.5 text-sm text-white focus:border-amber-500 focus:outline-none"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  required
                  type="number"
                  step="0.01"
                  placeholder={isKa ? "მიმდინარე ფასი" : "Current price"}
                  value={form.currentPrice}
                  onChange={(e) =>
                    setForm({ ...form, currentPrice: e.target.value })
                  }
                  className="w-full rounded-lg border border-white/10 bg-[#070a0d] px-3.5 py-2.5 text-sm text-white focus:border-amber-500 focus:outline-none"
                />
                <input
                  type="number"
                  step="0.01"
                  placeholder={isKa ? "ძველი ფასი" : "Original price"}
                  value={form.originalPrice}
                  onChange={(e) =>
                    setForm({ ...form, originalPrice: e.target.value })
                  }
                  className="w-full rounded-lg border border-white/10 bg-[#070a0d] px-3.5 py-2.5 text-sm text-white focus:border-amber-500 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-lg bg-amber-500 text-slate-950 py-2.5 text-sm font-semibold text-white transition hover:bg-amber-400 cursor-pointer"
              >
                {t.common.add}
              </button>
            </form>
          </div>
        </div>
      )}

      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-2xl rounded-2xl border border-white/10 bg-[#0d1117] p-6">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h3 className="text-base font-semibold text-white">
                  {selectedProduct.name}
                </h3>
                <p className="text-xs text-slate-400">
                  {t.nav.priceHistory}
                </p>
              </div>
              <button
                onClick={() => setSelectedProduct(null)}
                className="text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {history.length === 0 ? (
              <div className="py-16 text-center text-sm text-slate-400">
                {isKa
                  ? "ფასების ისტორია ჯერ ცარიელია."
                  : "No price history recorded yet."}
              </div>
            ) : (
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={history}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                    <XAxis dataKey="date" stroke="#64748b" fontSize={12} />
                    <YAxis stroke="#64748b" fontSize={12} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#0f172a",
                        borderColor: "#334155",
                        borderRadius: "8px",
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="price"
                      stroke="#f59e0b"
                      strokeWidth={2.5}
                      dot={{ r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
