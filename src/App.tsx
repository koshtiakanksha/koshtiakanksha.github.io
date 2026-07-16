import { EntryExperience } from "./components/EntryExperience";
import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Projects } from "./components/Projects";
import { Experience } from "./components/Experience";
import { Skills } from "./components/Skills";
import { Education } from "./components/Education";
import { Achievements } from "./components/Achievements";
import { Writing } from "./components/Writing";
import { Contact, Footer } from "./components/Contact";
import { PersonaChip } from "./components/PersonaChip";
import { BackToTop } from "./components/BackToTop";

export default function App() {
  return (
    <>
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-saffron-500 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ink-950"
      >
        Skip to content
      </a>

      <EntryExperience />
      <Nav />

      <main>
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Skills />
        <Education />
        <Achievements />
        <Writing />
        <Contact />
      </main>

      <Footer />
      <PersonaChip />
      <BackToTop />
    </>
  );
}
