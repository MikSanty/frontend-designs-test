import Ornament from "./Ornament";

export default function Hero() {
  return (
    <section className="hero-section relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          id="heroBgImg"
          src="https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=1920&q=85&auto=format"
          alt="Luxury timepiece by Atelier Voss"
          className="w-full h-full object-cover brightness-[0.6] saturate-[0.85]"
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_80%_at_50%_45%,rgba(28,25,23,0.25)_0%,rgba(28,25,23,0.7)_100%)]" />
        <div className="absolute bottom-0 left-0 right-0 h-[30%] bg-gradient-to-t from-cream to-transparent z-[1]" />
      </div>

      <div className="relative z-[2] text-center max-w-[800px] px-8">
        <div className="hero-est text-[0.6rem] tracking-[0.4em] uppercase text-gold-light mb-6">
          Geneva, Switzerland &mdash; Since 1887
        </div>
        <h1 className="hero-title font-display text-[clamp(3rem,7.5vw,6rem)] font-light leading-[0.95] text-warm-white tracking-tight italic">
          <strong className="font-semibold not-italic">Voss</strong>
          <br />
          The Art of Time
        </h1>
        <p className="hero-sub text-[clamp(0.85rem,1.1vw,1rem)] font-light leading-[1.8] text-warm-white/75 max-w-[500px] mx-auto mt-6">
          Five generations of master watchmakers, devoted to creating timepieces
          that transcend precision and become legacy.
        </p>
        <div className="hero-divider my-8">
          <Ornament light />
        </div>
        <div className="hero-buttons flex gap-3 justify-center flex-wrap md:flex-nowrap">
          <a
            href="#collection"
            className="inline-flex items-center gap-2.5 px-8 py-3.5 text-[0.72rem] font-semibold tracking-[0.1em] uppercase bg-navy text-cream rounded-full transition-all duration-400 shadow-[0_4px_20px_rgba(27,42,74,0.3)] hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(27,42,74,0.4)] relative overflow-hidden group"
          >
            <span className="relative z-[1]">Explore Collection</span>
            <iconify-icon
              icon="solar:arrow-right-linear"
              width="16"
              height="16"
              className="relative z-[1]"
            />
            <span className="absolute inset-0 bg-gradient-to-br from-navy-deep to-navy opacity-0 group-hover:opacity-100 transition-opacity duration-400 rounded-full" />
          </a>
          <a
            href="#heritage"
            className="inline-flex items-center gap-2.5 px-8 py-3.5 text-[0.72rem] font-medium tracking-[0.1em] uppercase border border-warm-white/30 text-warm-white rounded-full transition-all duration-300 backdrop-blur-sm hover:bg-warm-white/10 hover:border-warm-white/50"
          >
            <iconify-icon icon="solar:play-bold-duotone" width="16" height="16" />
            <span>Our Legacy</span>
          </a>
        </div>
      </div>
    </section>
  );
}
