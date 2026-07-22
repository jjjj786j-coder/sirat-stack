import { useEffect } from "react";
import Navbar from "../components/layout/Navbar";
import Projects from "../components/sections/Projects";
import CtaBand from "../components/sections/CtaBand";
import Footer from "../components/layout/Footer";
import { motion } from "framer-motion";
import { FolderGit2 } from "lucide-react";
import { transition } from "../lib/motion";

export default function ProjectsPage() {
  useEffect(() => {
    document.title = "Projects — Sirat Stack | Junaid & Haseeb";
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <div className="page-blue-glow-bg selection:bg-sky-500/30 selection:text-white">
      <Navbar />

      {/* Page Header / Hero */}
      <section className="relative overflow-hidden pt-32 pb-16 noise sm:pt-40 sm:pb-20">
        <div className="absolute inset-0 pointer-events-none opacity-40 [background-image:linear-gradient(to_right,rgba(56,189,248,0.1)_1px,transparent_1px),linear-gradient(to_bottom,rgba(56,189,248,0.1)_1px,transparent_1px)] [background-size:48px_48px]" />
        
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={transition.springSoft}
            className="mx-auto max-w-3xl text-center"
          >
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-widest text-sky-400 shadow-sm backdrop-blur-md">
              <FolderGit2 className="h-4 w-4 text-sky-400" />
              Featured Portfolio
            </div>
            
            <h1 className="font-display text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
              Selected projects & <span className="mark-lime">case studies</span>.
            </h1>
            
            <p className="mt-6 text-base leading-relaxed text-slate-300 sm:text-lg">
              Explore web applications, full-stack platforms, and security tools built with performance and elegance in mind.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Projects Section */}
      <Projects />

      {/* CTA */}
      <CtaBand />

      <Footer />
    </div>
  );
}
