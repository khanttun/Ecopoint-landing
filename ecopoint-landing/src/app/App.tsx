import { useEffect } from "react";
import { BrowserRouter as Router } from "react-router-dom";
import { Navbar } from "@/components/layout";
import {
  AboutSection,
  AchievementsSection,
  ContactSection,
  FutureVisionSection,
  HeroSection,
  ProblemSolutionSection,
  ProductOverviewSection,
  TeamSection,
  FooterSection,
} from "@/features/landing/sections";

function App() {
  useEffect(() => {
    if ("scrollBehavior" in document.documentElement.style) return;
    // Optional polyfill hook left for future enhancement when needed.
  }, []);

  return (
    <Router>
      <div className="flex min-h-screen flex-col bg-background text-foreground">
        <Navbar />
        <main className="flex-1 overflow-x-hidden">
          <HeroSection />
          <AboutSection />
          <ProblemSolutionSection />
          <ProductOverviewSection />
          <TeamSection />
          <FutureVisionSection />
          <ContactSection />
          <FooterSection />
        </main>
      </div>
    </Router>
  );
}

export default App;
