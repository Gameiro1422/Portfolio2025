import AuroraBackground from './components/AuroraBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';


function App() {
  return (
    <>
      <AuroraBackground />
      
      <main>
        <Navbar />
        <Hero />
        <Skills />
        <Projects />
        <Contact />
      </main>
      
      <footer>
        <p style={{textAlign: 'center', padding: '2rem', color: 'var(--muted)'}}>
          © 2025 Desenvolvido com React & Vite
        </p>
      </footer>
    </>
  );
}

export default App;