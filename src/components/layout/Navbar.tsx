import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import BrandLogo from "../ui/BrandLogo";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const shouldReduceMotion = useReducedMotion();
  const navbarRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileNavigationRef = useRef<HTMLDivElement>(null);
  const hasOpenedMenuRef = useRef(false);

  useEffect(() => {
    let frameId = 0;

    const updateScrollState = () => {
      frameId = 0;
      setIsScrolled(window.scrollY > 64);
    };

    const handleScroll = () => {
      if (frameId === 0) frameId = window.requestAnimationFrame(updateScrollState);
    };

    updateScrollState();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (frameId !== 0) window.cancelAnimationFrame(frameId);
    };
  }, []);

  useEffect(() => {
    let frameId = 0;

    const updateActiveSection = () => {
      frameId = 0;
      const marker = window.scrollY + Math.min(window.innerHeight * 0.35, 240);
      let currentSection = "home";

      navItems.forEach(({ href }) => {
        const section = document.getElementById(href.slice(1));
        const sectionTop = section ? section.getBoundingClientRect().top + window.scrollY : Infinity;
        if (sectionTop <= marker) currentSection = section?.id ?? currentSection;
      });

      setActiveSection((previousSection) =>
        previousSection === currentSection ? previousSection : currentSection
      );
    };

    const handleScroll = () => {
      if (frameId === 0) frameId = window.requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (frameId !== 0) window.cancelAnimationFrame(frameId);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);

    const closeOnOutsidePointer = (event: PointerEvent) => {
      if (!navbarRef.current?.contains(event.target as Node)) setIsOpen(false);
    };

    document.addEventListener("pointerdown", closeOnOutsidePointer);

    const closeOnDesktopResize = () => {
      if (window.matchMedia("(min-width: 768px)").matches) setIsOpen(false);
    };

    window.addEventListener("resize", closeOnDesktopResize);

    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOnOutsidePointer);
      window.removeEventListener("resize", closeOnDesktopResize);
    };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      hasOpenedMenuRef.current = true;
      mobileNavigationRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();
      return;
    }

    if (
      hasOpenedMenuRef.current &&
      menuButtonRef.current?.offsetParent !== null &&
      document.activeElement !== menuButtonRef.current
    ) {
      menuButtonRef.current?.focus();
    }
  }, [isOpen]);

  const handleNavClick = (href: string) => {
    setActiveSection(href.slice(1));
    setIsOpen(false);
  };

  return (
    <div ref={navbarRef} className="pointer-events-none fixed left-0 top-4 z-50 flex w-full flex-col items-center px-4 sm:px-6 lg:px-8">
      <motion.nav
        aria-label="Primary navigation"
        initial={shouldReduceMotion ? false : { opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className={`pointer-events-auto flex w-full max-w-6xl items-center justify-between rounded-full border px-3 transition-all duration-300 ease-out sm:px-4 md:grid md:grid-cols-[1fr_auto_1fr] md:gap-4 lg:px-5
          ${isScrolled
            ? "h-14 border-slate-200/70 bg-white/90 shadow-[0_12px_30px_-24px_rgba(7,16,32,0.38)] backdrop-blur-xl"
            : "h-16 border-white/70 bg-white/75 shadow-[0_10px_26px_-24px_rgba(7,16,32,0.3)] backdrop-blur-lg"
          }`}
      >
        <a
          href="#home"
          onClick={() => handleNavClick("#home")}
          aria-label="SiratStack home"
          className="group flex min-w-0 items-center justify-self-start rounded-full px-2 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
        >
          <BrandLogo className="text-[0.96rem]" />
        </a>

        <div className="hidden items-center justify-self-center gap-0.5 md:flex lg:gap-1">
          {navItems.map((item) => {
            const isActive = activeSection === item.href.slice(1);

            return (
              <a
                key={item.label}
                href={item.href}
                onClick={() => handleNavClick(item.href)}
                aria-current={isActive ? "location" : undefined}
                className={`group relative rounded-full px-3 py-2 text-[0.7rem] font-bold transition-colors duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 lg:px-3.5 lg:text-xs
                  ${isActive ? "text-ink" : "text-slate-500 hover:text-ink"}`}
              >
                <span className="absolute inset-0 -z-10 rounded-full bg-brand-500/0 transition-colors duration-200 group-hover:bg-brand-500/[0.08]" />
                {isActive ? (
                  <motion.span
                    layoutId="replyfrogInspiredUnderline"
                    className="absolute bottom-0.5 left-1/2 h-0.5 w-5/6 -translate-x-1/2 rounded-full bg-brand-500"
                    transition={{ duration: 0.22, ease: "easeInOut" }}
                  />
                ) : (
                  <span className="absolute bottom-0.5 left-1/2 h-0.5 w-0 -translate-x-1/2 rounded-full bg-brand-500 transition-all duration-200 group-hover:w-5/6" />
                )}
                {item.label}
              </a>
            );
          })}
        </div>

        <div className="hidden items-center justify-self-end gap-3 md:flex">
          <span className="hidden items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400 lg:inline-flex">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
            Available
          </span>
          <motion.a
            whileHover={shouldReduceMotion ? undefined : { y: -1, scale: 1.02 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            href="#contact"
            onClick={() => handleNavClick("#contact")}
            className="group/hire inline-flex items-center gap-1.5 rounded-full bg-brand-500 px-4 py-2.5 text-xs font-extrabold text-ink shadow-[0_8px_18px_-14px_rgba(57,173,49,0.85)] transition-all duration-200 hover:bg-brand-400 hover:shadow-[0_12px_24px_-14px_rgba(57,173,49,0.85)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 sm:px-5 sm:text-sm"
          >
            Hire Me
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/hire:-translate-y-0.5 group-hover/hire:translate-x-0.5" />
          </motion.a>
        </div>

        <button
          ref={menuButtonRef}
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          className="rounded-full p-2.5 text-slate-700 transition-colors hover:bg-brand-50 hover:text-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 md:hidden"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </motion.nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            ref={mobileNavigationRef}
            id="mobile-navigation"
            initial={shouldReduceMotion ? false : { opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.2, ease: "easeOut" }}
            role="navigation"
            aria-label="Mobile navigation"
            className="pointer-events-auto mt-2 max-h-[calc(100svh-6rem)] w-full max-w-6xl overflow-y-auto rounded-3xl border border-slate-200/70 bg-white/95 p-3 text-sm font-bold text-slate-700 shadow-[0_18px_38px_-24px_rgba(7,16,32,0.4)] backdrop-blur-xl md:hidden"
          >
            <div className="space-y-1">
              {navItems.map((item) => {
                const isActive = activeSection === item.href.slice(1);

                return (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => handleNavClick(item.href)}
                    aria-current={isActive ? "location" : undefined}
                    className={`flex items-center justify-between rounded-2xl border-l-2 px-4 py-3 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-inset
                      ${isActive
                        ? "border-brand-500 bg-brand-500/10 text-ink"
                        : "border-transparent hover:bg-brand-50 hover:text-brand-700"}`}
                  >
                    {item.label}
                    {isActive && <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />}
                  </a>
                );
              })}
            </div>

            <div className="mt-3 border-t border-slate-100 pt-3">
              <a
                href="#contact"
                onClick={() => handleNavClick("#contact")}
                className="flex items-center justify-center gap-2 rounded-full bg-brand-500 py-3.5 text-sm font-extrabold text-ink shadow-md shadow-brand-500/20 transition-colors hover:bg-brand-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
              >
                Hire Me
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
