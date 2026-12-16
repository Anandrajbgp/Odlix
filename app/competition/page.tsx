import { Hero } from "@/components/sections/competition/hero";
import { Stats } from "@/components/sections/competition/stats";
import { MockTestLibrary } from "@/components/sections/competition/mock-test-library";
import { AiGuidance } from "@/components/sections/competition/ai-guidance";
import { Pricing } from "@/components/sections/competition/pricing";
import { SuccessStories } from "@/components/sections/competition/success-stories";
import { SectionDivider } from "@/components/shared/section-divider";

export default function CompetitionPage() {
  return (
    <div className="bg-transparent min-h-screen transition-colors duration-300">
      <Hero />
      <SectionDivider />
      <MockTestLibrary />
      <SectionDivider />
      <Stats />
      <SectionDivider />
      <AiGuidance />
      <SectionDivider />
      <Pricing />
      <SectionDivider />
      <SuccessStories />
    </div>
  );
}
