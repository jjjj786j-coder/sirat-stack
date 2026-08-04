import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function CtaBand() {
  return (
    <section className="home-section-dark relative overflow-hidden py-20 sm:py-24">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(113,221,64,0.08),transparent_70%)] pointer-events-none" />

      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white leading-tight tracking-tight"
        >
          Ready to build something{" "}
          <span className="mark-lime">secure</span>?
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-5 text-base sm:text-lg text-slate-400 font-medium leading-relaxed max-w-xl mx-auto"
        >
          Tell me about your project. I respond within 24 hours — with a clear scope, timeline, and quote.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <Link
            to="/contacts"
            className="inline-flex items-center justify-center gap-2 bg-brand-500 hover:bg-brand-400 text-ink font-extrabold px-7 py-3.5 rounded-full shadow-lg shadow-brand-500/25 transition-colors w-full sm:w-auto"
          >
            Get in Touch
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/projects"
            className="inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold px-6 py-3.5 rounded-full transition-colors w-full sm:w-auto"
          >
            View Projects
          </Link>
        </motion.div>
        <p className="mt-6 text-xs font-semibold text-slate-500">
          Free consultation · No commitment · Remote worldwide
        </p>
      </div>
    </section>
  );
}
