"use client";

export interface StatusIndicatorProps {
  lang?: "en" | "ka";
}

export default function StatusIndicator({ lang = "en" }: StatusIndicatorProps) {
  return (
    <section className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-5 shadow-none">
      <h2 className="text-base font-semibold text-emerald-400">
        {lang === "en" ? "StatusIndicator" : "StatusIndicator"}
      </h2>
      <p className="mt-2 text-sm text-zinc-400">
        {lang === "en"
          ? "Live health status indicator backed by monitoring endpoints."
          : "მონაცემების ჩატვირთვის შემდეგ აქ გამოჩნდება რეალური ანალიტიკა."}
      </p>
    </section>
  );
}
