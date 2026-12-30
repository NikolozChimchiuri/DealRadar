import { HubPageShell } from "@/components/hub-ui/HubPageShell";

const SUB_LINKS = [

  { labelEn: "Workspace", labelKa: "პირადი სივრცე", href: "/workspace" },
  { labelEn: "Overview", labelKa: "მიმოხილვა", href: "/workspace/overview" },
  { labelEn: "Favorites", labelKa: "რჩეულები", href: "/workspace/favorites" },
  { labelEn: "Collections", labelKa: "კოლექციები", href: "/workspace/collections" },
  { labelEn: "Recently Viewed", labelKa: "ბოლო ნახული", href: "/workspace/recently-viewed" },
  { labelEn: "Saved Items", labelKa: "შენახული", href: "/workspace/saved-items" },
  { labelEn: "Personal Notes", labelKa: "ჩანაწერები", href: "/workspace/personal-notes" },
  { labelEn: "Reminders", labelKa: "შეხსენებები", href: "/workspace/reminders" },
  { labelEn: "Pinned Items", labelKa: "დაფიქსირებული", href: "/workspace/pinned-items" },
  { labelEn: "Preferences", labelKa: "პარამეტრები", href: "/workspace/preferences" },
];

export default function Page() {
  return (
    <HubPageShell
      sectionEn="Personal Workspace"
      sectionKa="პირადი სივრცე"
      titleEn="Workspace: recently-viewed"
      titleKa="პირადი სივრცე: recently-viewed"
      descriptionEn="Your personal space for favorites, notes, reminders, and saved items."
      descriptionKa="შენი პირადი სივრცე რჩეულების, ჩანაწერებისა და შეხსენებებისთვის."
      subLinks={SUB_LINKS}
    />
  );
}
