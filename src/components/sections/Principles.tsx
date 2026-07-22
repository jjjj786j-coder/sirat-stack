import SectionTitle from "../ui/SectionTitle";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Stagger, StaggerItem } from "../ui/Stagger";
import { transition } from "../../lib/motion";

const PRINCIPLES = [
  {
    num: "01",
    title: "Security is not optional.",
    description:
      "Every query uses bindings. Every form is sanitized. Every endpoint is rate-limited. No shortcuts, no \"we'll fix it later.\"",
  },
  {
    num: "02",
    title: "Code your team can own.",
    description:
      "Clean folder structure, typed interfaces, and readable commits — so you're never locked into unmaintainable spaghetti.",
  },
  {
    num: "03",
    title: "Ship what works.",
    description:
      "No over-engineering. I match architecture to your budget and timeline — MVP when you need speed, scale when you need it.",
  },
];

export default function Principles() {
  return (
    <section id="principles" className="home-section-dark relative overflow-hidden border-t border-white/10 py-20 sm:py-24 lg:py-28">
      <div className="absolute -left-32 top-20 h-72 w-72 rounded-full bg-brand-500/10 blur-[100px] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Engineering principles"
          title="Three rules I build by."
          description="Good software should be fast to use, safe to trust, and clear enough for the next person to own."
          align="center"
          textColor="text-white"
        />

        <Stagger className="grid gap-6 md:grid-cols-3 max-w-5xl mx-auto mt-14" stagger={0.12}>
          {PRINCIPLES.map((rule) => (
            <StaggerItem key={rule.num}>
              <motion.div
                whileHover={{ y: -8, scale: 1.01, rotateX: 1.2, rotateY: rule.num === "02" ? 1.2 : -1.2 }}
                transition={transition.springSnappy}
                style={{ transformPerspective: 1200 }}
                className="rf-principle-card group p-7 sm:p-8 text-left h-full"
              >
                <span aria-hidden="true" className="rf-about-glow" />
                <span aria-hidden="true" className="rf-about-sheen" />
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-extrabold tracking-[0.12em] text-brand-300">{rule.num}</span>
                  <Check className="h-4 w-4 text-brand-300 opacity-50 transition-opacity group-hover:opacity-100" />
                </div>
                <h3 className="mt-8 font-display font-black text-lg text-white leading-snug">
                  {rule.title}
                </h3>
                <p className="mt-3 text-sm text-slate-400 leading-relaxed font-medium">
                  {rule.description}
                </p>
              </motion.div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
