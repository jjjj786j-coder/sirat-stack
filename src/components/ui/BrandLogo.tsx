import shieldLogo from "../../sirat-stack-logo-crop-shield-transparent.png";

type BrandLogoProps = {
  className?: string;
  tone?: "light" | "dark";
};

export default function BrandLogo({ className = "", tone = "dark" }: BrandLogoProps) {
  const isLight = tone === "light";
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <img
        src={shieldLogo}
        alt="Sirat Stack shield logo"
        className="h-10 w-10 rounded-2xl object-contain shadow-[0_0_14px_rgba(113,221,64,0.6),_0_0_26px_rgba(113,221,64,0.45),_0_0_50px_rgba(113,221,64,0.3)] ring-1 ring-emerald-400/20"
        loading="eager"
      />
      <span className="inline-flex items-end gap-1 text-base leading-none">
        <span className={`font-black italic ${isLight ? "text-white" : "text-slate-950"}`}>Sirat</span>
        <span className={`font-black italic ${isLight ? "text-emerald-400" : "text-emerald-900"}`}>Stack</span>
      </span>
    </span>
  );
}
