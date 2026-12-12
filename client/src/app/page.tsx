import { FeaturesSection } from "@/components/marketing/features-section";
import { FinalCtaSection } from "@/components/marketing/final-cta-section";
import { HeroSection } from "@/components/marketing/hero-section";
import { InsightsSection } from "@/components/marketing/insights-section";
import { MarketingFooter } from "@/components/marketing/marketing-footer";
import { MarketingNavbar } from "@/components/marketing/marketing-navbar";
import { PricingSection } from "@/components/marketing/pricing-section";
import { WhyRmsSection } from "@/components/marketing/why-rms-section";

export default function Home() {
  return (
    <>
      <MarketingNavbar />
      <main>
        <HeroSection />
        <FeaturesSection />
        <InsightsSection />
        <PricingSection />
        <WhyRmsSection />
        <FinalCtaSection />
      </main>
      <MarketingFooter />
    </>
  );
}
