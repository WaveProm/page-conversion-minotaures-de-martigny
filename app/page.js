import { CtaBar } from "@/components/1.custom/CTABar";
import { Footer } from "@/components/2.sections/footer";
import { Hero } from "@/components/2.sections/hero";
import { SectionCommunity } from "@/components/2.sections/sectionCommunity";
import { SectionElite } from "@/components/2.sections/sectionElite";
import { SectionMission } from "@/components/2.sections/sectionMission";
import { SectionOffre } from "@/components/2.sections/sectionOffre";
import { SectionPlayers } from "@/components/2.sections/sectionPlayers";
//import { SectionReviews } from "@/components/2.sections/sectionReviews";
import SectionSchedule2 from "@/components/2.sections/sectionSchedule2";
import { SectionSponsoring } from "@/components/2.sections/sectionSponsoring";

const Page = () => {
  return (
    <main>
      <CtaBar />
      <Hero />
      <SectionMission />
      <SectionElite />
      <SectionOffre />
      <SectionPlayers />
      <SectionSchedule2 />
      <SectionCommunity />
      <SectionSponsoring />
      {/**<SectionReviews /> */}
      <Footer />
    </main>
  );
};

export default Page;
