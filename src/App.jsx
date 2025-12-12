import React, { useState, useEffect } from "react";
import { Navbar } from "./components/Navbar";
import { About } from "./pages/About";
import { Contact } from "./pages/Contact";
import { Experience } from "./pages/Experience";
import { Home } from "./pages/home";
import { Projects } from "./pages/Projects";
import { Skills } from "./pages/Skills";
import { Loader } from "./components/Loader";

import { HomeParticles } from "./pages/home/HomeParticles";

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <div className="App">
      {loading && <Loader onComplete={() => setLoading(false)} />}
      {!loading && (
        <>
          <HomeParticles />
          <Navbar>
            <Home />
            <About />
            <Experience />
            <Projects />
            <Skills />
            <Contact />
          </Navbar>
        </>
      )}
    </div>
  );
}

export default App;
