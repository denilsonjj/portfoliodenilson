import { FloatingWhatsApp } from "@/components/home/FloatingWhatsApp";
import { CaseStudiesSection } from "@/components/sections/CaseStudiesSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { FooterSection } from "@/components/sections/FooterSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { NavbarSection } from "@/components/sections/NavbarSection";
import { PainPointsSection } from "@/components/sections/PainPointsSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ReachSection } from "@/components/sections/ReachSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { SeoHead } from "@/components/seo/SeoHead";
import { siteContent } from "@/data/siteContent";

export const homeSeo = { title: siteContent.seo.title, description: siteContent.seo.description };

const Index = () => (
  <div className="min-h-screen overflow-x-clip bg-[#06080d] text-white">
    <SeoHead {...homeSeo} />
    <NavbarSection />

    <main id="main-content" tabIndex={-1} className="outline-none">
      <HeroSection />
      <PainPointsSection />
      <CaseStudiesSection />
      <ReachSection />
      <ServicesSection />
      <ProcessSection />
      <FaqSection />
      <FinalCtaSection />
    </main>

    <FooterSection />
    <FloatingWhatsApp />
  </div>
);

export default Index;
