import { useEffect } from 'react';
import { useTheme } from './hooks/useTheme';
import { Header, Footer } from './components/layout';
import { Hero, About, Projects, Experience, Skills, Certifications, Contact } from './components/sections';
import { SEO } from './components/SEO';

function FloatingBadge() {
  return (
    <div className="floating-badge floating-badge--tech" aria-label="Tech stack distribution">
      <span>65% Java Backend | 35% Frontend</span>
    </div>
  );
}

function CodingBadge() {
  return (
    <div className="floating-badge floating-badge--coding" aria-label="Coding approach">
      <span>⌨️ Human Coding + 🤖 AI-Assisted Coding</span>
    </div>
  );
}

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  return (
    <button
      className="btn btn--ghost btn--sm"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
    >
      {theme === 'light' ? '🌙' : '☀️'}
    </button>
  );
}

function SWRegister() {
  useEffect(() => {
    if ('serviceWorker' in navigator && import.meta.env.PROD) {
      navigator.serviceWorker.register('/sw.js')
        .then((reg) => console.log('SW registered:', reg.scope))
        .catch((err) => console.log('SW registration failed:', err));
    }
  }, []);
  return null;
}

function App() {
  return (
    <>
      <SEO />
      <SWRegister />
      <Header>
        <ThemeToggle />
      </Header>
      <main>
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Skills />
        <Certifications />
        <Contact />
      </main>
      <Footer />
      <FloatingBadge />
      <CodingBadge />
    </>
  );
}

export default App;