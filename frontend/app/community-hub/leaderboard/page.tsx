import { HubPageShell } from "@/components/hub-ui/HubPageShell";

const SUB_LINKS = [

  { labelEn: "Community Hub", labelKa: "საზოგადოების ცენტრი", href: "/community-hub" },
  { labelEn: "Feed", labelKa: "არხი", href: "/community-hub/feed" },
  { labelEn: "Trending", labelKa: "პოპულარული", href: "/community-hub/trending" },
  { labelEn: "Topics", labelKa: "თემები", href: "/community-hub/topics" },
  { labelEn: "Questions", labelKa: "კითხვები", href: "/community-hub/questions" },
  { labelEn: "Guides", labelKa: "გზამკვლევები", href: "/community-hub/guides" },
  { labelEn: "Events", labelKa: "ღონისძიებები", href: "/community-hub/events" },
  { labelEn: "Leaderboard", labelKa: "რეიტინგი", href: "/community-hub/leaderboard" },
  { labelEn: "My Posts", labelKa: "ჩემი პოსტები", href: "/community-hub/my-posts" },
  { labelEn: "Saved Posts", labelKa: "შენახული პოსტები", href: "/community-hub/saved-posts" },
];

export default function Page() {
  return (
    <HubPageShell
      sectionEn="Community Expansion"
      sectionKa="საზოგადოების ცენტრი"
      titleEn="Community: leaderboard"
      titleKa="საზოგადოება: leaderboard"
      descriptionEn="Share deals, guides, Q&A discussions, and discover top contributors."
      descriptionKa="გააზიარე შეთავაზებები, გზამკვლევები და კითხვები საზოგადოებასთან ერთად."
      subLinks={SUB_LINKS}
    />
  );
}
