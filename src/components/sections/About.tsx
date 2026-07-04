import Section from "../ui/Section";
import SectionTitle from "../ui/SectionTitle";
const stats = [
  {
    value: "Frontend",
    label: "React, TypeScript & Next.js",
  },
  {
    value: "Backend",
    label: "Laravel, PHP & REST APIs",
  },
  {
    value: "UI/UX",
    label: "Responsive & Accessible Design",
  },
  {
    value: "Goal",
    label: "Building products users love",
  },
];
export default function About() {
  return (
    <Section id="about">
      <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
        {/* Left */}
        <div>
          <SectionTitle
            eyebrow="About Me"
            title="Building websites that are fast, modern, and user-focused."
            description="I'm Junaid, a React and Laravel developer who enjoys turning ideas into clean, scalable web applications. I focus on performance, responsive design, accessibility, and writing maintainable code."
          />

          <p className="mt-8 text-zinc-400 leading-8">
            My goal is simple: create products that not only look great,
            but also provide an excellent experience for users and are
            easy for developers to maintain. I'm continuously learning
            modern technologies and best practices to improve my craft.
          </p>
        </div>

        {/* Right */}
        <div className="grid grid-cols-2 gap-6">
          {stats.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur"
            >
              <h3 className="text-3xl font-bold text-white">
                {item.value}
              </h3>

              <p className="mt-2 text-zinc-400">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}