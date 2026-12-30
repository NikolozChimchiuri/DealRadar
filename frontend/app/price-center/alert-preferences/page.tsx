import { HubPageShell } from "@/components/hub-ui/HubPageShell";

const SUB_LINKS = [

  { labelEn: "Price Center", labelKa: "ფასების ცენტრი", href: "/price-center" },
  { labelEn: "Overview", labelKa: "მიმოხილვა", href: "/price-center/overview" },
  { labelEn: "Monitoring", labelKa: "მონიტორინგი", href: "/price-center/monitoring" },
  { labelEn: "Targets", labelKa: "სამიზნე ფასები", href: "/price-center/targets" },
  { labelEn: "Create Target", labelKa: "სამიზნეს შექმნა", href: "/price-center/targets/create" },
  { labelEn: "History", labelKa: "ისტორია", href: "/price-center/history" },
  { labelEn: "Changes", labelKa: "ცვლილებები", href: "/price-center/changes" },
  { labelEn: "Calendar", labelKa: "კალენდარი", href: "/price-center/calendar" },
  { labelEn: "Alerts", labelKa: "შეტყობინებები", href: "/price-center/alerts" },
  { labelEn: "Alert History", labelKa: "შეტყობინებების ისტორია", href: "/price-center/alert-history" },
  { labelEn: "Alert Preferences", labelKa: "პარამეტრები", href: "/price-center/alert-preferences" },
];

export default function Page() {
  return (
    <HubPageShell
      sectionEn="Price Control Center"
      sectionKa="ფასების მართვის ცენტრი"
      titleEn="Price Center: alert-preferences"
      titleKa="ფასების ცენტრი: alert-preferences"
      descriptionEn="Control price targets, monitoring calendars, and alert rules."
      descriptionKa="მართე სამიზნე ფასები, მონიტორინგის კალენდარი და შეტყობინებების წესები."
      subLinks={SUB_LINKS}
    />
  );
}
