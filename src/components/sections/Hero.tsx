import Container from "../ui/Container";
import Button from "../ui/Button";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-zinc-950 pt-20">
      {/* Background Glow */}
      <div className="absolute left-0 top-0 h-[500px] w-[500px] rounded-full bg-indigo-600/20 blur-[140px]" />

      <div className="absolute right-0 top-20 h-[450px] w-[450px] rounded-full bg-cyan-500/10 blur-[140px]" />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.05),transparent_60%)]" />

      <Container className="relative z-10">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Left */}
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-green-500/20 bg-green-500/10 px-4 py-2 text-sm text-green-400">
              <span className="h-2 w-2 rounded-full bg-green-400" />
              Available for Freelance & Full-Time
            </div>

       <h1 className="max-w-3xl text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
  Hi, I'm Junaid
  <br />
  <span className="bg-gradient-to-r from-indigo-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
    React & Laravel
Developer
  </span>
  <br />
 
Crafting premium web experiences
for businesses worldwide.
</h1>
        <p className="mt-8 max-w-xl text-lg leading-8 text-zinc-400">
  I design and develop fast, scalable, and accessible web applications
  using React, TypeScript, Laravel, and Tailwind CSS—turning ideas into
  polished digital products with clean code and exceptional user
  experiences.
</p>
<div className="mt-10 flex flex-wrap gap-4">
  <Button variant="primary">
    View Projects
  </Button>

 <Button variant="secondary">
  Contact Me
</Button>
</div>

<div className="mt-10 flex flex-wrap gap-3">
  {["React", "TypeScript", "Laravel", "Tailwind CSS"].map((tech) => (
    <span
      key={tech}
      className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-300 backdrop-blur"
    >
      {tech}
    </span>
  ))}
</div>

</div> {/* ← Left column ends here */}
{/* Right */}
<div className="relative">
  {/* Glow */}
  <div className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-indigo-500/20 via-cyan-500/20 to-blue-500/20 blur-2xl" />

  {/* Card */}
  <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-zinc-900/80 shadow-2xl backdrop-blur-xl">

    {/* Terminal Header */}
    <div className="flex items-center gap-2 border-b border-white/10 px-5 py-4">
      <span className="h-3 w-3 rounded-full bg-red-500"></span>
      <span className="h-3 w-3 rounded-full bg-yellow-500"></span>
      <span className="h-3 w-3 rounded-full bg-green-500"></span>

      <span className="ml-4 text-sm text-zinc-400">
        developer.ts
      </span>
    </div>

    {/* Code */}
    <div className="p-6 font-mono text-sm leading-8">

      <div>
        <span className="text-purple-400">const</span>{" "}
        <span className="text-blue-400">developer</span>{" "}
        <span className="text-white">=</span>{" "}
        <span className="text-yellow-400">{"{"}</span>
      </div>

      <div className="ml-6">
        <span className="text-cyan-400">name</span>
        <span className="text-white">:</span>{" "}
        <span className="text-green-400">"Junaid"</span>,
      </div>

      <div className="ml-6">
        <span className="text-cyan-400">role</span>
        <span className="text-white">:</span>{" "}
        <span className="text-green-400">
          "Frontend Developer"
        </span>,
      </div>

      <div className="ml-6">
        <span className="text-cyan-400">location</span>
        <span className="text-white">:</span>{" "}
        <span className="text-green-400">
          "Pakistan"
        </span>,
      </div>

      <div className="ml-6">
        <span className="text-cyan-400">available</span>
        <span className="text-white">:</span>{" "}
        <span className="text-orange-400">true</span>,
      </div>

      <div className="ml-6">
        <span className="text-cyan-400">stack</span>
        <span className="text-white">:</span>{" "}
        <span className="text-yellow-400">[</span>
      </div>

      <div className="ml-12 text-green-400">
        "React", "TypeScript", "Laravel", "Tailwind CSS"
      </div>

      <div className="ml-6 text-yellow-400">]</div>

      <div className="text-yellow-400">{"}"}</div>

    </div>
  </div>
</div>
        </div>
      </Container>
    </section>
  );
}