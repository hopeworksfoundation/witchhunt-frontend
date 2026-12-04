import { Navbar } from "./components/layout/Navbar";
import { Faqs } from "./components/sections/Faqs";

const App = () => {
	return (
		<>
			<Navbar />
			<main>
				<Faqs />
			</main>
		</>
	);
};

export default App;
