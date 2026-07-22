import type { ReactNode } from "react";
import clsx from "clsx";
import { typography } from "../../styles/typography";
import { motion } from "framer-motion";

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  textColor?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  textColor = "text-ink",
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={clsx(
        "mb-12",
        align === "center" ? "text-center" : "text-left"
      )}
    >
      {eyebrow && (
        <p className="mb-3 text-xs font-black uppercase tracking-[0.2em] text-brand-600">
          {eyebrow}
        </p>
      )}

      <h2 className={`${typography.h2} ${textColor}`}>
        {title}
      </h2>

      {description && (
        <p className={clsx(
          "mx-auto mt-4 max-w-2xl text-base sm:text-lg leading-relaxed font-medium font-sans",
          textColor === "text-white" ? "text-slate-300" : "text-slate-500"
        )}>
          {description}
        </p>
      )}
    </motion.div>
  );
}