import { HubPageShell } from "@/components/hub-ui/HubPageShell";

const SUB_LINKS = [

  { labelEn: "Stores Hub", labelKa: "მაღაზიების ცენტრი", href: "/stores-hub" },
  { labelEn: "All Stores", labelKa: "ყველა მაღაზია", href: "/stores-hub/all" },
  { labelEn: "Featured", labelKa: "რჩეული", href: "/stores-hub/featured" },
  { labelEn: "New Stores", labelKa: "ახალი", href: "/stores-hub/new" },
  { labelEn: "Verified", labelKa: "დადასტურებული", href: "/stores-hub/verified" },
  { labelEn: "Comparison", labelKa: "შედარება", href: "/stores-hub/comparison" },
  { labelEn: "Rankings", labelKa: "რეიტინგები", href: "/stores-hub/rankings" },
  { labelEn: "Locations", labelKa: "ლოკაციები", href: "/stores-hub/locations" },
  { labelEn: "Categories", labelKa: "კატეგორიები", href: "/stores-hub/categories" },
  { labelEn: "Price Leaders", labelKa: "ფასების ლიდერები", href: "/stores-hub/price-leaders" },
];

export default function Page() {
  return (
    <HubPageShell
      sectionEn="Store Ecosystem"
      sectionKa="მაღაზიების ეკოსისტემა"
      titleEn="Stores Hub: price-leaders"
      titleKa="მაღაზიები: price-leaders"
      descriptionEn="Compare store catalogs, verified rankings, and pricing leadership."
      descriptionKa="შეადარე მაღაზიების კატალოგები, რეიტინგები და ფასების პოლიტიკა."
      subLinks={SUB_LINKS}
    />
  );
}
