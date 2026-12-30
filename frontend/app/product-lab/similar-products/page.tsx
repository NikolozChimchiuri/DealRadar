import { HubPageShell } from "@/components/hub-ui/HubPageShell";

const SUB_LINKS = [

  { labelEn: "Product Lab", labelKa: "პროდუქტების ლაბორატორია", href: "/product-lab" },
  { labelEn: "Research", labelKa: "კვლევა", href: "/product-lab/research" },
  { labelEn: "Compare", labelKa: "შედარება", href: "/product-lab/compare" },
  { labelEn: "Specifications", labelKa: "მახასიათებლები", href: "/product-lab/specifications" },
  { labelEn: "Alternatives", labelKa: "ალტერნატივები", href: "/product-lab/alternatives" },
  { labelEn: "Similar Products", labelKa: "მსგავსი პროდუქტები", href: "/product-lab/similar-products" },
  { labelEn: "Product History", labelKa: "პროდუქტის ისტორია", href: "/product-lab/product-history" },
  { labelEn: "Product Value", labelKa: "ღირებულება", href: "/product-lab/product-value" },
  { labelEn: "Price Score", labelKa: "ფასის შეფასება", href: "/product-lab/price-score" },
  { labelEn: "Research Library", labelKa: "კვლევების ბიბლიოთეკა", href: "/product-lab/research-library" },
];

export default function Page() {
  return (
    <HubPageShell
      sectionEn="Product Lab"
      sectionKa="პროდუქტების ლაბორატორია"
      titleEn="Product Lab: similar-products"
      titleKa="Product Lab: similar-products"
      descriptionEn="Deep-dive into product specifications, alternatives, and price scores."
      descriptionKa="შეისწავლე პროდუქტის მახასიათებლები, ალტერნატივები და ფასის შეფასება."
      subLinks={SUB_LINKS}
    />
  );
}
