"use client";

export interface AutomationRuleFormProps {
  lang?: "en" | "ka";
}

export default function AutomationRuleForm({ lang = "en" }: AutomationRuleFormProps) {
  return (
    <section className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-5 shadow-none">
      <h2 className="text-base font-semibold text-emerald-400">
        {lang === "en" ? "AutomationRuleForm" : "AutomationRuleForm"}
      </h2>
      <p className="mt-2 text-sm text-zinc-400">
        {lang === "en"
          ? "Create and manage automated price alert rules."
          : "მონაცემების ჩატვირთვის შემდეგ აქ გამოჩნდება რეალური ანალიტიკა."}
      </p>
    </section>
  );
}
