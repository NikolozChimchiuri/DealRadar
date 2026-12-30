"use client";

export interface AchievementBadgeProps {
  lang?: "en" | "ka";
}

export default function AchievementBadge({ lang = "en" }: AchievementBadgeProps) {
  return (
    <section className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-5 shadow-none">
      <h2 className="text-base font-semibold text-emerald-400">
        {lang === "en" ? "AchievementBadge" : "AchievementBadge"}
      </h2>
      <p className="mt-2 text-sm text-zinc-400">
        {lang === "en"
          ? "Transparent badges and activity points earned from real usage."
          : "მონაცემების ჩატვირთვის შემდეგ აქ გამოჩნდება რეალური ანალიტიკა."}
      </p>
    </section>
  );
}
