import { useEffect } from "react";
import Navbar from "../components/layout/Navbar";
import Services from "../components/sections/Services";
import Experience from "../components/sections/Experience";
import CtaBand from "../components/sections/CtaBand";
import Footer from "../components/layout/Footer";
import { motion } from "framer-motion";
import { Wrench, Braces, Workflow, ShieldCheck } from "lucide-react";
import { transition } from "../lib/motion";

export default function ServicesPage() {
  useEffect(() => {
    document.title = "Services — Sirat Stack | Junaid & Haseeb";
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
              <Wrench className="h-4 w-4 text-sky-400" />
              Specialized Services
            </div>
            
            <h1 className="font-display text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
              Engineering solutions for <span className="mark-lime">modern digital products</span>.
            </h1>
            
            <p className="mt-6 text-base leading-relaxed text-slate-300 sm:text-lg">
              From front-end craftsmanship to back-end security architecture, we build resilient systems designed to perform and scale.
            </p>
          </motion.div>

          {/* Quick Service Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...transition.springSoft, delay: 0.15 }}
            className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {[
              { icon: Braces, title: "Product Interfaces", desc: "React & TypeScript frontends crafted for speed and usability" },
              { icon: Workflow, title: "Enterprise Platforms", desc: "Laravel & Node APIs built for high throughput and reliability" },
              { icon: ShieldCheck, title: "Security Engineering", desc: "Application security audits, secure auth, and threat mitigation" },
            ].map((item, idx) => (
              <div
                key={idx}
                className="flex items-start gap-4 rounded-2xl border border-sky-500/20 bg-slate-900/60 p-5 shadow-sm backdrop-blur-sm transition-all hover:border-sky-400 hover:shadow-[0_0_20px_rgba(56,189,248,0.2)]"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-500/20 text-sky-400">
                  <item.icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-sm font-extrabold text-white">{item.title}</h3>
                  <p className="mt-1 text-xs text-slate-400 font-medium leading-5">{item.desc}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Main Services Section */}
      <Services />

      {/* Relevant Experience */}
      <Experience />

      {/* CTA */}
      <CtaBand />

      <Footer />
    </div>
  );
}
