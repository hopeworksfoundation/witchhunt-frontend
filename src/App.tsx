
import type { ComponentType } from "react";

import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";

import PreRegistrationHero from "./components/sections/PreRegistrationHero";
import { Roadmap } from "./components/sections/Roadmap";
import { Faqs } from "./components/sections/Faqs";

import {
  usePhaseConfig,
  type HackathonPhase,
} from "./configs/phase-config";

const phaseComponents: Partial<
  Record<HackathonPhase, ComponentType>
> = {
  "pre-registration": PreRegistrationHero,
};

const App = () => {
  const { activePhase, loading } = usePhaseConfig();

  const ActiveHero = phaseComponents[activePhase];

  return (
    <>
      <Navbar />

      <main>
        {loading ? (
          <div className="section-pad shell text-center">
            <p>Loading WitchHunt...</p>
          </div>
        ) : ActiveHero ? (
          <>
            <ActiveHero />
            <Roadmap />
            <Faqs />
          </>
        ) : (
          <div className="section-pad shell text-center">
            <p>This phase is not available yet.</p>
          </div>
        )}
      </main>

      <Footer />
    </>
  );
};

export default App;
