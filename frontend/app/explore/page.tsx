import { HubPageShell } from "@/components/hub-ui/HubPageShell";

export default function Page() {
  return (
    <HubPageShell
      sectionEn="Explore"
      sectionKa="აღმოჩენა"
      titleEn="Explore"
      titleKa="აღმოჩენა"
      descriptionEn="Discover tracked products, categories, and trending offers."
      descriptionKa="აღმოაჩინე თვალყურნადევნი პროდუქტები, კატეგორიები და აქტუალური შეთავაზებები."
      primaryActionEn="Dashboard"
      primaryActionKa="დეშბორდი"
      primaryActionHref="/dashboard"
    />
  );
}
