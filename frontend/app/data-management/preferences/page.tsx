import { HubPageShell } from "@/components/hub-ui/HubPageShell";

const SUB_LINKS = [

  { labelEn: "Data Management", labelKa: "მონაცემების მართვა", href: "/data-management" },
  { labelEn: "Overview", labelKa: "მიმოხილვა", href: "/data-management/overview" },
  { labelEn: "Import", labelKa: "იმპორტი", href: "/data-management/import" },
  { labelEn: "Export", labelKa: "ექსპორტი", href: "/data-management/export" },
  { labelEn: "Backups", labelKa: "რეზერვი", href: "/data-management/backups" },
  { labelEn: "History", labelKa: "ისტორია", href: "/data-management/history" },
  { labelEn: "Cleanup", labelKa: "გასუფთავება", href: "/data-management/cleanup" },
  { labelEn: "Preferences", labelKa: "პარამეტრები", href: "/data-management/preferences" },
];

export default function Page() {
  return (
    <HubPageShell
      sectionEn="Data Management"
      sectionKa="მონაცემების მართვა"
      titleEn="Data Management: preferences"
      titleKa="მონაცემები: preferences"
      descriptionEn="Safely import, export, backup, and organize your DealRadar data."
      descriptionKa="უსაფრთხოდ დააიმპორტე, დააექსპორტე და დააორგანიზე შენი მონაცემები."
      subLinks={SUB_LINKS}
    />
  );
}
