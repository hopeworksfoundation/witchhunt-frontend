import { Footer } from "./components/layout/Footer";
import { Navbar } from "./components/layout/Navbar";
import { Faqs } from "./components/sections/Faqs";
import { PastEditions } from "./components/sections/PastEditions";

const App = () => {
	return (
		<>
			<Navbar />
			<main>
				<PastEditions />
				<Faqs />
			</main>
			<Footer />
		</>
	);
};

export default App;
