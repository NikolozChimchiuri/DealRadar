import { HubPageShell } from "@/components/hub-ui/HubPageShell";

export default function Page() {
  return (
    <HubPageShell
      sectionEn="Tracking"
      sectionKa="მონიტორინგი"
      titleEn="Tracking"
      titleKa="მონიტორინგი"
      descriptionEn="Monitor live price changes for the products you follow."
      descriptionKa="თვალი ადევნე არჩეული პროდუქტების ფასების ცვლილებას."
      primaryActionEn="Dashboard"
      primaryActionKa="დეშბორდი"
      primaryActionHref="/dashboard"
    />
  );
}
