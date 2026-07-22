import { motion } from "framer-motion";
import { STATS } from "../../data/site";
import Counter from "./Counter";

export default function StatsStrip() {
  return (
    <section
      className="home-section-stats relative py-10 sm:py-12"
      aria-label="Key metrics"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-brand-400/20">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`flex flex-col items-center justify-center px-4 py-6 sm:py-0 text-center ${
                i >= 2 ? "border-t lg:border-t-0 border-brand-400/20" : ""
              }`}
            >
              <p className="font-display text-4xl sm:text-5xl font-black text-white leading-none tracking-tight">
                <Counter value={stat.value} />
              </p>
              <p className="mt-2.5 max-w-[140px] text-xs sm:text-sm font-semibold text-brand-300 leading-snug">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
