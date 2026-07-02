import { Hero } from "@/components/2.sections/hero";
import { SectionOffre } from "@/components/2.sections/sectionOffre";
import { SectionSchedule } from "@/components/2.sections/sectionSchedule";
import { SectionPlayers } from "@/components/2.sections/sectionPlayers";
import { SectionReviews } from "@/components/2.sections/sectionReviews";
import { SectionBaseball } from "@/components/2.sections/sectionBaseball";
import { SectionCommunity } from "@/components/2.sections/sectionCommunity";
import { SectionClub } from "@/components/2.sections/sectionClub";
import { Footer } from "@/components/2.sections/footer";
import { CtaBar } from "@/components/1.custom/CTABar";

const Page = () => {
  return (
    <main>
      <CtaBar />
      <Hero />
      <SectionBaseball />
      <SectionOffre />
      <SectionSchedule />
      <SectionPlayers />
      <SectionReviews />
      <SectionCommunity />
      <SectionClub />
      <Footer />
    </main>
  );
};

export default Page;
