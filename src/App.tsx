import { Footer } from "./components/layout/Footer";
import { Navbar } from "./components/layout/Navbar";
import { Faqs } from "./components/sections/Faqs";
import { Roadmap } from "./components/sections/Roadmap";
import { isPastEditions } from "./lib/href";
import { PastEditionsPage } from "./pages/PastEditionsPage";

const App = () => {
	return (
		<>
			<Navbar />
			<main>
				{isPastEditions ? (
					<PastEditionsPage />
				) : (
					<>
						<Roadmap />
						<Faqs />
					</>
				)}
			</main>
			<Footer />
		</>
	);
};

export default App;
