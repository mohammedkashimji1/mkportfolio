import { GlassHero } from "@/components/glass-hero";
import { AboutSection } from "@/components/about-section";
import { WorkSection } from "@/components/work-section";

export default function Home() {
  return (
    <main className="min-h-screen bg-paper text-ink">
      <GlassHero />
      <AboutSection />
      <WorkSection />
    </main>
  );
}