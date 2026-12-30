"use client";

export interface IntelligenceSummaryProps {
  lang?: "en" | "ka";
}

export default function IntelligenceSummary({ lang = "en" }: IntelligenceSummaryProps) {
  return (
    <section className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-5 shadow-none">
      <h2 className="text-base font-semibold text-emerald-400">
        {lang === "en" ? "IntelligenceSummary" : "IntelligenceSummary"}
      </h2>
      <p className="mt-2 text-sm text-zinc-400">
        {lang === "en"
          ? "Connect to backend price history to view real-time analytics. Insufficient data message shown when no history is available."
          : "მონაცემების ჩატვირთვის შემდეგ აქ გამოჩნდება რეალური ანალიტიკა."}
      </p>
    </section>
  );
}
