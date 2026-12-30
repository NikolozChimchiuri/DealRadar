import { HubPageShell } from "@/components/hub-ui/HubPageShell";

export default function Page() {
  return (
    <HubPageShell
      sectionEn="Profile"
      sectionKa="პროფილი"
      titleEn="Profile"
      titleKa="პროფილი"
      descriptionEn="Manage your personal account details and preferences."
      descriptionKa="მართე შენი პირადი ანგარიშის მონაცემები და პარამეტრები."
      primaryActionEn="Dashboard"
      primaryActionKa="დეშბორდი"
      primaryActionHref="/dashboard"
    />
  );
}
