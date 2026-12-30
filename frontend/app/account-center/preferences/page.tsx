import { HubPageShell } from "@/components/hub-ui/HubPageShell";

const SUB_LINKS = [

  { labelEn: "Account Center", labelKa: "ანგარიშის ცენტრი", href: "/account-center" },
  { labelEn: "Overview", labelKa: "მიმოხილვა", href: "/account-center/overview" },
  { labelEn: "Activity", labelKa: "აქტივობა", href: "/account-center/activity" },
  { labelEn: "Security", labelKa: "უსაფრთხოება", href: "/account-center/security" },
  { labelEn: "Sessions", labelKa: "სესიები", href: "/account-center/sessions" },
  { labelEn: "Devices", labelKa: "მოწყობილობები", href: "/account-center/devices" },
  { labelEn: "Privacy", labelKa: "კონფიდენციალურობა", href: "/account-center/privacy" },
  { labelEn: "Data", labelKa: "მონაცემები", href: "/account-center/data" },
  { labelEn: "Preferences", labelKa: "პარამეტრები", href: "/account-center/preferences" },
];

export default function Page() {
  return (
    <HubPageShell
      sectionEn="Account Experience"
      sectionKa="ანგარიშის ცენტრი"
      titleEn="Account: preferences"
      titleKa="ანგარიში: preferences"
      descriptionEn="Manage active sessions, devices, security history, and privacy."
      descriptionKa="მართე აქტიური სესიები, მოწყობილობები, უსაფრთხოება და კონფიდენციალურობა."
      subLinks={SUB_LINKS}
    />
  );
}
