import { HubPageShell } from "@/components/hub-ui/HubPageShell";

const SUB_LINKS = [

  { labelEn: "Overview", labelKa: "მიმოხილვა", href: "/insights" },
  { labelEn: "Analytics Overview", labelKa: "ანალიტიკის მიმოხილვა", href: "/insights/overview" },
  { labelEn: "Price Movements", labelKa: "ფასების ცვლილება", href: "/insights/price-movements" },
  { labelEn: "Price Volatility", labelKa: "ფასების სტაბილურობა", href: "/insights/price-volatility" },
  { labelEn: "Market Overview", labelKa: "ბაზრის მიმოხილვა", href: "/insights/market-overview" },
  { labelEn: "Category Trends", labelKa: "კატეგორიის ტენდენციები", href: "/insights/category-trends" },
  { labelEn: "Store Performance", labelKa: "მაღაზიების შედეგი", href: "/insights/store-performance" },
  { labelEn: "Discount Quality", labelKa: "ფასდაკლების ხარისხი", href: "/insights/discount-quality" },
  { labelEn: "Historical Comparison", labelKa: "ისტორიული შედარება", href: "/insights/historical-comparison" },
  { labelEn: "Custom Reports", labelKa: "პირადი ანგარიშები", href: "/insights/custom-reports" },
  { labelEn: "Create Report", labelKa: "ანგარიშის შექმნა", href: "/insights/custom-reports/create" },
  { labelEn: "Saved Reports", labelKa: "შენახული ანგარიშები", href: "/insights/reports/saved" },
  { labelEn: "Report History", labelKa: "ანგარიშების ისტორია", href: "/insights/reports/history" },
];

export default function Page() {
  return (
    <HubPageShell
      sectionEn="DealRadar Intelligence"
      sectionKa="ანალიტიკის ცენტრი"
      titleEn="Insights: historical-comparison"
      titleKa="ანალიტიკა: historical-comparison"
      descriptionEn="Analyze real price movements, category trends, and discount quality."
      descriptionKa="გააანალიზე ფასების მოძრაობა, კატეგორიის ტენდენციები და ფასდაკლების ხარისხი."
      subLinks={SUB_LINKS}
    />
  );
}
