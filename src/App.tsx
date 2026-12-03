import Navbar from './components/ui/Navbar';
import Hero from './components/sections/Hero';
import Work from './components/sections/Work';
import Experience from './components/sections/Experience';
import Skills from './components/sections/Skills';
import About from './components/sections/About';
import PlaygroundDock from './components/ui/PlaygroundDock';
import Contact from './components/sections/Contact';

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Work />
        <Experience />
        <Skills />
        <About />
        <PlaygroundDock />
      </main>
      <Contact />
    </>
  );
}
