import { HubPageShell } from "@/components/hub-ui/HubPageShell";

export default function Page() {
  return (
    <HubPageShell
      sectionEn="Analytics"
      sectionKa="ანალიტიკა"
      titleEn="Analytics"
      titleKa="ანალიტიკა"
      descriptionEn="Compare store performance, volatility, and discount quality."
      descriptionKa="შეადარე მაღაზიები, ფასების რყევა და ფასდაკლებების ხარისხი."
      primaryActionEn="Dashboard"
      primaryActionKa="დეშბორდი"
      primaryActionHref="/dashboard"
    />
  );
}
