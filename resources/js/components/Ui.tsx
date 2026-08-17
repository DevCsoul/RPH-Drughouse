import { ArrowRight } from "lucide-react";

// ── Shared UI primitives ────────────────────────────────────────────────────

/** Inline arrow → used in CTA buttons and "See All" links */
export function ArrowIcon({ className = "w-4 h-4" }: { className?: string }) {
  return <ArrowRight className={className} strokeWidth={2.5} />;
}

/** Pulsing green-dot badge (hero / franchise banner) */
export function Badge({ label }: { label: string }) {
  return (
    <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 mb-6">
      <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
      <span className="text-white/90 text-sm font-medium tracking-wide">
        {label}
      </span>
    </div>
  );
}

/**
 * Large section heading with a green punctuation suffix.
 * e.g. <SectionHeading>About RPh Drughouse</SectionHeading> → "About RPh Drughouse."
 */
export function SectionHeading({
  children,
  punct = ".",
  className = "",
}: {
  children: React.ReactNode;
  punct?: string;
  className?: string;
}) {
  return (
    <h2
      className={`text-4xl md:text-5xl font-black text-gray-900 leading-tight mb-3 ${className}`}
    >
      {children}
      <span className="text-green-500">{punct}</span>
    </h2>
  );
}
