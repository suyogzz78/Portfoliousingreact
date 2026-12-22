import { MotionConfig } from "framer-motion";
import WebCanvas from "./components/WebCanvas";
import { Navbar, Reticle, ScrollThread } from "./components/Chrome";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Journey from "./sections/Journey";
import Contact from "./sections/Contact";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded focus:bg-silk focus:px-4 focus:py-2 focus:text-navy-950">Skip to content</a>
      <Navbar />
      <ScrollThread />
      <main className="overflow-x-clip">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Journey />
        <Contact />
      </main>
      <WebCanvas />
      <Reticle />
    </MotionConfig>
  );
}
