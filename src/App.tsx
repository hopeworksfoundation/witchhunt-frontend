import type { ComponentType } from "react";
import { Footer } from "./components/layout/Footer";
import { Navbar } from "./components/layout/Navbar";
import { Faqs } from "./components/sections/Faqs";
import PreRegistrationHero from "./components/sections/PreRegistrationHero";
import { Roadmap } from "./components/sections/Roadmap";
import { type HackathonPhase, usePhaseConfig } from "./configs/phase-config";
import { isPastEditions } from "./lib/href";
import { PastEditionsPage } from "./pages/PastEditionsPage";

const phaseComponents: Partial<Record<HackathonPhase, ComponentType>> = {
	"pre-registration": PreRegistrationHero,
};

const App = () => {
	const { activePhase, loading } = usePhaseConfig();

	const ActiveHero = phaseComponents[activePhase];

	return (
		<>
			<Navbar />

			<main>
				{isPastEditions ? (
					<PastEditionsPage />
				) : loading ? (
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
