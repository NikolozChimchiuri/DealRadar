import { HubPageShell } from "@/components/hub-ui/HubPageShell";

export default function Page() {
  return (
    <HubPageShell
      sectionEn="Settings"
      sectionKa="პარამეტრები"
      titleEn="Settings"
      titleKa="პარამეტრები"
      descriptionEn="Configure language, alerts, and workspace preferences."
      descriptionKa="მართე ენის, შეტყობინებებისა და სივრცის პარამეტრები."
      primaryActionEn="Dashboard"
      primaryActionKa="დეშბორდი"
      primaryActionHref="/dashboard"
    />
  );
}
