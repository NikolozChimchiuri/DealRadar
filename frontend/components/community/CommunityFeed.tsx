"use client";

export interface CommunityFeedProps {
  lang?: "en" | "ka";
}

export default function CommunityFeed({ lang = "en" }: CommunityFeedProps) {
  return (
    <section className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-5 shadow-none">
      <h2 className="text-base font-semibold text-emerald-400">
        {lang === "en" ? "CommunityFeed" : "CommunityFeed"}
      </h2>
      <p className="mt-2 text-sm text-zinc-400">
        {lang === "en"
          ? "Community feed for sharing deals, guides, and discussions."
          : "მონაცემების ჩატვირთვის შემდეგ აქ გამოჩნდება რეალური ანალიტიკა."}
      </p>
    </section>
  );
}
