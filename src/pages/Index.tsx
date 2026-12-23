import { SeoHead } from "@/components/seo/SeoHead";
import { FaqSection } from "@/components/sections/FaqSection";
import { CaseStudiesSection } from "@/components/sections/CaseStudiesSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { FooterSection } from "@/components/sections/FooterSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { HomeMethodologySection } from "@/components/sections/HomeMethodologySection";
import { NavbarSection } from "@/components/sections/NavbarSection";
import { PainPointsSection } from "@/components/sections/PainPointsSection";
import { ProofBarSection } from "@/components/sections/ProofBarSection";
import { SolutionsSection } from "@/components/sections/SolutionsSection";
import { TestimonialSection } from "@/components/sections/TestimonialSection";
import { siteContent } from "@/data/siteContent";

export const homeSeo = { title: siteContent.seo.title, description: siteContent.seo.description };

const Index = () => {
  return (
    <div className="min-h-screen overflow-x-hidden bg-[#06080d] text-white">
      <SeoHead {...homeSeo} />
      <NavbarSection />

      <main id="main-content">
        <HeroSection />
        <ProofBarSection />
        <PainPointsSection />
        <SolutionsSection />
        <CaseStudiesSection />
        <HomeMethodologySection />
        <TestimonialSection />
        <FaqSection />
        <FinalCtaSection />
      </main>

      <FooterSection />
    </div>
  );
};

export default Index;
