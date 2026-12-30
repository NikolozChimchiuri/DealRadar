"use client";

export interface ActivityTimelineProps {
  lang?: "en" | "ka";
}

export default function ActivityTimeline({ lang = "en" }: ActivityTimelineProps) {
  return (
    <section className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-5 shadow-none">
      <h2 className="text-base font-semibold text-emerald-400">
        {lang === "en" ? "ActivityTimeline" : "ActivityTimeline"}
      </h2>
      <p className="mt-2 text-sm text-zinc-400">
        {lang === "en"
          ? "Chronological timeline of your DealRadar account activity."
          : "მონაცემების ჩატვირთვის შემდეგ აქ გამოჩნდება რეალური ანალიტიკა."}
      </p>
    </section>
  );
}
