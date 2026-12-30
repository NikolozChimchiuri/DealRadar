"use client";

export interface CollectionGalleryProps {
  lang?: "en" | "ka";
}

export default function CollectionGallery({ lang = "en" }: CollectionGalleryProps) {
  return (
    <section className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-5 shadow-none">
      <h2 className="text-base font-semibold text-emerald-400">
        {lang === "en" ? "CollectionGallery" : "CollectionGallery"}
      </h2>
      <p className="mt-2 text-sm text-zinc-400">
        {lang === "en"
          ? "Organize and share themed product collections."
          : "მონაცემების ჩატვირთვის შემდეგ აქ გამოჩნდება რეალური ანალიტიკა."}
      </p>
    </section>
  );
}
