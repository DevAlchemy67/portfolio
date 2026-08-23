import { useEffect, useState } from 'react';
import Background from './components/Background';
import Nav from './components/Nav';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import GithubPanel from './components/GithubPanel';
import Journey from './components/Journey';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CommandPalette from './components/CommandPalette';
import BackToTop from './components/BackToTop';
import { navLinks } from './data/portfolio';
import { useActiveSection, useRevealOnScroll, useScrollProgress, useTheme } from './hooks';

export default function App() {
  const { theme, toggle } = useTheme();
  const active = useActiveSection(navLinks.map((l) => l.id));
  const progress = useScrollProgress();
  const [paletteOpen, setPaletteOpen] = useState(false);
  useRevealOnScroll();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-surface focus:px-4 focus:py-2 focus:text-sm"
      >
        Skip to content
      </a>

      <Background />

      <Nav
        theme={theme}
        onToggleTheme={toggle}
        active={active}
        progress={progress}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <GithubPanel />
        <Journey />
        <Contact />
      </main>

      <Footer />
      <BackToTop />
      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        theme={theme}
        onToggleTheme={toggle}
      />
    </>
  );
}
