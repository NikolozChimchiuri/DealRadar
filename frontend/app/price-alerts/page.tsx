import { HubPageShell } from "@/components/hub-ui/HubPageShell";

export default function Page() {
  return (
    <HubPageShell
      sectionEn="Price Alerts"
      sectionKa="ფასის შეტყობინებები"
      titleEn="Price Alerts"
      titleKa="ფასის შეტყობინებები"
      descriptionEn="Set target prices and manage drop notifications."
      descriptionKa="დააყენე სამიზნე ფასები და მართე ფასდაკლების შეტყობინებები."
      primaryActionEn="Dashboard"
      primaryActionKa="დეშბორდი"
      primaryActionHref="/dashboard"
    />
  );
}
