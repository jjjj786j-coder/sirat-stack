import { useEffect } from "react";
import Navbar from "../components/layout/Navbar";
import About from "../components/sections/About";
import Principles from "../components/sections/Principles";
import CtaBand from "../components/sections/CtaBand";
import Footer from "../components/layout/Footer";
import { motion } from "framer-motion";
import { ShieldCheck, Code, Cpu, Award, Users, MapPin, CheckCircle2 } from "lucide-react";
import { transition } from "../lib/motion";

export default function AboutPage() {
  useEffect(() => {
    document.title = "About — Sirat Stack | Junaid & Haseeb";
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
              <ShieldCheck className="h-4 w-4 text-sky-400" />
              Developer & Security Mindset
            </div>
            
            <h1 className="font-display text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
              Building secure, scalable, & <span className="mark-lime">resilient</span> software.
            </h1>
            
            <p className="mt-6 text-base leading-relaxed text-slate-300 sm:text-lg">
              Sirat Stack is founded by full-stack developers specializing in modern React frontends, robust Laravel APIs, and security-first engineering.
            </p>
          </motion.div>

          {/* Quick Highlights Grid */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...transition.springSoft, delay: 0.15 }}
            className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {[
              { icon: Code, title: "Full-Stack Tech", desc: "React, TypeScript, Laravel & REST APIs" },
              { icon: ShieldCheck, title: "OWASP Standard", desc: "Built-in security & input validation" },
              { icon: Cpu, title: "Clean Systems", desc: "Modular, scalable, maintainable codebases" },
              { icon: Award, title: "Proven Track Record", desc: "5+ years shipping real products" },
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

      {/* Leadership / Co-Founders Profiles Section */}
      <section className="relative overflow-hidden py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-widest text-sky-400 shadow-sm">
              <Users className="h-4 w-4 text-sky-400" />
              Leadership & Team
            </div>
            <h2 className="mt-4 font-display text-3xl font-black text-white sm:text-4xl">
              Meet the <span className="mark-lime">Founders</span>
            </h2>
            <p className="mt-3 text-sm text-slate-300 font-medium">
              The engineering minds behind Sirat Stack delivering secure, high-performance web applications.
            </p>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2 max-w-5xl mx-auto">
            {/* Junaid Profile Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={transition.springSoft}
              className="group relative overflow-hidden rounded-3xl border border-sky-500/30 bg-slate-900/70 p-6 sm:p-8 shadow-lg backdrop-blur-xl transition-all duration-300 hover:border-sky-400 hover:shadow-[0_0_30px_rgba(56,189,248,0.25)]"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-400 to-blue-600 text-white font-display text-2xl font-black shadow-md shadow-sky-500/30">
                  J
                </div>
                <div>
                  <div className="inline-flex items-center gap-1.5 rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-sky-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                    Co-Founder & Partner
                  </div>
                  <h3 className="mt-1 font-display text-2xl font-black text-white">Junaid</h3>
                  <p className="text-xs font-extrabold text-sky-400">Senior Full-Stack Security Engineer</p>
                </div>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-slate-300 font-medium">
                Senior Full-Stack Developer and security-focused engineer with 5+ years of experience building secure, high-performance web experiences. Expert in mitigating OWASP Top 10 vulnerabilities in React and Laravel environments.
              </p>

              <div className="mt-6 border-t border-slate-800 pt-5">
                <h4 className="text-xs font-black uppercase tracking-wider text-slate-400">Core Expertise</h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {["React", "TypeScript", "Laravel", "AppSec", "Node.js", "PostgreSQL", "OWASP"].map((skill) => (
                    <span key={skill} className="rounded-lg border border-sky-500/30 bg-sky-500/10 px-2.5 py-1 text-xs font-bold text-sky-200 shadow-sm">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between text-xs font-bold text-slate-400">
                <span className="flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-sky-400" /> Lahore, Pakistan
                </span>
                <span className="inline-flex items-center gap-1 text-sky-400">
                  <CheckCircle2 className="h-4 w-4 text-sky-400" /> Full-Stack & Security
                </span>
              </div>
            </motion.div>

            {/* Haseeb Profile Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ ...transition.springSoft, delay: 0.1 }}
              className="group relative overflow-hidden rounded-3xl border border-sky-500/30 bg-slate-900/70 p-6 sm:p-8 shadow-lg backdrop-blur-xl transition-all duration-300 hover:border-sky-400 hover:shadow-[0_0_30px_rgba(56,189,248,0.25)]"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-400 to-blue-600 text-white font-display text-2xl font-black shadow-md shadow-sky-500/30">
                  H
                </div>
                <div>
                  <div className="inline-flex items-center gap-1.5 rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-sky-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                    Co-Founder & Partner
                  </div>
                  <h3 className="mt-1 font-display text-2xl font-black text-white">Haseeb</h3>
                  <p className="text-xs font-extrabold text-sky-400">Full-Stack Web Developer</p>
                </div>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-slate-300 font-medium">
                Full-Stack Web Developer and Sirat Stack co-founder with 5+ years of experience building secure, high-performance web experiences. Expert in mitigating OWASP Top 10 vulnerabilities in React and Laravel environments.
              </p>

              <div className="mt-6 border-t border-slate-800 pt-5">
                <h4 className="text-xs font-black uppercase tracking-wider text-slate-400">Core Expertise</h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {["React", "TypeScript", "Laravel", "AppSec", "Node.js", "PostgreSQL", "OWASP"].map((skill) => (
                    <span key={skill} className="rounded-lg border border-sky-500/30 bg-sky-500/10 px-2.5 py-1 text-xs font-bold text-sky-200 shadow-sm">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between text-xs font-bold text-slate-400">
                <span className="flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-sky-400" /> Lahore, Pakistan
                </span>
                <span className="inline-flex items-center gap-1 text-sky-400">
                  <CheckCircle2 className="h-4 w-4 text-sky-400" /> Full-Stack & Security
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Main About Section */}
      <About />

      {/* Engineering Principles Section */}
      <Principles />

      {/* Call to Action Band */}
      <CtaBand />

      <Footer />
    </div>
  );
}
