import { useState } from "react";
import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { AboutSection } from "./components/AboutSection";
import { WhyChooseUsSection } from "./components/WhyChooseUsSection";
import { InsuranceCalculator } from "./components/InsuranceCalculator";
import { PricingSection } from "./components/PricingSection";
import { QuoteForm } from "./components/QuoteForm";
import { Footer } from "./components/Footer";
import { Wireframe } from "./components/Wireframe";
import { Toaster } from "./components/ui/sonner";
import { Button } from "./components/ui/button";
import { ClickabilityMap } from "./components/ClickabilityMap";

export default function App() {
  const [showWireframe, setShowWireframe] = useState(false);
  const [showClickabilityMap, setShowClickabilityMap] = useState(false);

  if (showClickabilityMap) {
    return <ClickabilityMap onClose={() => setShowClickabilityMap(false)} />;
  }

  if (showWireframe) {
    return (
      <div className="min-h-screen">
        <div className="fixed top-4 left-4 z-[60]">
          <Button 
            onClick={() => setShowWireframe(false)}
            variant="outline"
            className="bg-white/90 backdrop-blur-sm shadow-lg border-slate-300"
          >
            ��� Повернутися до сайту
          </Button>
        </div>
        <Wireframe />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="fixed top-20 right-4 z-[60] flex flex-col gap-2">
        <Button 
          onClick={() => setShowWireframe(true)}
          variant="outline"
          className="bg-white/90 backdrop-blur-sm text-xs shadow-lg border-slate-300"
        >
          📐 Wireframe
        </Button>
        <Button 
          onClick={() => setShowClickabilityMap(true)}
          variant="outline"
          className="bg-white/90 backdrop-blur-sm text-xs shadow-lg border-emerald-300 hover:border-emerald-500"
        >
          🗺️ Карта кліків
        </Button>
      </div>
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <WhyChooseUsSection />
        <InsuranceCalculator />
        <PricingSection />
        <QuoteForm />
      </main>
      <Footer />
      <Toaster />
    </div>
  );
}