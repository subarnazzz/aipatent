import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { FeatureSection, InfringementCard, PatentSearchCard, InvalidityCard } from "@/components/FeatureSection";
import { Statistics, WaitlistSection } from "@/components/CTA";
import { Footer } from "@/components/Footer";
import { brandConfig } from "@/app/config/brand";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-black font-sans selection:bg-white selection:text-black shrink-0">
      {/* Global Grid Background */}
      <div className="fixed inset-0 z-0 h-full w-full bg-black bg-[linear-gradient(to_right,#ffffff20_1px,transparent_1px),linear-gradient(to_bottom,#ffffff20_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      <div className="relative z-10">
        <Navbar />

        <main>
          <Hero />


          <div id="features" className="space-y-0">
            <FeatureSection
              badge={brandConfig.features[0].badge}
              title={brandConfig.features[0].title}
              description={brandConfig.features[0].description}
              visual={<InfringementCard />}
            />

            <FeatureSection
              badge={brandConfig.features[1].badge}
              title={brandConfig.features[1].title}
              description={brandConfig.features[1].description}
              visual={<PatentSearchCard />}
              reverse
            />

            <FeatureSection
              badge={brandConfig.features[2].badge}
              title={brandConfig.features[2].title}
              description={brandConfig.features[2].description}
              visual={<InvalidityCard />}
            />
          </div>


          <div id="statistics">
            <Statistics />
          </div>


          <WaitlistSection />
        </main>

        <Footer />
      </div>
    </div>
  );
}
