import NavbarSection from "./components/Navbar";
import HeroSection from "./components/Herosection";
import Statistics from "./components/Statistics";
import "./App.css";
import CampusSection from "./components/CampusSection";
import LoveSection from "./components/LoveSection";
import Contact from "./components/Contact";

const App = () => (
  <div className="app">
    <NavbarSection />
    <HeroSection />
    <Statistics />
    <CampusSection />
    <LoveSection />
    <Contact />
  </div>
);

export default App;
