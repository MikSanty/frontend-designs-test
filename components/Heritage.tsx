const stats = [
  { value: 137, label: "Years of Heritage" },
  { value: 48, label: "In-House Calibres" },
  { value: 5, label: "Generations" },
];

export default function Heritage() {
  return (
    <section
      id="heritage"
      className="heritage-section relative min-h-[60vh] flex items-center overflow-hidden scroll-mt-20"
    >
      <div className="absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          id="heritageBgImg"
          src="https://images.unsplash.com/photo-1581783898377-1c85bf937427?w=1920&q=80&auto=format"
          alt="Atelier Voss workshop"
          className="w-full h-[120%] object-cover brightness-[0.45] saturate-75 absolute -top-[10%] left-0"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-transparent to-transparent" />
      </div>

      <div className="absolute top-0 left-0 right-0 h-[60px] bg-gradient-to-b from-black/60 to-transparent z-[1]" />
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-cream to-transparent z-[1]" />

      <div className="relative z-[2] mx-auto max-w-[1340px] px-[clamp(1.5rem,5vw,4rem)] py-[clamp(4rem,8vw,6rem)] w-full">
        <div className="max-w-[550px]">
        <div
          className="text-[0.6rem] tracking-[0.3em] uppercase text-gold-light font-semibold mb-6 reveal-up"
        >
          Our Heritage
        </div>
        <h2 className="font-display text-[clamp(2rem,4vw,3rem)] font-light italic leading-[1.15] text-warm-white mb-6 reveal-up fd1">
          <strong className="font-semibold not-italic">137 years</strong> of
          quiet mastery
        </h2>
        <p className="text-[0.9rem] font-light leading-[1.9] text-warm-white/70 mb-10 reveal-up fd2">
          Our manufacture occupies the same lakeside workshops Friedrich Voss
          chose in 1887. Here, beneath vaulted ceilings, forty-three artisans
          practice the disciplines of hand-guilloche, anglage, and Geneva
          striping — transforming raw metal into mechanisms of extraordinary
          beauty and precision.
        </p>

        <div className="flex flex-col md:flex-row gap-6 md:gap-12 reveal-up fd3">
          {stats.map((s) => (
            <div key={s.label} className="border-l border-gold pl-5">
              <div
                className="heritage-stat-val font-display text-[clamp(2rem,3.5vw,2.8rem)] font-medium text-gold-light"
                data-count={s.value}
              >
                0
              </div>
              <div className="text-[0.65rem] tracking-[0.1em] uppercase text-warm-white/50 mt-1">
                {s.label}
              </div>
            </div>
          ))}
        </div>
        </div>
      </div>
    </section>
  );
}
