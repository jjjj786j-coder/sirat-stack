export default function HeroBackground() {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden">

      {/* Main glow */}
      <div
        className="
        absolute
        left-1/2
        top-20
        h-[300px]
        w-[300px]
        sm:h-[400px]
        sm:w-[400px]
        md:h-[500px]
        md:w-[500px]
        -translate-x-1/2
        rounded-full
        bg-green-500/10
        blur-[120px]
        "
      />

      {/* Grid */}
      <div
        className="
        absolute
        inset-0
        bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),
        linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)]
        bg-[size:60px_60px]
        mask-image
        "
      />

    </div>
  );
}