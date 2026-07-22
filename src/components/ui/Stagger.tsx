import { motion } from "framer-motion";
import {
  staggerContainer,
  fadeUp,
  transition,
  viewport,
} from "../../lib/motion";

type StaggerProps = {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  delayChildren?: number;
  /** Hero / navbar: animate on mount */
  mount?: boolean;
};

export function Stagger({
  children,
  className,
  stagger = 0.1,
  delayChildren = 0.08,
  mount = false,
}: StaggerProps) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      {...(mount ? { animate: "visible" } : { whileInView: "visible", viewport })}
      variants={staggerContainer(stagger, delayChildren)}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div variants={fadeUp} transition={transition.smooth} className={className}>
      {children}
    </motion.div>
  );
}
