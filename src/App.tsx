import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Story from "./components/Story";
import Technology from "./components/Technology";
import Market from "./components/Market";
import Roadmap from "./components/Roadmap";
import Team from "./components/Team";
import Invest from "./components/Invest";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Story />
        <Technology />
        <Market />
        <Roadmap />
        <Team />
        <Invest />
      </main>
      <Footer />
    </>
  );
}
