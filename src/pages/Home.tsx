import { useEffect } from "react";
import Navbar from "../components/layout/Navbar";
import Hero from "../components/sections/Hero";
import About from "../components/sections/About";
import Principles from "../components/sections/Principles";
import Services from "../components/sections/Services";
import Experience from "../components/sections/Experience";
import Projects from "../components/sections/Projects";
import Contact from "../components/sections/Contact";
import CtaBand from "../components/sections/CtaBand";
import Footer from "../components/layout/Footer";
import StatsStrip from "../components/ui/StatsStrip";

export default function Home() {
  useEffect(() => {
    document.title = "Sirat Stack — Secure & Scalable Developer Solutions";
  }, []);

  return (
    <div className="min-h-screen selection:bg-brand-300/30 selection:text-ink">
      <div aria-hidden="true" className="home-bg-fixed">
        <img src="/hero-bg.jpg" alt="" />
        <div className="home-bg-tint" />
      </div>

      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <StatsStrip />
          <About />
          <Principles />
          <Services />
          <Experience />
          <Projects />
          <CtaBand />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}
