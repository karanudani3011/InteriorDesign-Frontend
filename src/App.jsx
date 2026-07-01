import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Philosophy from './components/Philosophy';
import Services from './components/Services';
import Process from './components/Process';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './index.css';

function App() {
  return (
    <div className="relative bg-brand-bg overflow-x-hidden">
      {/* Animated noise grain overlay — runs across the entire site */}
      <div className="noise-overlay" aria-hidden="true" />

      {/* Custom cursor — only visible on desktop */}
      <CustomCursor />

      {/* ── Navigation ───────────────────────── */}
      <Navbar />

      {/* ── Main Content ─────────────────────── */}
      <main>
        {/* 1. Hero — asymmetric editorial layout */}
        <Hero />

        {/* 2. Featured Projects — masonry grid with hover effects */}
        <Projects />

        {/* 3. Philosophy — split layout, scroll-triggered word reveals */}
        <Philosophy />

        {/* 4. Services — numbered list with expand-on-click accordions */}
        <Services />

        {/* 5. Process Timeline — scroll-driven vertical timeline */}
        <Process />

        {/* 6. Testimonials — auto-advancing editorial quote carousel */}
        <Testimonials />

        {/* 7. Contact — full-bleed dark section with floating label form */}
        <Contact />
      </main>

      {/* ── Footer ───────────────────────────── */}
      <Footer />
    </div>
  );
}

export default App;
