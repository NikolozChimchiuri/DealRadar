"use client";

export interface ApiDocBlockProps {
  lang?: "en" | "ka";
}

export default function ApiDocBlock({ lang = "en" }: ApiDocBlockProps) {
  return (
    <section className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-5 shadow-none">
      <h2 className="text-base font-semibold text-emerald-400">
        {lang === "en" ? "ApiDocBlock" : "ApiDocBlock"}
      </h2>
      <p className="mt-2 text-sm text-zinc-400">
        {lang === "en"
          ? "DealRadar REST API documentation without exposing secret keys."
          : "მონაცემების ჩატვირთვის შემდეგ აქ გამოჩნდება რეალური ანალიტიკა."}
      </p>
    </section>
  );
}
