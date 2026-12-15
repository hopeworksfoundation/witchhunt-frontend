import { Footer } from "./components/layout/Footer";
import { Navbar } from "./components/layout/Navbar";
import { Faqs } from "./components/sections/Faqs";
import { Roadmap } from "./components/sections/Roadmap";

const App = () => {
	return (
		<>
			<Navbar />
			<main>
				<Roadmap />
				<Faqs />
			</main>
			<Footer />
		</>
	);
};

export default App;
