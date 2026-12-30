"use client";

export interface TicketListProps {
  lang?: "en" | "ka";
}

export default function TicketList({ lang = "en" }: TicketListProps) {
  return (
    <section className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-5 shadow-none">
      <h2 className="text-base font-semibold text-emerald-400">
        {lang === "en" ? "TicketList" : "TicketList"}
      </h2>
      <p className="mt-2 text-sm text-zinc-400">
        {lang === "en"
          ? "Track support requests and ticket responses."
          : "მონაცემების ჩატვირთვის შემდეგ აქ გამოჩნდება რეალური ანალიტიკა."}
      </p>
    </section>
  );
}
