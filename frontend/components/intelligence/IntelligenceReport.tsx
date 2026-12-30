"use client";

export interface IntelligenceReportProps {
  lang?: "en" | "ka";
}

export default function IntelligenceReport({ lang = "en" }: IntelligenceReportProps) {
  return (
    <section className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-5 shadow-none">
      <h2 className="text-base font-semibold text-emerald-400">
        {lang === "en" ? "IntelligenceReport" : "IntelligenceReport"}
      </h2>
      <p className="mt-2 text-sm text-zinc-400">
        {lang === "en"
          ? "Connect to backend price history to view real-time analytics. Insufficient data message shown when no history is available."
          : "მონაცემების ჩატვირთვის შემდეგ აქ გამოჩნდება რეალური ანალიტიკა."}
      </p>
    </section>
  );
}
