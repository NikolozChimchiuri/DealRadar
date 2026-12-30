"use client";

export interface ReviewCardProps {
  lang?: "en" | "ka";
}

export default function ReviewCard({ lang = "en" }: ReviewCardProps) {
  return (
    <section className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-5 shadow-none">
      <h2 className="text-base font-semibold text-emerald-400">
        {lang === "en" ? "ReviewCard" : "ReviewCard"}
      </h2>
      <p className="mt-2 text-sm text-zinc-400">
        {lang === "en"
          ? "Verified user product reviews and rating aggregation."
          : "მონაცემების ჩატვირთვის შემდეგ აქ გამოჩნდება რეალური ანალიტიკა."}
      </p>
    </section>
  );
}
