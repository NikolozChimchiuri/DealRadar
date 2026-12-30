"use client";

export interface RecommendationCarouselProps {
  lang?: "en" | "ka";
}

export default function RecommendationCarousel({ lang = "en" }: RecommendationCarouselProps) {
  return (
    <section className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-5 shadow-none">
      <h2 className="text-base font-semibold text-emerald-400">
        {lang === "en" ? "RecommendationCarousel" : "RecommendationCarousel"}
      </h2>
      <p className="mt-2 text-sm text-zinc-400">
        {lang === "en"
          ? "Personalized recommendations powered by available product data."
          : "მონაცემების ჩატვირთვის შემდეგ აქ გამოჩნდება რეალური ანალიტიკა."}
      </p>
    </section>
  );
}
