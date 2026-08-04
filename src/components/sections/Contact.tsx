import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  CheckCircle,
  MapPin,
  RefreshCw,
  Send,
  ShieldCheck,
} from "lucide-react";
import { SITE } from "../../data/site";
import { EASE_OUT, viewport } from "../../lib/motion";
import Section from "../ui/Section";
import GmailMark from "../ui/GmailMark";

type Captcha = { num1: number; num2: number; sum: number };

function createCaptcha(): Captcha {
  const num1 = Math.floor(Math.random() * 10) + 1;
  const num2 = Math.floor(Math.random() * 10) + 1;
  return { num1, num2, sum: num1 + num2 };
}

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    projectType: "",
    timeline: "",
    message: "",
    captchaAnswer: "",
  });
  const [captcha, setCaptcha] = useState<Captcha>(createCaptcha);
  const [status, setStatus] = useState<"idle" | "sending" | "success">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const shouldReduceMotion = useReducedMotion();

  const generateCaptcha = () => {
    setCaptcha(createCaptcha());
    setFormData((prev) => ({ ...prev, captchaAnswer: "" }));
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMsg) setErrorMsg("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!formData.captchaAnswer.trim()) {
      setErrorMsg("Please answer the quick verification question to submit your brief.");
      return;
    }

    if (parseInt(formData.captchaAnswer, 10) !== captcha.sum) {
      setErrorMsg("That verification answer doesn’t match. A fresh question is ready.");
      generateCaptcha();
      return;
    }

    setStatus("sending");
    setTimeout(() => {
      setStatus("success");
      setFormData({ name: "", email: "", projectType: "", timeline: "", message: "", captchaAnswer: "" });
      setCaptcha(createCaptcha());
    }, 1800);
  };

  const isVerified = parseInt(formData.captchaAnswer, 10) === captcha.sum;

  return (
    <Section id="contact" className="home-section-about rf-contact-section relative overflow-hidden">
      <div aria-hidden="true" className="rf-contact-grid absolute inset-0" />
      <motion.div
        aria-hidden="true"
        className="rf-contact-orb rf-contact-orb-one"
        animate={shouldReduceMotion ? undefined : { x: [0, 16, 0], y: [0, -12, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden="true"
        className="rf-contact-orb rf-contact-orb-two"
        animate={shouldReduceMotion ? undefined : { x: [0, -12, 0], y: [0, 14, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col gap-6">
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewport}
          transition={{ duration: 0.6, ease: EASE_OUT }}
          className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <div className="mb-2 flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.2em] text-brand-300">
              <span className="h-2 w-2 rounded-full bg-brand-500 shadow-[0_0_0_4px_rgba(113,221,64,0.14)]" />
              Start a conversation
            </div>
            <h2 className="font-display text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl">
              Let’s build something that
              <span className="relative mx-2 inline-block text-brand-300">
                holds up.
                <span className="rf-contact-underline" aria-hidden="true" />
              </span>
            </h2>
            <p className="mt-2 max-w-xl text-sm font-medium leading-relaxed text-slate-300">
              Tell me what you’re working on. I’ll reply within 24 hours with a clear scope and realistic timeline.
            </p>
          </div>

          <div className="rf-contact-availability shrink-0">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-500/20 text-brand-300">
              <Check className="h-3.5 w-3.5" strokeWidth={3} />
            </span>
            <div>
              <p className="text-[9px] font-black uppercase tracking-[0.16em] text-slate-400">
                Availability
              </p>
              <p className="mt-0.5 text-xs font-extrabold text-white">
                Open for select projects
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewport}
          transition={{ duration: 0.65, delay: shouldReduceMotion ? 0 : 0.1, ease: EASE_OUT }}
          className="rf-contact-shell grid lg:grid-cols-[0.8fr_1.2fr]"
        >
          <div className="rf-contact-aside relative flex flex-col justify-between gap-6 overflow-hidden p-6 sm:p-8">
            <div aria-hidden="true" className="rf-contact-aside-glow" />
            <div className="relative z-10">
              <div className="mb-4 flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-brand-300/25 bg-brand-300/10 text-brand-300">
                  <ShieldCheck className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[9px] font-black uppercase tracking-[0.2em] text-brand-300">
                    Let’s talk
                  </p>
                  <p className="font-mono text-[10px] font-bold text-slate-500">
                    YOUR NEXT MOVE / 01
                  </p>
                </div>
              </div>

              <h3 className="max-w-xs font-display text-2xl font-black leading-snug tracking-tight text-white sm:text-3xl">
                A good brief is where good work begins.
              </h3>
              <p className="mt-3 max-w-xs text-xs font-medium leading-relaxed text-slate-400">
                Whether it’s a product build, security audit, or API integration,
                we’ll turn moving parts into a practical plan.
              </p>
            </div>

            <div className="relative z-10 space-y-2">
              {[
                ["01", "Share the context", "What are you building?"],
                ["02", "Find the signal", "We align on scope."],
                ["03", "Make it real", "You get a clear next step."],
              ].map(([number, title, text], index) => (
                <motion.div
                  key={number}
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={viewport}
                  transition={{ duration: 0.45, delay: shouldReduceMotion ? 0 : 0.18 + index * 0.08, ease: EASE_OUT }}
                  className="rf-contact-step"
                >
                  <span className="font-mono text-[10px] font-bold text-brand-300">{number}</span>
                  <div>
                    <p className="text-xs font-extrabold text-slate-200">{title}</p>
                    <p className="text-[11px] font-medium text-slate-500">{text}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="relative z-10 space-y-2 border-t border-white/10 pt-4">
              <a
                href={`mailto:${SITE.email}`}
                className="rf-contact-link group"
              >
                <span className="rf-contact-link-icon">
                  <GmailMark className="h-3.5 w-3.5" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[9px] font-bold uppercase tracking-wider text-slate-500">Email</span>
                  <span className="block truncate text-xs font-bold text-slate-200 transition-colors group-hover:text-brand-300">{SITE.email}</span>
                </span>
                <ArrowUpRight className="ml-auto h-3.5 w-3.5 text-slate-500 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-300" />
              </a>
              <div className="rf-contact-link">
                <span className="rf-contact-link-icon rf-contact-link-icon-muted">
                  <MapPin className="h-3.5 w-3.5" />
                </span>
                <span>
                  <span className="block text-[9px] font-bold uppercase tracking-wider text-slate-500">Location</span>
                  <span className="block text-xs font-bold text-slate-200">{SITE.location}</span>
                </span>
              </div>
            </div>

            <p className="relative z-10 text-[11px] font-semibold text-slate-500">
              Free consultation · Remote worldwide · Response within 24h
            </p>
          </div>

          <div className="rf-contact-form-area border-t border-brand-400/15 p-6 sm:p-8 lg:border-t-0 lg:border-l">
            <AnimatePresence mode="wait">
              {status === "success" ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.96, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98, y: -12 }}
                  transition={{ duration: 0.5, ease: EASE_OUT }}
                  className="rf-contact-success"
                >
                  <div className="rf-contact-success-icon">
                    <CheckCircle className="h-7 w-7" />
                  </div>
                  <p className="text-xs font-black uppercase tracking-[0.2em] text-brand-300">Transmission complete</p>
                  <h3 className="font-display text-2xl font-black text-white">Message received.</h3>
                  <p className="max-w-sm text-sm font-medium leading-6 text-slate-300">
                    Thanks for reaching out. I’ll review the details and get back
                    to you shortly with the next step.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-2 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-bold text-white transition-colors hover:border-brand-400 hover:bg-white/15 hover:text-brand-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
                  >
                    Send another message
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="rf-contact-form"
                >
                  <div className="mb-4 flex items-center justify-between gap-4 border-b border-brand-400/20 pb-3">
                    <div>
                      <p className="font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-brand-300">02 — Project brief</p>
                      <h3 className="mt-1 font-display text-xl font-black tracking-tight text-white sm:text-2xl">What are we solving?</h3>
                    </div>
                    <span className="hidden rounded-full border border-brand-400/25 bg-white/10 px-2.5 py-1 text-[10px] font-bold text-brand-300 sm:block">Takes ~2 minutes</span>
                  </div>

                  {errorMsg && (
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      role="alert"
                      className="mb-4 rounded-xl border border-red-200 bg-red-50 p-3 text-xs font-semibold leading-5 text-red-700"
                    >
                      {errorMsg}
                    </motion.div>
                  )}

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rf-contact-field">
                      <label htmlFor="name">Your name <span aria-hidden="true">*</span></label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        autoComplete="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Jane Smith"
                      />
                    </div>
                    <div className="rf-contact-field">
                      <label htmlFor="email">Work email <span aria-hidden="true">*</span></label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        autoComplete="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@company.com"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rf-contact-field">
                      <label htmlFor="projectType">What do you need? <span aria-hidden="true">*</span></label>
                      <select id="projectType" name="projectType" required value={formData.projectType} onChange={handleChange}>
                        <option value="" disabled>Select a service</option>
                        <option value="product-build">Product build</option>
                        <option value="frontend">Frontend engineering</option>
                        <option value="backend-api">Backend or API integration</option>
                        <option value="security-audit">Security audit</option>
                        <option value="other">Something else</option>
                      </select>
                    </div>
                    <div className="rf-contact-field">
                      <label htmlFor="timeline">Ideal timeline <span aria-hidden="true">*</span></label>
                      <select id="timeline" name="timeline" required value={formData.timeline} onChange={handleChange}>
                        <option value="" disabled>When do you want to start?</option>
                        <option value="asap">As soon as possible</option>
                        <option value="one-month">Within 1 month</option>
                        <option value="one-three-months">1–3 months</option>
                        <option value="exploring">Just exploring</option>
                      </select>
                    </div>
                  </div>

                  <div className="rf-contact-field">
                    <label htmlFor="message">Project context <span aria-hidden="true">*</span></label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={3}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="What are you building, where are you stuck, and what would a great outcome look like?"
                    />
                    <p className="rf-contact-helper">A little context helps me make the first reply useful.</p>
                  </div>

                  <div className="rf-contact-verification">
                    <div>
                      <label htmlFor="captchaAnswer">Quick verification <span aria-hidden="true">*</span></label>
                      <div className="mt-1.5 flex items-center gap-2">
                        <span className="rf-contact-equation" aria-label={`What is ${captcha.num1} plus ${captcha.num2}`}>
                          {captcha.num1} <span>+</span> {captcha.num2} <span>=</span> ?
                        </span>
                        <button
                          type="button"
                          onClick={generateCaptcha}
                          className="rf-contact-refresh"
                          title="Generate a new question"
                          aria-label="Generate a new verification question"
                        >
                          <RefreshCw className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                    <input
                      type="number"
                      id="captchaAnswer"
                      name="captchaAnswer"
                      required
                      inputMode="numeric"
                      value={formData.captchaAnswer}
                      onChange={handleChange}
                      placeholder="Answer"
                      className={isVerified ? "is-verified" : ""}
                    />
                  </div>

                  <motion.button
                    type="submit"
                    disabled={status === "sending"}
                    whileHover={status !== "sending" ? { y: -1 } : undefined}
                    whileTap={status !== "sending" ? { scale: 0.99 } : undefined}
                    className={`rf-contact-submit ${isVerified ? "is-ready" : ""}`}
                  >
                    {status === "sending" ? (
                      <>
                        <span className="inline-block h-3.5 w-3.5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                        Sending your brief...
                      </>
                    ) : (
                      <>
                        Send project brief
                        <Send className="h-3.5 w-3.5" />
                      </>
                    )}
                  </motion.button>
                  <p className="text-center text-[10px] font-semibold text-slate-400">
                    Your details stay private and are only used to reply to your message.
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
