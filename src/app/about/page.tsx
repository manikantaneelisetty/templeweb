import AboutTempleSection from "./components/AboutTempleSection";
import TempleHistorySection from "./components/TempleHistorySection";
import TempleArchitectureSection from "./components/TempleArchitectureSection";
import TempleTrustSection from "./components/TempleTrustSection";
import Footer from "@/components/layout/Footer";

export default function AboutPage() {
  return (
    <>
      <main className="w-full bg-surface pt-16">
        {/* Section 1: Hero - The Inner Sanctum (Previous UI) */}
        <AboutTempleSection />

        {/* Section 2: Founders & History (Previous UI) */}
        <TempleHistorySection />

        {/* Section 3: Sacred Architecture (Distinct UI) */}
        <TempleArchitectureSection />

        {/* Section 4: About Trust (Distinct UI) */}
        <TempleTrustSection />
      </main>
      <Footer />
    </>
  );
}