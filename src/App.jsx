import AmbientBackground from './components/AmbientBackground';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Services from './components/Services';
import Footer from './components/Footer';
import ThemeSwitcher from './components/ThemeSwitcher';
import CustomCursor from './components/CustomCursor';
import { useScrollReveal } from './hooks/useScrollReveal';

export default function App() {
  useScrollReveal();

  return (
    <>
      <CustomCursor />
      <AmbientBackground />
      <Header />
      <main>
        <Hero />
        <About />
        <Projects />
        <Services />
      </main>
      <Footer />
      <ThemeSwitcher />
    </>
  );
}
