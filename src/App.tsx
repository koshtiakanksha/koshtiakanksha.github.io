import { About, Awards, Certifications, Contact, ExperienceSection, Hero, KindWords, Nav, Work } from "./components/Sections";

export function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <ExperienceSection />
        <Work />
        <Awards />
        <Certifications />
        <About />
        <KindWords />
        <Contact />
      </main>
    </>
  );
}
