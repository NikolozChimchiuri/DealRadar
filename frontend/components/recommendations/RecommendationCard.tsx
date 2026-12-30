"use client";

export interface RecommendationCardProps {
  lang?: "en" | "ka";
}

export default function RecommendationCard({ lang = "en" }: RecommendationCardProps) {
  return (
    <section className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-5 shadow-none">
      <h2 className="text-base font-semibold text-emerald-400">
        {lang === "en" ? "RecommendationCard" : "RecommendationCard"}
      </h2>
      <p className="mt-2 text-sm text-zinc-400">
        {lang === "en"
          ? "Personalized recommendations powered by available product data."
          : "მონაცემების ჩატვირთვის შემდეგ აქ გამოჩნდება რეალური ანალიტიკა."}
      </p>
    </section>
  );
}
