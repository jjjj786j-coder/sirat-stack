import { useEffect, useRef, useState } from "react";
import { animate, useInView, useMotionValue } from "framer-motion";

export default function Counter({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const numericValue = parseFloat(value.replace(/[^0-9.]/g, "")) || 0;
  const suffix = value.replace(/[0-9.]/g, "");
  const decimals = /\.\d/.test(value) ? 1 : 0;
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const motionValue = useMotionValue(0);
  const [display, setDisplay] = useState(`0${suffix}`);

  useEffect(() => {
    if (!isInView) return;

    if (numericValue === 0) {
      setDisplay(`0${suffix}`);
      return;
    }

    const controls = animate(motionValue, numericValue, {
      duration: 1.8,
      ease: "easeOut",
      onUpdate: (latest) => {
        setDisplay(latest.toFixed(decimals) + suffix);
      },
    });

    return () => controls.stop();
  }, [isInView, numericValue, suffix, decimals, motionValue]);

  return <span ref={ref}>{display}</span>;
}
