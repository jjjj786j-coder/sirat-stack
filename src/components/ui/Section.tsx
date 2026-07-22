import type { ReactNode } from "react";
import Container from "./Container";

type SectionProps = {
  id?: string;
  className?: string;
  children: ReactNode;
};

export default function Section({
  id,
  className = "",
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      className={[
        "scroll-mt-28",
        "py-24",
        "sm:py-28",
        "lg:py-32",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <Container>
        {children}
      </Container>
    </section>
  );
}
