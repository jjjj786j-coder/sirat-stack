import Container from "../ui/Container";
import Button from "../ui/Button";

export default function Hero() {
  return (
    <section className="flex min-h-[calc(100vh-80px)] items-center">
      <Container>
        <div className="max-w-3xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
            Frontend React Developer
          </p>

          <h1 className="text-5xl font-bold leading-tight text-white md:text-7xl">
            Building modern web experiences that are fast, accessible, and production-ready.
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-400">
            I'm Junaid, a React developer focused on creating clean, responsive,
            and high-performance web applications with modern technologies.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Button>View Projects</Button>

            <Button variant="outline">
              Download CV
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}