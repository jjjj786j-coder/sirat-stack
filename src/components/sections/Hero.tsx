import { ArrowRight, Download } from "lucide-react";
import ProfileCard from "../hero/ProfileCard";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="home"
      className="home-section-hero relative overflow-hidden pt-32 pb-16 noise sm:pt-36 lg:pt-40 lg:pb-24"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          <div className="lg:col-span-6 text-center lg:text-left">
            <motion.a
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#061b17]/65 px-3.5 py-1.5 text-xs font-bold text-white shadow-sm backdrop-blur-sm transition-colors hover:border-brand-400"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-500" />
              </span>
              Available for Full-Time &amp; Contract Work
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </motion.a>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
              className="mt-6 font-display text-[2.6rem] font-extrabold leading-[1.02] text-white sm:text-6xl lg:text-[4.1rem]"
            >
              Your next secure web app starts in the <span className="mark-lime">codebase</span>.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
              className="mx-auto mt-5 max-w-xl text-base font-medium leading-relaxed text-slate-200 sm:text-lg lg:mx-0"
            >
              Full-stack engineer crafting high-performance React and Laravel architectures. I build secure solutions with built-in OWASP compliance, zero vulnerabilities, and clean design systems.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
              className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pb-6"
            >
              <motion.a
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 500, damping: 25 }}
                href="#projects"
                className="group inline-flex items-center justify-center gap-2 bg-brand-500 hover:bg-brand-600 text-white font-extrabold px-7 py-3.5 rounded-full shadow-xl shadow-brand-500/20 hover:shadow-2xl hover:shadow-brand-500/30 transition-colors duration-150 w-full sm:w-auto"
              >
                View Projects
                <ArrowRight size={16} className="rf-arrow-action" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 500, damping: 25 }}
                href="/resume.pdf"
                download
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 font-bold text-white shadow-sm backdrop-blur-sm transition-colors duration-150 hover:border-white/40 hover:bg-white/20 sm:w-auto"
              >
                <Download size={16} />
                Download Resume
              </motion.a>
            </motion.div>

            <motion.ul
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
              className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-bold text-slate-200 lg:justify-start"
            >
              <li className="flex items-center gap-1.5">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#39ad31" strokeWidth="3">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
                SQL Injection Protection
              </li>
              <li className="flex items-center gap-1.5">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#39ad31" strokeWidth="3">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
                OWASP Top 10 Audit Free
              </li>
              <li className="flex items-center gap-1.5">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#39ad31" strokeWidth="3">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
                React 19 &amp; Tailwind v4 Ready
              </li>
            </motion.ul>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95, x: 30 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.25, type: "spring", stiffness: 90, damping: 14 }}
            className="lg:col-span-6 relative mt-10 lg:mt-0"
          >
            <ProfileCard />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
