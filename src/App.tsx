import { Footer } from "./Components/layout/Footer";
import { Navbar } from "./Components/layout/Navbar";
import { About } from "./Components/sections/About";
import { Contact } from "./Components/sections/Contact";
import { Hero } from "./Components/sections/Hero";
import { Projects } from "./Components/sections/Projects";
import { Skills } from "./Components/sections/Skills";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

export default App;