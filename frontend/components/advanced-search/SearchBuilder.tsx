"use client";

export interface SearchBuilderProps {
  lang?: "en" | "ka";
}

export default function SearchBuilder({ lang = "en" }: SearchBuilderProps) {
  return (
    <section className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-5 shadow-none">
      <h2 className="text-base font-semibold text-emerald-400">
        {lang === "en" ? "SearchBuilder" : "SearchBuilder"}
      </h2>
      <p className="mt-2 text-sm text-zinc-400">
        {lang === "en"
          ? "Multi-criteria search panel synced with URL query parameters."
          : "მონაცემების ჩატვირთვის შემდეგ აქ გამოჩნდება რეალური ანალიტიკა."}
      </p>
    </section>
  );
}
