import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Section from "../ui/Section";
import SectionTitle from "../ui/SectionTitle";
import { PROJECTS } from "../../data/site";
import { ArrowUpRight, ExternalLink, Sparkles } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { viewportTight } from "../../lib/motion";

const CATEGORIES = ["All", ...Array.from(new Set(PROJECTS.map((p) => p.category)))];

function OrbitVisual({
  projectId,
  image,
  title,
}: {
  projectId: string;
  image: string;
  title: string;
}) {
  if (projectId === "api-shield") {
    return (
      <div className="rf-project-orbit-art rf-project-orbit-art-terminal">
        <div className="absolute inset-0 opacity-35 [background-image:linear-gradient(to_right,rgba(155,235,90,0.22)_1px,transparent_1px),linear-gradient(to_bottom,rgba(155,235,90,0.22)_1px,transparent_1px)] [background-size:18px_18px]" />
        <div className="relative z-10 flex h-full flex-col items-center justify-center p-4 font-mono text-[9px] text-brand-300">
          <p className="font-bold uppercase tracking-[0.14em] text-slate-500">WAF</p>
          <p className="mt-2 text-brand-400">shield()</p>
          <span className="mt-3 h-1.5 w-1.5 rounded-full bg-brand-300 shadow-[0_0_10px_rgba(155,235,90,0.9)]" />
        </div>
      </div>
    );
  }

  return (
    <div className="rf-project-orbit-art">
      <img
        src={image}
        alt={title}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/20 via-transparent to-ink/55" />
    </div>
  );
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = useMemo(
    () =>
      activeCategory === "All"
        ? PROJECTS
        : PROJECTS.filter((project) => project.category === activeCategory),
    [activeCategory]
  );

  return (
    <Section
      id="projects"
      className="home-section-dark rf-projects-crystal-section relative overflow-hidden border-t border-white/10 !py-16 sm:!py-20 lg:!py-24"
    >
      <div aria-hidden="true" className="rf-projects-crystal-grid absolute inset-0" />
      <div aria-hidden="true" className="rf-projects-crystal-aurora rf-projects-crystal-aurora-one" />
      <div aria-hidden="true" className="rf-projects-crystal-aurora rf-projects-crystal-aurora-two" />
      <div aria-hidden="true" className="rf-projects-crystal-halo" />

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col gap-10 lg:gap-12">
        <div className="flex flex-col items-center gap-5 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-brand-300">
            <Sparkles className="h-3.5 w-3.5" />
            Selected work / {String(PROJECTS.length).padStart(2, "0")} builds
          </div>
          <SectionTitle
            eyebrow="Case studies"
            title={
              <>
                Work that holds up under{" "}
                <span className="mark-lime">pressure.</span>
              </>
            }
            description="Compact snapshots of production systems — product clarity on the surface, defensive engineering underneath."
            align="center"
            textColor="text-white"
          />
        </div>

        <div className="flex flex-wrap justify-center gap-2">
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-full border px-3 py-1 font-mono text-[10px] font-extrabold uppercase tracking-[0.14em] transition-all ${
                  isActive
                    ? "border-brand-400 bg-brand-400 text-ink shadow-[0_0_20px_rgba(113,221,64,0.45)]"
                    : "border-white/12 bg-white/[0.04] text-slate-400 hover:border-brand-400/40 hover:text-brand-300"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <motion.div layout className="grid grid-cols-1 gap-y-10 overflow-visible p-2 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-8 lg:grid-cols-4 lg:gap-x-5 lg:gap-y-10">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const projectIndex = PROJECTS.findIndex((item) => item.id === project.id) + 1;

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.92, y: 16 }}
                  animate={{opacity: 1,scale: 1,y: [0, -6, 0],}}
                  exit={{ opacity: 0, scale: 0.94 }}
                  viewport={viewportTight}
                  transition={{
  opacity: {
    duration: 0.45,
    delay: index * 0.06,
  },
  scale: {
    duration: 0.45,
    delay: index * 0.06,
  },
  y: {
    duration: 5,
    repeat: Infinity,
    ease: "easeInOut",
    delay: index * 0.35,
  },
}}
                  whileHover={{ y: -6 }}
                  className="rf-project-orbit group mx-auto flex w-full max-w-[16rem] flex-col items-center sm:max-w-[14.5rem]"
                >
                  <div className="rf-project-orbit-shell">
                    <span aria-hidden="true" className="rf-project-orbit-halo" />
                    <span aria-hidden="true" className="rf-project-orbit-glow" />
                    <span aria-hidden="true" className="rf-project-orbit-ring" />
                    <div className="rf-project-orbit-disc">
                      <OrbitVisual
                        projectId={project.id}
                        image={project.image}
                        title={project.title}
                      />
                      <span className="absolute left-1/2 top-3 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/15 bg-ink/60 px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-[0.12em] text-brand-300 backdrop-blur-md">
                        0{projectIndex} · {project.category}
                      </span>
                      <a
                        href={project.demoLink}
                        aria-label={`Open ${project.title}`}
                        className="absolute bottom-3 right-3 flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-ink/60 text-white backdrop-blur-md transition-all group-hover:border-brand-400/50 group-hover:bg-brand-500 group-hover:text-ink"
                      >
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>

                  <div className="rf-project-orbit-meta mt-4 text-center">
                    <h3 className="line-clamp-2 font-display text-sm font-black leading-snug text-white transition-colors group-hover:text-brand-300 sm:text-[0.95rem]">
                      {project.title}
                    </h3>
                    <p className="mt-1 line-clamp-1 text-[10px] font-bold uppercase tracking-[0.1em] text-slate-500">
                      {project.subtitle}
                    </p>
                    <p className="mt-2 line-clamp-2 text-[11px] font-medium leading-5 text-slate-400">
                      {project.description}
                    </p>

                    <div className="mt-3 flex flex-wrap justify-center gap-1">
                      {project.tech.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/10 bg-white/[0.05] px-2 py-0.5 font-mono text-[9px] font-bold text-slate-400"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="mt-3 flex items-center justify-center gap-3">
                      <a
                        href={project.demoLink}
                        className="text-[10px] font-extrabold uppercase tracking-[0.12em] text-brand-300 transition-colors hover:text-brand-200"
                      >
                        View
                      </a>
                      <span className="h-3 w-px bg-white/15" aria-hidden="true" />
                      <a
                        href={project.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${project.title} source`}
                        className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-[0.12em] text-slate-500 transition-colors hover:text-brand-300"
                      >
                        Code
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        <div className="flex flex-col items-center gap-3 text-center sm:flex-row sm:justify-center">
          <p className="text-xs font-semibold text-slate-500">
            Different problems. Same engineering standard.
          </p>
          <Link
            to="/contacts"
            className="group inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.05] px-4 py-2 text-xs font-extrabold text-brand-300 transition-all hover:border-brand-400/50 hover:bg-brand-400/10"
          >
            Start a conversation
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </Section>
  );
}
