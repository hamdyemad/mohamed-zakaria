import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Contact from "./components/Contact";

import { personal, about, skills, projects, experience, available } from "./data/portfolio";

export default function App() {
  return (
    <div className="scroll-smooth">
      <Navbar email={personal.email} />
      <main>
        <Hero data={personal} />
        <About data={about} />
        <Skills data={skills} />
        <Projects data={projects} />
        <Experience data={experience} />
        <Contact personal={personal} available={available} />
      </main>
    </div>
  );
}
