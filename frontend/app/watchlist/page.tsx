import { HubPageShell } from "@/components/hub-ui/HubPageShell";

export default function Page() {
  return (
    <HubPageShell
      sectionEn="Watchlist"
      sectionKa="რჩეულები"
      titleEn="Watchlist"
      titleKa="რჩეულები"
      descriptionEn="Your saved products organized in one calm list."
      descriptionKa="შენი შენახული პროდუქტები ერთ მოწესრიგებულ სიაში."
      primaryActionEn="Dashboard"
      primaryActionKa="დეშბორდი"
      primaryActionHref="/dashboard"
    />
  );
}
