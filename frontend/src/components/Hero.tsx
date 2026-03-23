import { ChevronDown } from "lucide-react";
import { ArrowIcon, Badge } from "./Ui";
import { useSmoothScroll } from "../hooks/useSmoothScroll";

export default function Hero() {
  const scrollTo = useSmoothScroll(72);

  const handleClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    e.preventDefault();
    scrollTo(href);
  };

  return (
    <section
      id="home"
      className="relative w-full h-screen min-h-150 flex items-center justify-center overflow-hidden"
    >
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src="/videos/RPH-Drughouse-AVP.mp4"
        autoPlay
        muted
        loop
        playsInline
      />
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-linear-to-r from-blue-950/85 via-blue-900/60 to-transparent" />

      {/* Animated content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="max-w-xl">
          {/* Badge — fade + slide in */}
          <div className="hero-anim hero-anim-1">
            <Badge label="Your Trusted Community Pharmacy" />
          </div>

          {/* Headline — fade + slide in */}
          <h1 className="hero-anim hero-anim-2 text-5xl md:text-6xl font-black text-white leading-tight mb-4 tracking-tight">
            Sa RPh Drughouse, Alaga kang{" "}
            <span className="text-green-500">Tunay</span>
          </h1>

          {/* Subtext — fade + slide in */}
          <p className="hero-anim hero-anim-3 text-white/75 text-lg md:text-xl leading-relaxed mb-8 max-w-md">
            Providing affordable, accessible, and quality medicines to every
            Filipino family nationwide.
          </p>

          {/* CTA Buttons — fade + scale in */}
          <div className="hero-anim hero-anim-4 flex flex-wrap gap-3">
            <a
              href="#branches"
              onClick={(e) => handleClick(e, "#branches")}
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors shadow-lg shadow-blue-900/40 hover:scale-[1.03] active:scale-[0.98] duration-150"
            >
              Find a Branch
              <ArrowIcon />
            </a>
            <a
              href="#services"
              onClick={(e) => handleClick(e, "#services")}
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 text-white font-semibold px-6 py-3 rounded-lg transition-colors hover:scale-[1.03] active:scale-[0.98] duration-150"
            >
              Our Services
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hero-anim hero-anim-5 absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/50">
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <ChevronDown size={20} className="animate-bounce" />
      </div>
    </section>
  );
}
