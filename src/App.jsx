import { useState } from "react";
import { BrowserRouter } from "react-router-dom";
import SmoothScroll from "./components/layout/SmoothScroll";
import Preloader from "./components/layout/Preloader";
import CustomCursor from "./components/layout/CustomCursor";
import ScrollProgress from "./components/layout/ScrollProgress";
import WarpCore from "./components/layout/WarpCore";
import WarpField from "./components/layout/WarpField";
import AmbientField from "./components/layout/AmbientField";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import Games from "./components/sections/Games";
import Studio from "./components/sections/Studio";
import Roadmap from "./components/sections/Roadmap";
import Connect from "./components/sections/Connect";
import { StarsCanvas } from "./components/canvas";

const App = () => {
  const [ready, setReady] = useState(false);

  return (
    <BrowserRouter>
      <Preloader onDone={() => setReady(true)} />
      <SmoothScroll>
        <div className={`noise relative min-h-screen transition-opacity duration-500 ${ready ? "opacity-100" : "opacity-0"}`}>
          <CustomCursor />
          <ScrollProgress />
          <AmbientField />
          <StarsCanvas />
          <WarpField />
          <WarpCore />
          
          <main className="relative z-[1]">
            <Hero />
            <Games />
            <Studio />
            <Roadmap />
            <Connect />
            <Footer />
          </main>

          <Navbar />
        </div>
      </SmoothScroll>
    </BrowserRouter>
  );
};

export default App;
