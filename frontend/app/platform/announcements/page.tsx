import { HubPageShell } from "@/components/hub-ui/HubPageShell";

const SUB_LINKS = [

  { labelEn: "Platform Hub", labelKa: "პლატფორმა", href: "/platform" },
  { labelEn: "Updates", labelKa: "განახლებები", href: "/platform/updates" },
  { labelEn: "Roadmap", labelKa: "გზამკვლევი", href: "/platform/roadmap" },
  { labelEn: "Announcements", labelKa: "განცხადებები", href: "/platform/announcements" },
  { labelEn: "Feedback", labelKa: "უკუკავშირი", href: "/platform/feedback" },
  { labelEn: "Changelog", labelKa: "ცვლილებები", href: "/platform/changelog" },
];

export default function Page() {
  return (
    <HubPageShell
      sectionEn="Platform Experience"
      sectionKa="პლატფორმის სიახლეები"
      titleEn="Platform: announcements"
      titleKa="პლატფორმა: announcements"
      descriptionEn="Follow DealRadar updates, roadmap milestones, and release notes."
      descriptionKa="თვალი ადევნე DealRadar-ის განახლებებს, Roadmap-ს და ცვლილებებს."
      subLinks={SUB_LINKS}
    />
  );
}
