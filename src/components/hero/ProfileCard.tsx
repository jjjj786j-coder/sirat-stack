import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Mail, Check, Copy, MapPin, Briefcase, ArrowRight, RefreshCw } from "lucide-react";
import { motion } from "framer-motion";
import junaidPhoto from "../../assets/images/junaid.webp";
import { SITE } from "../../data/site";

type Profile = {
  name: string;
  role: string;
  location: string;
  email: string;
  github: string;
  linkedin: string;
  image?: string;
  tags: string[];
  bio: string;
};

const profiles: Profile[] = [
  {
    name: SITE.name,
    role: SITE.role,
    location: "Lahore, PK",
    email: SITE.email,
    github: SITE.github,
    linkedin: SITE.linkedin,
    image: junaidPhoto,
    tags: ["React 19 & Next.js", "Laravel & API Security", "OWASP Top 10 Audit", "Bulletproof DB Design"],
    bio: "Building secure React and Laravel architectures with thoughtful design systems.",
  },
  {
    name: "Haseeb",
    role: "Full-Stack Developer",
    location: "Lahore, PK",
    email: SITE.email,
    github: SITE.github,
    linkedin: SITE.linkedin,
    tags: ["Modern Web Experiences", "React & TypeScript", "Reliable API Design", "Clean UI Systems"],
    bio: "Creating dependable digital products with clean interfaces and reliable APIs.",
  },
];

type ProfileFaceProps = {
  profile: Profile;
  time: string;
  tagIndex: number;
  copied: boolean;
  onCopyEmail: () => void;
  onFlip: () => void;
  flipLabel: string;
};

function ProfileFace({
  profile,
  time,
  tagIndex,
  copied,
  onCopyEmail,
  onFlip,
  flipLabel,
}: ProfileFaceProps) {
  const stopCardFlip = (event: React.MouseEvent) => event.stopPropagation();

  return (
    <div className="relative h-full w-full overflow-hidden rounded-full border-2 border-brand-400/80 bg-white/75 shadow-[0_0_60px_20px_rgba(113,221,64,0.6),_0_0_100px_40px_rgba(113,221,64,0.25),_0_0_140px_60px_rgba(113,221,64,0.1),_0_10px_30px_rgba(7,16,32,0.04)] backdrop-blur-xl transition-all duration-300 hover:border-brand-400 hover:bg-white/85">
      <div className="absolute inset-0 z-0 rounded-full bg-gradient-to-b from-brand-400/8 via-transparent to-brand-500/12" />
      <div className="absolute -inset-2 z-0 rounded-full bg-brand-400/30 blur-2xl opacity-70 transition-opacity duration-500" />

      <div className="relative z-20 grid h-full w-full grid-rows-[auto_auto_1fr_auto_auto] items-center px-7 pb-4 pt-5 sm:px-8 sm:pb-5 sm:pt-6">
        <div className="flex items-center justify-center gap-2.5">
          <span className="inline-flex items-center gap-1 rounded-full border border-slate-100 bg-white/90 px-3 py-0.5 font-sans text-[10px] font-bold text-slate-500 shadow-sm sm:text-[11px]">
            <MapPin className="h-3 w-3 stroke-[2.5] text-slate-400" />
            {profile.location}
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
          <span className="inline-flex items-center gap-1 rounded-full border border-slate-100 bg-white/90 px-3 py-0.5 font-sans text-[10px] font-bold text-slate-500 shadow-sm sm:text-[11px]">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-400 opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brand-500" />
            </span>
            {time || "12:00 AM"}
          </span>
        </div>

        <button
          type="button"
          onClick={(event) => {
            stopCardFlip(event);
            onFlip();
          }}
          className="absolute right-6 top-5 z-30 flex h-9 w-9 items-center justify-center rounded-full border border-brand-200 bg-white/90 text-brand-700 shadow-sm transition-all duration-200 hover:rotate-180 hover:border-brand-400 hover:bg-brand-50 hover:shadow-[0_0_18px_rgba(113,221,64,0.45)] active:scale-90 sm:right-7 sm:top-6"
          aria-label={flipLabel}
          title={flipLabel}
        >
          <RefreshCw className="h-4 w-4" />
        </button>

        <div className="relative mx-auto mt-2.5 mb-1.5 flex h-[142px] w-[142px] shrink-0 items-center justify-center isolate sm:h-[152px] sm:w-[152px]">
          <div className="absolute inset-0 animate-pulse rounded-full bg-brand-400/20 blur-md" />
          <div className="absolute -inset-2.5 rounded-full border border-dashed border-brand-400/40 transition-all duration-700" />

          <div className="relative flex h-[130px] w-[130px] items-center justify-center overflow-hidden rounded-full border-2 border-brand-400 bg-white p-1 shadow-[0_0_30px_10px_rgba(113,221,64,0.5),_0_0_50px_16px_rgba(113,221,64,0.15)] transition-all duration-300 sm:h-[140px] sm:w-[140px]">
            <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-slate-100">
              {profile.image ? (
                <img
                  src={profile.image}
                  alt={`${profile.name} headshot`}
                  className="h-full w-full object-cover grayscale contrast-110 transition-all duration-500 hover:grayscale-0"
                />
              ) : (
                <span className="font-display text-5xl font-black text-brand-600" aria-hidden="true">
                  {profile.name.charAt(0)}
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="flex min-h-0 w-full flex-col items-center justify-start gap-1.5 px-2 text-center sm:gap-2">
          <h2 className="relative z-30 font-sans text-2xl font-black uppercase leading-tight tracking-tight text-slate-800 transition-colors duration-200 hover:text-brand-600 sm:text-[1.75rem]">
            {profile.name}
          </h2>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-100 bg-brand-50/80 px-3.5 py-1 font-sans text-[10px] font-extrabold uppercase tracking-wider text-brand-700 shadow-sm sm:text-[11px]">
            <Briefcase className="h-3.5 w-3.5 stroke-[2.5]" />
            {profile.role}
          </span>

          <div className="relative h-5 w-full overflow-hidden sm:h-[22px]">
            <motion.span
              key={`${profile.name}-${tagIndex}`}
              initial={{ y: 8, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="absolute inset-x-0 flex items-center justify-center gap-1 font-mono text-[10px] font-bold uppercase tracking-widest text-slate-400 sm:text-[11px]"
            >
              <span className="font-extrabold text-brand-500">//</span> {profile.tags[tagIndex % profile.tags.length]}
            </motion.span>
          </div>

          <p className="line-clamp-2 max-w-[310px] font-sans text-xs font-semibold leading-snug text-slate-500 sm:max-w-[340px] sm:text-[13px]">
            {profile.bio}
          </p>
        </div>

        <div className="mt-auto flex w-full shrink-0 justify-center gap-3.5 pt-1.5">
          <div className="relative flex-1 group/btn-wrap max-w-[148px] sm:max-w-[162px]">
            <div className="pointer-events-none absolute -inset-2.5 rounded-xl bg-gradient-to-r from-brand-500 to-emerald-400 opacity-75 blur-lg transition duration-300 group-hover/btn-wrap:opacity-100 group-hover/btn-wrap:blur-xl" />
            <Link
              to="/contacts"
              onClick={stopCardFlip}
              className="group/btn relative z-10 inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-brand-300/60 bg-brand-500 py-3 text-[11px] font-extrabold text-slate-950 shadow-[0_4px_20px_rgba(113,221,64,0.55),_0_0_16px_rgba(113,221,64,0.35)] transition-all duration-150 hover:bg-brand-400 hover:shadow-[0_4px_28px_rgba(113,221,64,0.7),_0_0_24px_rgba(113,221,64,0.5)] active:scale-95 sm:py-3.5 sm:text-xs"
            >
              Connect
              <ArrowRight className="h-4 w-4 stroke-[2.5] transition-transform duration-150 group-hover/btn:translate-x-0.5" />
            </Link>
          </div>

          <div className="relative flex-1 group/email-wrap max-w-[148px] sm:max-w-[162px]">
            <div className={`pointer-events-none absolute -inset-2.5 rounded-xl blur-lg transition-all duration-300 ${
              copied
                ? "bg-emerald-400 opacity-100 blur-xl shadow-[0_0_35px_12px_rgba(16,185,129,0.85),_0_0_55px_18px_rgba(16,185,129,0.35)] animate-pulse"
                : "bg-gradient-to-r from-brand-400/75 to-emerald-400/55 opacity-75 group-hover/email-wrap:opacity-100 group-hover/email-wrap:blur-xl"
            }`} />
            <button
              type="button"
              onClick={(event) => {
                stopCardFlip(event);
                onCopyEmail();
              }}
              className={`relative z-10 inline-flex w-full items-center justify-center gap-1.5 rounded-xl border py-3 text-[11px] font-extrabold transition-all duration-150 active:scale-95 sm:py-3.5 sm:text-xs ${
                copied
                  ? "border-emerald-400 bg-emerald-50/90 text-emerald-700 shadow-[0_0_24px_7px_rgba(16,185,129,0.55)]"
                  : "border-slate-200 bg-white/60 text-slate-650 backdrop-blur-sm hover:border-brand-400/80 hover:text-brand-800 hover:shadow-[0_0_18px_5px_rgba(113,221,64,0.4)]"
              }`}
              title="Copy email"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 stroke-[3] text-emerald-600" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 stroke-[2.5] text-slate-400" />
                  Email
                </>
              )}
            </button>
          </div>
        </div>

        <div className="flex shrink-0 justify-center gap-4 pt-2 sm:gap-5">
          {[
            {
              href: profile.github,
              title: "GitHub",
              svg: (
                <svg className="h-4 w-4 stroke-[2.5]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                  <path d="M9 18c-4.51 2-5-2-7-2" />
                </svg>
              ),
            },
            {
              href: profile.linkedin,
              title: "LinkedIn",
              svg: (
                <svg className="h-4 w-4 stroke-[2.5]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              ),
            },
            { href: `mailto:${profile.email}`, title: "Email", svg: <Mail className="h-4 w-4 stroke-[2.5]" /> },
          ].map((social) => (
            <a
              key={social.title}
              href={social.href}
              target={social.title !== "Email" ? "_blank" : undefined}
              rel={social.title !== "Email" ? "noopener noreferrer" : undefined}
              onClick={stopCardFlip}
              className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white/60 text-slate-400 shadow-[0_0_10px_rgba(113,221,64,0.2)] backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-400 hover:bg-white hover:text-brand-700 hover:shadow-[0_0_22px_7px_rgba(113,221,64,0.5)] active:translate-y-0 sm:h-11 sm:w-11"
              title={social.title}
            >
              {social.svg}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ProfileCard() {
  const [isFlipped, setIsFlipped] = useState(false);
  const [copied, setCopied] = useState(false);
  const [time, setTime] = useState("");
  const [tagIndex, setTagIndex] = useState(0);

  useEffect(() => {
    const updateTime = () => {
      const options: Intl.DateTimeFormatOptions = {
        timeZone: "Asia/Karachi",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      };
      setTime(new Intl.DateTimeFormat("en-US", options).format(new Date()));
    };

    updateTime();
    const timeInterval = setInterval(updateTime, 30000);
    const flipInterval = setInterval(() => {
      setIsFlipped((previous) => !previous);
    }, 5000);
    const tagInterval = setInterval(() => {
      setTagIndex((previous) => (previous + 1) % profiles[0].tags.length);
    }, 3500);

    return () => {
      clearInterval(timeInterval);
      clearInterval(flipInterval);
      clearInterval(tagInterval);
    };
  }, []);

  const flipCard = () => setIsFlipped((previous) => !previous);

  const handleCardKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget) return;

    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      flipCard();
    }
  };

  const handleCopyEmail = () => {
    void navigator.clipboard?.writeText(profiles[isFlipped ? 1 : 0].email);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative mx-auto flex h-[340px] w-[340px] max-w-[92vw] max-h-[92vw] select-none items-center justify-center sm:h-[400px] sm:w-[400px] md:h-[480px] md:w-[480px] lg:h-[520px] lg:w-[520px]">
      <div className="pointer-events-none absolute h-[360px] w-[360px] animate-pulse rounded-full bg-brand-400/25 blur-[80px] sm:h-[480px] sm:w-[480px] md:h-[548px] md:w-[548px] lg:h-[598px] lg:w-[598px]" />
      <div className="pointer-events-none absolute h-[320px] w-[320px] animate-pulse rounded-full bg-emerald-400/20 blur-[60px] sm:h-[380px] sm:w-[380px] md:h-[456px] md:w-[456px] lg:h-[494px] lg:w-[494px]" />
      <div className="pointer-events-none absolute flex items-center justify-center">
        <div className="absolute h-[335px] w-[335px] animate-[spin_55s_linear_infinite] rounded-full border border-dashed border-slate-200 sm:h-[400px] sm:w-[400px] md:h-[480px] md:w-[480px] lg:h-[520px] lg:w-[520px]" />
        <div className="absolute h-[320px] w-[320px] animate-[spin_30s_linear_infinite_reverse] rounded-full border-[1.5px] border-dashed border-brand-500/70 shadow-[0_0_30px_rgba(113,221,64,0.45)] sm:h-[380px] sm:w-[380px] md:h-[460px] md:w-[460px] lg:h-[498px] lg:w-[498px]" />
      </div>
      <div className="pointer-events-none absolute h-[325px] w-[325px] animate-pulse rounded-full bg-gradient-to-br from-brand-400/60 via-emerald-400/40 to-brand-500/50 opacity-90 blur-2xl sm:h-[375px] sm:w-[375px] md:h-[452px] md:w-[452px] lg:h-[490px] lg:w-[490px]" />

      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="relative z-10 h-[328px] w-[328px] sm:h-[380px] sm:w-[380px] md:h-[448px] md:w-[448px] lg:h-[486px] lg:w-[486px]"
      >
        <div
          role="button"
          tabIndex={0}
          aria-label={`Flip profile card to show ${isFlipped ? profiles[0].name : profiles[1].name}`}
          onClick={flipCard}
          onKeyDown={handleCardKeyDown}
          className="relative h-full w-full cursor-pointer outline-none focus-visible:ring-4 focus-visible:ring-brand-400/60 focus-visible:ring-offset-4"
          style={{ perspective: "1600px" }}
        >
          <motion.div
            animate={{ rotateY: isFlipped ? 180 : 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="relative h-full w-full"
            style={{ transformStyle: "preserve-3d" }}
          >
            <div
              className="absolute inset-0"
              aria-hidden={isFlipped}
              style={{ backfaceVisibility: "hidden", pointerEvents: isFlipped ? "none" : "auto" }}
            >
              <ProfileFace
                profile={profiles[0]}
                time={time}
                tagIndex={tagIndex}
                copied={copied}
                onCopyEmail={handleCopyEmail}
                onFlip={flipCard}
                flipLabel={`Show ${profiles[1].name}`}
              />
            </div>
            <div
              className="absolute inset-0"
              aria-hidden={!isFlipped}
              style={{ backfaceVisibility: "hidden", pointerEvents: isFlipped ? "auto" : "none", transform: "rotateY(180deg)" }}
            >
              <ProfileFace
                profile={profiles[1]}
                time={time}
                tagIndex={tagIndex}
                copied={copied}
                onCopyEmail={handleCopyEmail}
                onFlip={flipCard}
                flipLabel={`Show ${profiles[0].name}`}
              />
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
