import { HubPageShell } from "@/components/hub-ui/HubPageShell";

export default function Page() {
  return (
    <HubPageShell
      sectionEn="Notifications"
      sectionKa="შეტყობინებები"
      titleEn="Notifications"
      titleKa="შეტყობინებები"
      descriptionEn="Stay updated with price drops and account activity."
      descriptionKa="მიიღე შეტყობინებები ფასის კლებასა და აქტივობებზე."
      primaryActionEn="Dashboard"
      primaryActionKa="დეშბორდი"
      primaryActionHref="/dashboard"
    />
  );
}
