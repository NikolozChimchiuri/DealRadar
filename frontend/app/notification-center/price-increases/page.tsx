import { HubPageShell } from "@/components/hub-ui/HubPageShell";

const SUB_LINKS = [

  { labelEn: "Notification Center", labelKa: "შეტყობინებები", href: "/notification-center" },
  { labelEn: "All Alerts", labelKa: "ყველა", href: "/notification-center/all" },
  { labelEn: "Price Drops", labelKa: "ფასის კლება", href: "/notification-center/price-drops" },
  { labelEn: "Price Increases", labelKa: "ფასის მატება", href: "/notification-center/price-increases" },
  { labelEn: "Products", labelKa: "პროდუქტები", href: "/notification-center/products" },
  { labelEn: "System", labelKa: "სისტემური", href: "/notification-center/system" },
  { labelEn: "Preferences", labelKa: "პარამეტრები", href: "/notification-center/preferences" },
  { labelEn: "Scheduled", labelKa: "დაგეგმილი", href: "/notification-center/scheduled" },
];

export default function Page() {
  return (
    <HubPageShell
      sectionEn="Notification Center"
      sectionKa="შეტყობინებების ცენტრი"
      titleEn="Notifications: price-increases"
      titleKa="შეტყობინებები: price-increases"
      descriptionEn="Manage price drops, increases, system alerts, and schedules."
      descriptionKa="მართე ფასის კლების, მატების და სისტემური შეტყობინებები."
      subLinks={SUB_LINKS}
    />
  );
}
