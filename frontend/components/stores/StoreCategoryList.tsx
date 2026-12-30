"use client";

export interface StoreCategoryListProps {
  lang?: "en" | "ka";
}

export default function StoreCategoryList({ lang = "en" }: StoreCategoryListProps) {
  return (
    <section className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-5 shadow-none">
      <h2 className="text-base font-semibold text-emerald-400">
        {lang === "en" ? "StoreCategoryList" : "StoreCategoryList"}
      </h2>
      <p className="mt-2 text-sm text-zinc-400">
        {lang === "en"
          ? "Verified store intelligence widget based on available backend catalog data."
          : "მონაცემების ჩატვირთვის შემდეგ აქ გამოჩნდება რეალური ანალიტიკა."}
      </p>
    </section>
  );
}
