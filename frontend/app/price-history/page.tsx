import { HubPageShell } from "@/components/hub-ui/HubPageShell";

export default function Page() {
  return (
    <HubPageShell
      sectionEn="Price History"
      sectionKa="ფასების ისტორია"
      titleEn="Price History"
      titleKa="ფასების ისტორია"
      descriptionEn="Review historical minimums, averages, and real price baselines."
      descriptionKa="ნახე ისტორიული მინიმალური, საშუალო და რეალური ფასები."
      primaryActionEn="Dashboard"
      primaryActionKa="დეშბორდი"
      primaryActionHref="/dashboard"
    />
  );
}
