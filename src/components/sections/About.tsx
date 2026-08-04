import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck,
  Code2,
  Server,
  Database,
  Terminal,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Check,
  Copy,
  Lock,
  Layers,
} from "lucide-react";
import Section from "../ui/Section";
import SectionTitle from "../ui/SectionTitle";
import { SITE, STATS } from "../../data/site";
import { transition } from "../../lib/motion";

const TECH_PILLARS = [
  {
    icon: Code2,
    title: "Frontend Architecture",
    description: "React 19, TypeScript, Next.js & Tailwind CSS with dynamic animations and accessible UI.",
    color: "text-emerald-400 bg-emerald-500/15 border-emerald-500/30",
  },
  {
    icon: Server,
    title: "Backend & API Engineering",
    description: "Laravel, PHP RESTful APIs, Node.js & microservices engineered for speed and modular code.",
    color: "text-brand-300 bg-brand-400/15 border-brand-400/30",
  },
  {
    icon: ShieldCheck,
    title: "OWASP Top 10 Security",
    description: "SQL Injection protection, XSS sanitization, 2FA TOTP, and Row-Level Database Security.",
    color: "text-sky-400 bg-sky-500/15 border-sky-500/30",
  },
  {
    icon: Database,
    title: "Cloud & Data Systems",
    description: "PostgreSQL, MySQL, Redis caching, Docker containers, AWS S3, and optimized query indexing.",
    color: "text-cyan-400 bg-cyan-500/15 border-cyan-500/30",
  },
];

type TabId = "stack" | "security" | "terminal";

interface SkillItem {
  name: string;
  level: string;
  status: string;
}

interface SkillTab {
  id: TabId;
  label: string;
  icon: typeof Layers;
  items?: SkillItem[];
  code?: string;
}

const SKILL_TABS: SkillTab[] = [
  {
    id: "stack",
    label: "Core Stack",
    icon: Layers,
    items: [
      { name: "React & TypeScript", level: "98%", status: "Production Ready" },
      { name: "Laravel & PHP 8.x", level: "95%", status: "Enterprise Grade" },
      { name: "Tailwind CSS & UI", level: "96%", status: "Pixel Perfect" },
      { name: "PostgreSQL & MySQL", level: "92%", status: "Optimized RLS" },
      { name: "Redis & REST APIs", level: "90%", status: "High Concurrency" },
    ],
  },
  {
    id: "security",
    label: "Security Layers",
    icon: Lock,
    items: [
      { name: "SQL Injection Prevention", level: "100%", status: "Prepared Statements" },
      { name: "XSS Sanitization", level: "100%", status: "HTMLPurifier Enforced" },
      { name: "Auth & TOTP 2FA", level: "98%", status: "Multi-Factor Secure" },
      { name: "CORS & CSRF Hardening", level: "100%", status: "Strict Double-Submit" },
      { name: "PCI Payload Encryption", level: "95%", status: "AES-256-GCM" },
    ],
  },
  {
    id: "terminal",
    label: "Dev Environment",
    icon: Terminal,
    code: `// ${SITE.brand} - Developer Environment
const developer = {
  name: "${SITE.name}",
  role: "${SITE.role}",
  location: "${SITE.location}",
  securityStandards: ["OWASP Top 10", "PCI-DSS Compliant", "ISO 27001 Ready"],
  status: "Available for Full-Time & Contracts",
  email: "${SITE.email}"
};

// Security Audit Status
console.log("Zero Vulnerabilities Found ✓");`,
  },
];

export default function About() {
  const [activeTab, setActiveTab] = useState<TabId>("stack");
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    void navigator.clipboard?.writeText(SITE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Section id="about" className="home-section-about relative overflow-hidden">
      {/* Background decor */}
      <div className="pointer-events-none absolute -top-40 right-0 h-96 w-96 rounded-full bg-brand-400/20 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-20 -left-20 h-96 w-96 rounded-full bg-emerald-500/15 blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <SectionTitle
          eyebrow="About Sirat Stack"
          textColor="text-white"
          title={
            <>
              Engineered for <span className="mark-lime">speed</span>, built for absolute security.
            </>
          }
          description="Combining modern React frontends with secure, scalable Laravel backends. Every web app is built to OWASP standards from day one."
        />

        {/* Main Content Grid */}
        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Column: Narrative & Technical Pillars */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={transition.springSoft}
            className="lg:col-span-6 space-y-6"
          >
            <div className="prose prose-invert max-w-none text-slate-200 font-medium leading-relaxed sm:text-lg">
              <p>
                I’m <strong className="font-extrabold text-white">{SITE.name}</strong>, a Senior Full-Stack Developer and Security Engineer with 5+ years of experience building secure, high-performance web applications.
              </p>
              <p className="mt-4 text-base text-slate-300 leading-7">
                Through <strong className="text-brand-300 font-extrabold">{SITE.brand}</strong>, I eliminate the compromise between sleek modern user interfaces and rock-solid backend security. From fintech payment gateways to zero-knowledge file vaults, every product I architect is defended against SQL Injection, XSS, and authentication leaks by default.
              </p>
            </div>

            {/* Core Tech Pillars Grid */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {TECH_PILLARS.map((pillar, idx) => (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ ...transition.springSoft, delay: idx * 0.08 }}
                  className="group relative cursor-pointer rounded-2xl border border-brand-400/30 bg-white/10 p-5 shadow-sm backdrop-blur-md transition-all duration-200 hover:-translate-y-1 hover:border-brand-400 hover:bg-white/15 hover:shadow-[0_0_25px_rgba(113,221,64,0.35)] active:scale-[0.98]"
                >
                  <div className={`mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl border transition-all duration-200 group-hover:shadow-[0_0_15px_rgba(113,221,64,0.4)] ${pillar.color}`}>
                    <pillar.icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-sm font-extrabold text-white group-hover:text-brand-300 transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-300 font-medium leading-5">
                    {pillar.description}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Quick Action Bar */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <Link
                to="/contacts"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-500 hover:bg-brand-600 text-white font-extrabold px-6 py-3.5 text-xs uppercase tracking-wider shadow-md shadow-brand-500/20 transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(113,221,64,0.6)] active:scale-95"
              >
                Let's Build Together
                <ArrowRight size={15} />
              </Link>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-3.5 text-xs font-bold text-white shadow-sm backdrop-blur-sm transition-all hover:border-brand-400 hover:bg-white/15 hover:text-brand-300 hover:shadow-[0_0_20px_rgba(113,221,64,0.4)] active:scale-95"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-600 stroke-[3]" />
                    <span>Email Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-slate-400" />
                    <span>Copy Direct Email</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>

          {/* Right Column: Interactive Tech Stack Console */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ ...transition.springSoft, delay: 0.15 }}
            className="lg:col-span-6 relative flex items-center justify-center p-2 sm:p-4"
          >
            {/* Intense Hero ProfileCard Style Green Gradient Glow Aura */}
            <div className="pointer-events-none absolute -inset-8 animate-pulse rounded-full bg-gradient-to-br from-[#84e647] via-[#71dd40] to-[#39ad31] opacity-75 blur-3xl" />
            <div className="pointer-events-none absolute -inset-4 animate-pulse rounded-full bg-[#71dd40]/40 blur-2xl" />

            <div className="rf-console-shell relative w-full overflow-hidden rounded-3xl border-2 border-brand-500 bg-white/92 p-6 shadow-[0_0_60px_20px_rgba(113,221,64,0.6),_0_0_100px_40px_rgba(113,221,64,0.25),_0_0_140px_60px_rgba(113,221,64,0.15),_0_10px_30px_rgba(7,16,32,0.06)] backdrop-blur-xl transition-all duration-300 hover:border-brand-400 hover:shadow-[0_0_80px_28px_rgba(113,221,64,0.75),_0_0_120px_50px_rgba(113,221,64,0.35)]">
              <span aria-hidden="true" className="rf-about-glow" />
              <span aria-hidden="true" className="rf-about-sheen" />

              {/* Console Header */}
              <div className="flex items-center justify-between border-b border-slate-200/70 pb-4">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-rose-500/80" />
                  <span className="h-3 w-3 rounded-full bg-amber-500/80" />
                  <span className="h-3 w-3 rounded-full bg-emerald-500/80" />
                  <span className="ml-2 font-mono text-xs font-bold text-slate-400">
                    sirat-stack://about-console
                  </span>
                </div>

                <div className="inline-flex items-center gap-1.5 rounded-full border border-brand-400 bg-brand-50 px-2.5 py-0.5 text-[11px] font-bold text-brand-800 shadow-[0_0_20px_5px_rgba(113,221,64,0.5)]">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-500" />
                  </span>
                  System Active
                </div>
              </div>

              {/* Interactive Tabs Header */}
              <div className="mt-4 flex rounded-xl border border-slate-200/80 bg-slate-100/70 p-1">
                {SKILL_TABS.map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg px-1.5 py-2 text-[11px] font-extrabold sm:px-3 sm:text-xs transition-all duration-200 ${
                        isActive
                          ? "bg-white text-ink shadow-[0_0_25px_6px_rgba(113,221,64,0.6)] border-2 border-brand-400"
                          : "text-slate-500 hover:text-brand-800 hover:bg-brand-50/50 hover:shadow-[0_0_15px_4px_rgba(113,221,64,0.3)]"
                      }`}
                    >
                      <Icon className={`h-3.5 w-3.5 ${isActive ? "text-brand-600" : "text-slate-400"}`} />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Tab Contents */}
              <div className="mt-5 min-h-[260px]">
                <AnimatePresence mode="wait">
                  {activeTab === "terminal" ? (
                    <motion.div
                      key="terminal"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="rounded-2xl border-2 border-brand-500/60 bg-[#061412] p-4 font-mono text-xs text-brand-300 shadow-[0_0_25px_5px_rgba(113,221,64,0.3)] overflow-x-auto"
                    >
                      <div className="flex items-center gap-2 mb-3 text-slate-500 text-[11px] border-b border-slate-800/80 pb-2">
                        <Terminal className="h-3.5 w-3.5 text-brand-400" />
                        <span>bash - sirat-stack-v2.5</span>
                      </div>
                      <pre className="leading-relaxed text-slate-200 font-medium">
                        <code>{SKILL_TABS[2].code}</code>
                      </pre>
                    </motion.div>
                  ) : (
                    <motion.div
                      key={activeTab}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-3"
                    >
                      {(activeTab === "stack"
                        ? SKILL_TABS[0].items
                        : SKILL_TABS[1].items
                      )?.map((item) => (
                        <div
                          key={item.name}
                          className="group flex items-center justify-between rounded-xl border border-slate-200/70 bg-white/90 p-3 shadow-sm transition-all duration-200 hover:border-brand-400 hover:bg-brand-50/40 hover:shadow-[0_0_25px_6px_rgba(113,221,64,0.4)] cursor-pointer"
                        >
                          <div className="flex items-center gap-3">
                            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-100 text-brand-700 font-bold group-hover:bg-brand-400 group-hover:text-white transition-colors group-hover:shadow-[0_0_12px_rgba(113,221,64,0.8)]">
                              <CheckCircle2 className="h-4 w-4" />
                            </div>
                            <div>
                              <h4 className="font-display text-xs font-extrabold text-ink group-hover:text-brand-900 transition-colors">
                                {item.name}
                              </h4>
                              <p className="text-[11px] font-medium text-slate-500">
                                {item.status}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-3">
                            <div className="hidden sm:block w-24 h-2 rounded-full bg-slate-100 overflow-hidden">
                              <div
                                className="h-full rounded-full bg-gradient-to-r from-brand-400 to-emerald-500 shadow-[0_0_10px_rgba(113,221,64,0.9)]"
                                style={{ width: item.level }}
                              />
                            </div>
                            <span className="font-mono text-xs font-black text-brand-700 bg-brand-50 px-2 py-0.5 rounded-md border border-brand-200 group-hover:border-brand-400 group-hover:bg-brand-100 transition-colors shadow-[0_0_10px_rgba(113,221,64,0.3)]">
                              {item.level}
                            </span>
                          </div>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Console Footer Banner */}
              <div className="mt-6 flex items-center justify-between rounded-xl border-2 border-brand-300 bg-gradient-to-r from-brand-50 via-emerald-50/60 to-white p-3.5 text-xs text-brand-900 font-bold transition-all hover:border-brand-400 hover:shadow-[0_0_30px_8px_rgba(113,221,64,0.5)]">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-brand-600 animate-pulse" />
                  <span>Ready to architect your next high-security web app?</span>
                </div>
                <Link
                  to="/contacts"
                  className="inline-flex items-center gap-1 text-[11px] font-black uppercase text-brand-700 hover:text-brand-900 underline underline-offset-4"
                >
                  Contact Now
                </Link>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Quantitative Metrics Bar */}
        <div className="mt-16 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ ...transition.springSoft, delay: idx * 0.08 }}
              whileHover={{ y: -6 }}
              className="relative cursor-pointer overflow-hidden rounded-2xl border border-brand-400/30 bg-white/10 p-6 text-center shadow-sm backdrop-blur-md transition-all duration-200 hover:border-brand-400 hover:bg-white/15 hover:shadow-[0_0_40px_12px_rgba(113,221,64,0.55),_0_0_70px_25px_rgba(113,221,64,0.25)] active:scale-95"
            >
              <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-brand-400 to-emerald-500 opacity-90 shadow-[0_0_12px_rgba(113,221,64,0.9)]" />
              <div className="font-display text-3xl font-black tracking-tight text-white sm:text-4xl">
                {stat.value}
              </div>
              <p className="mt-2 text-xs font-extrabold uppercase tracking-wider text-brand-300 font-sans">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}