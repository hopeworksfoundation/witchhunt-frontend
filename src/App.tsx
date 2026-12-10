import { Footer } from "./components/layout/Footer";
import { Navbar } from "./components/layout/Navbar";
import { Faqs } from "./components/sections/Faqs";

const App = () => {
	return (
		<>
			<Navbar />
			<main>
				<Faqs />
			</main>
			<Footer />
		</>
	);
};

export default App;
