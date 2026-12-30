import { HubPageShell } from "@/components/hub-ui/HubPageShell";

const SUB_LINKS = [

  { labelEn: "Overview", labelKa: "მიმოხილვა", href: "/smart-shopping" },
  { labelEn: "Planner", labelKa: "დამგეგმავი", href: "/smart-shopping/planner" },
  { labelEn: "Budget", labelKa: "ბიუჯეტი", href: "/smart-shopping/budget" },
  { labelEn: "Lists", labelKa: "სიები", href: "/smart-shopping/lists" },
  { labelEn: "Create List", labelKa: "სიის შექმნა", href: "/smart-shopping/lists/create" },
  { labelEn: "Gift Planner", labelKa: "საჩუქრების გეგმა", href: "/smart-shopping/gift-planner" },
  { labelEn: "Occasion Planner", labelKa: "ღონისძიებების გეგმა", href: "/smart-shopping/occasion-planner" },
  { labelEn: "Shopping History", labelKa: "შესყიდვების ისტორია", href: "/smart-shopping/shopping-history" },
  { labelEn: "Purchase Planner", labelKa: "შესყიდვის გეგმა", href: "/smart-shopping/purchase-planner" },
  { labelEn: "Decision Helper", labelKa: "გადაწყვეტილების დამხმარე", href: "/smart-shopping/decision-helper" },
];

export default function Page() {
  return (
    <HubPageShell
      sectionEn="Smart Shopping"
      sectionKa="ჭკვიანი შესყიდვები"
      titleEn="Smart Shopping: purchase-planner"
      titleKa="ჭკვიანი შესყიდვები: purchase-planner"
      descriptionEn="Organize your upcoming purchases, budgets, gift lists, and priorities."
      descriptionKa="დააორგანიზე შენი შესყიდვები, ბიუჯეტი, საჩუქრები და პრიორიტეტები."
      subLinks={SUB_LINKS}
    />
  );
}
