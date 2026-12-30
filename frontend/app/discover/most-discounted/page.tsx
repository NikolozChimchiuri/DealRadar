import { HubPageShell } from "@/components/hub-ui/HubPageShell";

const SUB_LINKS = [

  { labelEn: "Overview", labelKa: "მიმოხილვა", href: "/discover" },
  { labelEn: "New Arrivals", labelKa: "ახალი პროდუქტები", href: "/discover/new-arrivals" },
  { labelEn: "Popular", labelKa: "პოპულარული", href: "/discover/popular" },
  { labelEn: "Most Viewed", labelKa: "ყველაზე ნახვადი", href: "/discover/most-viewed" },
  { labelEn: "Most Tracked", labelKa: "ხშირად მონიტორინგში", href: "/discover/most-tracked" },
  { labelEn: "Most Discounted", labelKa: "ყველაზე ფასდაკლებული", href: "/discover/most-discounted" },
  { labelEn: "Editor Picks", labelKa: "რედაქტორის რჩევა", href: "/discover/editor-picks" },
  { labelEn: "Hidden Gems", labelKa: "ფარული აღმოჩენები", href: "/discover/hidden-gems" },
  { labelEn: "Seasonal", labelKa: "სეზონური", href: "/discover/seasonal" },
  { labelEn: "Collections", labelKa: "კოლექციები", href: "/discover/collections" },
  { labelEn: "Technology", labelKa: "ტექნოლოგიები", href: "/discover/technology" },
  { labelEn: "Home", labelKa: "სახლი", href: "/discover/home" },
  { labelEn: "Fashion", labelKa: "მოდა", href: "/discover/fashion" },
  { labelEn: "Electronics", labelKa: "ელექტრონიკა", href: "/discover/electronics" },
  { labelEn: "Gaming", labelKa: "გეიმინგი", href: "/discover/gaming" },
];

export default function Page() {
  return (
    <HubPageShell
      sectionEn="Shopping Discovery"
      sectionKa="პროდუქტების აღმოჩენა"
      titleEn="Discover: most-discounted"
      titleKa="აღმოჩენა: most-discounted"
      descriptionEn="Browse and filter curated DealRadar products by category and discount criteria."
      descriptionKa="დაათვალიერე და გაფილტრე DealRadar-ის პროდუქტები კატეგორიისა და ფასდაკლების მიხედვით."
      subLinks={SUB_LINKS}
    />
  );
}
