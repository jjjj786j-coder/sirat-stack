import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUp, ArrowUpRight, ShieldCheck } from "lucide-react";
import { SITE } from "../../data/site";
import { EASE_OUT, viewport } from "../../lib/motion";
import Container from "../ui/Container";
import GmailMark from "../ui/GmailMark";
import BrandLogo from "../ui/BrandLogo";

const footerNav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contacts" },
];

function GithubMark() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedinMark() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const shouldReduceMotion = useReducedMotion();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="rf-footer relative overflow-hidden text-slate-400">
      <div aria-hidden="true" className="rf-footer-grid absolute inset-0" />
      <motion.div
        aria-hidden="true"
        className="rf-footer-orb rf-footer-orb-one"
        animate={shouldReduceMotion ? undefined : { x: [0, 18, 0], y: [0, -12, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden="true"
        className="rf-footer-orb rf-footer-orb-two"
        animate={shouldReduceMotion ? undefined : { x: [0, -14, 0], y: [0, 12, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />

      <Container className="relative z-10">
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewport}
          transition={{ duration: 0.65, ease: EASE_OUT }}
          className="rf-footer-hero"
        >
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-brand-300">
              Let’s make the next release count
            </p>
            <h2 className="mt-3 max-w-2xl font-display text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              Thoughtful systems.{" "}<span className="text-brand-300">Secure outcomes.</span>
            </h2>
          </div>
          <Link
            to="/contacts"
            className="rf-footer-cta group"
          >
            Start a conversation
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </motion.div>

        <div className="rf-footer-content grid gap-12 lg:grid-cols-[1.5fr_0.7fr_0.9fr] lg:gap-16">
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewport}
            transition={{ duration: 0.55, delay: shouldReduceMotion ? 0 : 0.08, ease: EASE_OUT }}
          >
            <Link to="/" className="group inline-flex items-center rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-300 focus-visible:ring-offset-4 focus-visible:ring-offset-ink">
              <BrandLogo tone="light" />
            </Link>
            <p className="mt-5 max-w-sm text-sm font-medium leading-7 text-slate-400">
              {SITE.bio}
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs font-bold text-slate-300">
              <span className="h-2 w-2 rounded-full bg-brand-400 shadow-[0_0_0_4px_rgba(113,221,64,0.12)]" />
              Available for select projects
            </div>
          </motion.div>

          <motion.nav
            aria-label="Footer navigation"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewport}
            transition={{ duration: 0.55, delay: shouldReduceMotion ? 0 : 0.15, ease: EASE_OUT }}
          >
            <p className="rf-footer-label">Explore</p>
            <div className="mt-5 flex flex-col items-start gap-3.5">
              {footerNav.map((item) => (
                <Link key={item.href} to={item.href} className="rf-footer-link group">
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                </Link>
              ))}
            </div>
          </motion.nav>

          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewport}
            transition={{ duration: 0.55, delay: shouldReduceMotion ? 0 : 0.22, ease: EASE_OUT }}
          >
            <p className="rf-footer-label">Connect</p>
            <a href={"mailto:" + SITE.email} className="rf-footer-email group mt-5">
              <span className="rf-footer-email-icon"><GmailMark className="h-4 w-4" /></span>
              <span className="truncate">{SITE.email}</span>
              <ArrowUpRight className="ml-auto h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <div className="mt-5 flex flex-col gap-2">
              <a href={SITE.github} target="_blank" rel="noopener noreferrer" className="rf-footer-profile group" aria-label="GitHub profile: jjjj786j-coder">
                <span className="rf-footer-profile-icon"><GithubMark /></span>
                <span className="rf-footer-profile-platform">GitHub</span>
                <span className="rf-footer-profile-handle">jjjj786j-coder</span>
                <ArrowUpRight className="ml-auto h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className="rf-footer-profile group" aria-label="LinkedIn profile: M Junaid">
                <span className="rf-footer-profile-icon"><LinkedinMark /></span>
                <span className="rf-footer-profile-platform">LinkedIn</span>
                <span className="rf-footer-profile-handle">M Junaid</span>
                <ArrowUpRight className="ml-auto h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>
            <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-slate-500">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-400" />
              Remote worldwide
            </div>
            <div className="mt-5 flex items-center gap-2 text-xs font-semibold text-slate-500">
              <ShieldCheck className="h-4 w-4 text-brand-300" />
              Security-minded by default
            </div>
          </motion.div>
        </div>

        <div className="rf-footer-bottom flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs font-semibold text-slate-500">
            © {currentYear} {SITE.name}. Built with care and good defaults.
          </p>
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <span className="text-xs font-semibold text-slate-500">Lahore, Pakistan · UTC+5</span>
            <button onClick={scrollToTop} type="button" className="rf-footer-top group cursor-pointer border-none bg-transparent">
              Back to top
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-400 text-ink transition-transform duration-200 group-hover:-translate-y-0.5">
                <ArrowUp className="h-3.5 w-3.5" />
              </span>
            </button>
          </div>
        </div>
      </Container>
    </footer>
  );
}
