import AuroraBackground from './components/AuroraBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Education from './components/Education';

function App() {
  return (
    <>
      <AuroraBackground />
      
      <main>
        <Navbar />
        <Hero />
        <Education/>
        <Skills />
        <Projects />
        <Contact />
        <Footer />
      </main>

    </>
  );
}

export default App;