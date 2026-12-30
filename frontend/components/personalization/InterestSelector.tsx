"use client";

export interface InterestSelectorProps {
  lang?: "en" | "ka";
}

export default function InterestSelector({ lang = "en" }: InterestSelectorProps) {
  return (
    <section className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-5 shadow-none">
      <h2 className="text-base font-semibold text-emerald-400">
        {lang === "en" ? "InterestSelector" : "InterestSelector"}
      </h2>
      <p className="mt-2 text-sm text-zinc-400">
        {lang === "en"
          ? "Customize interests, preferred stores, and dashboard layout."
          : "მონაცემების ჩატვირთვის შემდეგ აქ გამოჩნდება რეალური ანალიტიკა."}
      </p>
    </section>
  );
}
