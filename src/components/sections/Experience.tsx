import Section from "../ui/Section";
import { Link } from "react-router-dom";
import SectionTitle from "../ui/SectionTitle";
import { TIMELINE } from "../../data/site";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { transition, viewportTight } from "../../lib/motion";

const ROLE_LABELS = ["Lead / security systems", "Senior / product delivery", "Foundation / interface craft"];

export default function Experience() {
  return (
    <Section id="experience" className="home-section-dark rf-career-path-section relative !py-16 overflow-hidden sm:!py-20 lg:!py-24">
      <div className="rf-career-orbit rf-career-orbit-one pointer-events-none absolute" />
      <div className="rf-career-orbit rf-career-orbit-two pointer-events-none absolute" />

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col gap-10 lg:gap-12">
        <div className="flex flex-col items-center text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-brand-300">
            <Sparkles className="h-3.5 w-3.5" />
            Career path / 2021 — now
          </div>
          <SectionTitle
            eyebrow="Experience / selected chapters"
            title={<>Three seasons of <span className="mark-lime">shipping.</span></>}
            description="Different teams, different constraints, one consistent standard: make the system clearer, safer, and more useful than I found it."
            align="center"
            textColor="text-white"
          />
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          {TIMELINE.map((item, index) => {
            const isCurrent = index === 0;

            return (
              <motion.article
                key={item.year}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportTight}
                transition={{ ...transition.smooth, delay: index * 0.08 }}
                whileHover={{ y: -4 }}
                className={`rf-career-chip ${isCurrent ? "is-current" : ""}`}
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="rf-career-chip-index">0{index + 1}</span>
                  {isCurrent ? (
                    <span className="rounded-full bg-brand-300 px-2 py-0.5 font-mono text-[9px] font-extrabold uppercase tracking-[0.12em] text-ink">
                      Now
                    </span>
                  ) : (
                    <Link
                      to="/contacts"
                      className="rf-career-chip-link"
                      aria-label={`Discuss work similar to ${item.role}`}
                    >
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  )}
                </div>

                <p className="mt-3 font-mono text-[10px] font-extrabold uppercase tracking-[0.14em] text-brand-300">
                  {item.year}
                </p>
                <p className="mt-1 font-mono text-[9px] font-bold uppercase tracking-[0.12em] text-slate-500">
                  {ROLE_LABELS[index]}
                </p>
                <h3 className="mt-2 font-display text-base font-black leading-snug text-white sm:text-[1.05rem]">
                  {item.role}
                </h3>
                <p className="mt-1 text-xs font-extrabold text-brand-300">{item.company}</p>
                <p className="mt-3 line-clamp-3 text-xs font-medium leading-5 text-slate-400">
                  {item.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
