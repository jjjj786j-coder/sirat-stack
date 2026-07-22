import type { ReactNode } from "react";
import { typography } from "../../styles/typography";
import { motion } from "framer-motion";

interface SectionTitleProps {
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
  textColor?: string;
}

export default function SectionTitle({
  eyebrow,
  title,
  description,
  align = "left",
  textColor = "text-ink",
}: SectionTitleProps) {
  const alignment = align === "center" ? "mx-auto text-center" : "";
  const eyebrowColor = textColor === "text-white" ? "text-brand-300" : "text-brand-600";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={["max-w-3xl", alignment].join(" ")}
    >
      {eyebrow && (
        <p className={`text-xs font-black uppercase tracking-[0.2em] ${eyebrowColor} mb-3 font-sans`}>
          {eyebrow}
        </p>
      )}

      <h2 className={`${typography.h2} ${textColor}`}>{title}</h2>

      {description && (
        <p
          className={`
          ${typography.body}
          ${textColor === "text-white" ? "text-slate-300" : "text-slate-600"}
          mt-4
        `}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}
