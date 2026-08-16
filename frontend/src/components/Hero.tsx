export default function Hero() {
const overlayClass = 'absolute inset-0 bg-linear-to-r from-blue-950/80 via-blue-900/60 to-transparent'

  return (
    <section
      id="home"
      className="relative w-full h-screen min-h-150 flex items-center justify-center overflow-hidden"
    >
      {/* ── Video Background ── */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src="/videos/RPH-Drughouse-AVP.mp4"
        autoPlay
        muted
        loop
        playsInline
      />

      {/* ── Dark Gradient Overlay ── */}
      <div className={overlayClass} />

      {/* ── Hero Content ── */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="max-w-xl">

          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 mb-6">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-white/90 text-sm font-medium tracking-wide">
              Your Trusted Community Pharmacy
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-5xl md:text-6xl font-black text-white leading-tight mb-4 tracking-tight">
            Sa RPh Drughouse,{' '}
            Alaga kang <span className="text-green-400">Tunay</span>{' '}
          </h1>

          {/* Subheadline */}
          <p className="text-white/75 text-lg md:text-xl leading-relaxed mb-8 max-w-md">
            Providing affordable, accessible, and quality medicines to every Filipino family nationwide.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-3">
            <a
              href="#branches"
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors shadow-lg shadow-blue-900/40"
            >
              Find a Branch
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>
            <a
              href="#services"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
            >
              Our Services
            </a>
          </div>


        </div>
      </div>

      {/* ── Scroll Indicator ── */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/50">
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <svg
          width="20" height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          className="animate-bounce"
        >
          <path d="M12 5v14M5 12l7 7 7-7"/>
        </svg>
      </div>
    </section>
  )
}
