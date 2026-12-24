
import type { ComponentType } from "react";

import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";

import PreRegistration from "./components/sections/phases/PreRegistration";

import {
  usePhaseConfig,
  type HackathonPhase,
} from "./configs/phase-config";

const phaseComponents: Partial<
  Record<HackathonPhase, ComponentType>
> = {
  "pre-registration": PreRegistration,
};

const App = () => {
  const { activePhase, loading } = usePhaseConfig();

  const ActivePhasePage = phaseComponents[activePhase];

  return (
    <>
      <Navbar />

      <main>
        {loading ? (
          <div className="section-pad shell text-center">
            <p>Loading WitchHunt...</p>
          </div>
        ) : ActivePhasePage ? (
          <ActivePhasePage />
        ) : (
          <div className="section-pad shell text-center">
            <h2 className="text-2xl font-bold">
              This phase is not available yet.
            </h2>
            <p className="mt-3 text-muted-foreground">
              Please check back soon!
            </p>
          </div>
        )}
      </main>

      <Footer />
    </>
  );
};

export default App;
