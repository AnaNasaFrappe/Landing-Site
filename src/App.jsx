import { MotionConfig } from "framer-motion";
import SmoothScroll from "./components/layout/SmoothScroll";
import ScrollProgress from "./components/layout/ScrollProgress";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import Games from "./components/sections/Games";
import Arcade from "./components/arcade/Arcade";
import Studio from "./components/sections/Studio";
import Roadmap from "./components/sections/Roadmap";
import Connect from "./components/sections/Connect";

const App = () => (
  <MotionConfig reducedMotion="user">
    <SmoothScroll>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div className="relative min-h-screen">
        <ScrollProgress />

        <main id="main" className="relative z-[1]">
          <Hero />
          <Games />
          <Arcade />
          <Studio />
          <Roadmap />
          <Connect />
        </main>
        <Footer />

        <Navbar />
      </div>
    </SmoothScroll>
  </MotionConfig>
);

export default App;
