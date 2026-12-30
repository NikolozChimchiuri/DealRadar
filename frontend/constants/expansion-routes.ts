import { HubRouteItem } from "@/types/expansion";

export const EXPANSION_ROUTES: HubRouteItem[] = [
  { path: "/discover", titleEn: "Discover", titleKa: "აღმოჩენა", descEn: "Browse products and active discounts.", descKa: "დაათვალიერე პროდუქტები და ფასდაკლებები.", category: "Discovery" },
  { path: "/smart-shopping", titleEn: "Smart Shopping", titleKa: "ჭკვიანი შესყიდვები", descEn: "Plan your lists and manage your budget.", descKa: "დაგეგმე სიები და მართე ბიუჯეტი.", category: "Shopping" },
  { path: "/insights", titleEn: "Insights", titleKa: "ანალიტიკა", descEn: "Track price trends and discount quality.", descKa: "ნახე ფასების ტენდენციები და ანალიზი.", category: "Analytics" },
  { path: "/price-center", titleEn: "Price Center", titleKa: "ფასების ცენტრი", descEn: "Set target prices and manage alerts.", descKa: "დააყენე სამიზნე ფასები და შეტყობინებები.", category: "Pricing" },
  { path: "/stores-hub", titleEn: "Stores", titleKa: "მაღაზიები", descEn: "Compare stores and price leaders.", descKa: "შეადარე მაღაზიები და ფასები.", category: "Stores" },
  { path: "/workspace", titleEn: "Workspace", titleKa: "პირადი სივრცე", descEn: "Your saved items, notes, and reminders.", descKa: "შენახული ნივთები, ჩანაწერები და შეხსენებები.", category: "Workspace" },
];
