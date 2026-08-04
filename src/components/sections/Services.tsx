import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Bot,
  Braces,
  Check,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import Section from "../ui/Section";
import SectionTitle from "../ui/SectionTitle";
import { transition, viewportTight } from "../../lib/motion";

const SERVICES = [
  {
    number: "01",
    icon: Braces,
    title: "Premium product interfaces",
    description:
      "Polished React and TypeScript experiences that make every interaction feel deliberate and easy to trust.",
    tags: ["React", "TypeScript", "Design systems", "UX strategy"],
  },
  {
    number: "02",
    icon: Workflow,
    title: "Enterprise web platforms",
    description:
      "Secure Laravel and Node.js backends built for scalable dashboards, integrations, and high-impact operational workflows.",
    tags: ["Laravel", "API architecture", "PostgreSQL", "Performance"],
  },
  {
    number: "03",
    icon: ShieldCheck,
    title: "Security-first engineering",
    description:
      "Application security built into auth, data flow, and deployment so every release ships with resilience and confidence.",
    tags: ["AppSec", "Auth", "Threat modeling", "Compliance"],
  },
  {
    number: "04",
    icon: Bot,
    title: "AI-assisted workflows",
    description:
      "Human-centered AI features that use context to produce useful first drafts while keeping review and final control with people.",
    tags: ["AI UX", "Automation", "Guardrails"],
  },
];

const PRODUCT_FLOW = [
  ["01", "Capture context", "Understand the user, the signal, and the job to be done."],
  ["02", "Create a useful first pass", "Use systems and automation to remove repetitive work."],
  ["03", "Keep the human in control", "Make review, editing, and decision points clear."],
  ["04", "Ship with confidence", "Measure the outcome and harden the path that matters."],
];

export default function Services() {
  const [glowIndex, setGlowIndex] = useState<number | null>(null);
  const [glowTick, setGlowTick] = useState(0);

  const handleCardClick = (index: number) => {
    setGlowIndex(index);
    setGlowTick((tick) => tick + 1);
  };

  return (
    <Section id="services" className="home-section-about rf-services-section relative overflow-hidden border-t border-brand-400/20">
      <div aria-hidden="true" className="rf-services-grid absolute inset-0" />
      <div aria-hidden="true" className="rf-services-orb rf-services-orb-one" />
      <div aria-hidden="true" className="rf-services-orb rf-services-orb-two" />

      <div className="relative z-10 flex flex-col gap-10 lg:gap-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionTitle
            eyebrow="Services / useful by default"
            textColor="text-white"
            title={<>Build less noise. Ship more <span className="mark-lime">signal.</span></>}
            description="From a sharp interface to a secure backend, I help turn complicated product ideas into calm, usable systems."
          />
          <Link
            to="/contacts"
            className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-white/25 bg-white/10 px-5 py-3 text-sm font-extrabold text-white shadow-sm backdrop-blur-sm transition-all hover:-translate-y-1 hover:border-brand-400 hover:bg-white/15 hover:text-brand-300 lg:mb-1"
          >
            Discuss your product
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid gap-5 overflow-visible p-2 sm:grid-cols-2 xl:grid-cols-4">
          {SERVICES.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.article
                key={service.number}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportTight}
                transition={{ ...transition.smooth, delay: index * 0.07 }}
                whileHover={{ y: -8 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleCardClick(index)}
                className={`rf-service-card group cursor-pointer ${glowIndex === index ? "is-glowing" : ""}`}
              >
                {glowIndex === index && (
                  <span
                    key={glowTick}
                    aria-hidden="true"
                    className="rf-service-card-glow"
                  />
                )}
                <div className="relative z-[1] flex flex-col h-full">
                <div className="flex items-start justify-between gap-4">
                  <span className="rf-step-num">{service.number}</span>
                  <span className="rf-service-icon">
                    <Icon className="h-5 w-5" />
                  </span>
                </div>
                <h3 className="mt-6 font-display text-lg font-black leading-tight text-white">{service.title}</h3>
                <p className="mt-2 text-sm font-medium leading-6 text-slate-300">{service.description}</p>
                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-brand-400/20 pt-3">
                  {service.tags.map((tag) => (
                    <span key={tag} className="rounded-md border border-brand-400/25 bg-white/10 px-2 py-1 font-mono text-[10px] font-bold text-brand-300">
                      {tag}
                    </span>
                  ))}
                </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        <div className="rf-services-lens grid overflow-hidden lg:grid-cols-[0.8fr_1.2fr]">
          <div className="relative overflow-hidden bg-ink p-5 sm:p-7 lg:p-9 text-white">
            <div aria-hidden="true" className="rf-services-lens-glow" />
            <div className="relative z-10">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-brand-300/40 bg-brand-300/20 text-brand-300">
                  <Bot className="h-5 w-5 text-brand-300" />
                </span>
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-brand-300">Product lens / 01</span>
              </div>
              <h3 className="mt-5 max-w-md font-display text-2xl font-black leading-tight sm:text-3xl">
                Useful automation still needs a human point of view.
              </h3>
              <p className="mt-3 max-w-md text-sm font-medium leading-7 text-slate-400">
                ReplyFrog is a good example of this pattern: it uses AI to draft replies in a person’s voice, but leaves the final post with the person. That balance—less repetitive work, more intentional action—is a strong product principle.
              </p>
              <Link to="/contacts" className="mt-5 inline-flex items-center gap-2 text-sm font-extrabold text-brand-300 transition-colors hover:text-white">
                Apply this thinking to your product
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="bg-white p-5 sm:p-7 lg:p-9">
            <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-3">
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-brand-700">How the work moves</p>
                <h3 className="mt-2 font-display text-2xl font-black tracking-tight text-ink sm:text-3xl">Context to confidence.</h3>
              </div>
              <span className="hidden font-mono text-[10px] font-bold text-slate-400 sm:block">FLOW / 04</span>
            </div>

            <div className="mt-4 grid gap-0 sm:grid-cols-2">
              {PRODUCT_FLOW.map(([number, title, description], index) => (
                <motion.div
                  key={number}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -10 : 10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={viewportTight}
                  transition={{ ...transition.smooth, delay: index * 0.08 }}
                  className="rf-service-flow group"
                >
                  <span className="rf-service-flow-marker"><Check className="h-3.5 w-3.5" /></span>
                  <div>
                    <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-brand-700">{number}</p>
                    <h4 className="mt-1 font-display text-base font-black text-ink">{title}</h4>
                    <p className="mt-1 text-sm font-medium leading-6 text-slate-500">{description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
