import Ornament from "./Ornament";

const watches = [
  {
    name: "Meridian Perpetual",
    detail: "Automatic — Perpetual Calendar",
    price: "EUR 24,500",
    img: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=700&q=80&auto=format",
    alt: "Atelier Voss Meridian Perpetual watch",
  },
  {
    name: "Zenith Chronograph",
    detail: "In-House Cal. AV-48 — Column Wheel",
    price: "EUR 32,000",
    img: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=700&q=80&auto=format",
    alt: "Atelier Voss Zenith Chronograph watch",
  },
  {
    name: "Eclipse Tourbillon",
    detail: "Grand Complication — Limited to 25",
    price: "EUR 78,000",
    img: "https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?w=700&q=80&auto=format",
    alt: "Atelier Voss Eclipse Tourbillon watch",
  },
];

export default function Collection() {
  return (
    <section
      id="collection"
      className="py-[clamp(6rem,14vh,10rem)] bg-cream-dark overflow-hidden scroll-mt-20"
    >
      <div className="mx-auto max-w-[1340px] px-[clamp(1.5rem,5vw,4rem)]">
        <div className="text-center mb-[clamp(4rem,8vw,6rem)]">
          <div className="text-[0.6rem] tracking-[0.3em] uppercase text-gold font-semibold mb-6 reveal-up">
            The Collection
          </div>
          <h2 className="font-display text-[clamp(2rem,4.5vw,3.2rem)] font-normal leading-[1.15] italic reveal-up fd1">
            Our finest{" "}
            <strong className="font-semibold not-italic text-navy">
              timepieces
            </strong>
          </h2>
          <div className="mt-6 reveal-up fd2">
            <Ornament />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
          {watches.map((w, i) => (
            <div
              key={w.name}
              className={`relative cursor-pointer group reveal-up ${
                i === 1 ? "lg:mt-12 fd1" : i === 2 ? "lg:mt-6 fd2" : ""
              }`}
            >
              <div className="overflow-hidden rounded aspect-[3/4] relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={w.img}
                  alt={w.alt}
                  className="w-full h-full object-cover transition-all duration-[800ms] group-hover:scale-[1.06] group-hover:brightness-90"
                  loading="lazy"
                />
                <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-black/60 to-transparent pointer-events-none z-[1]" />
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-[clamp(1rem,2vw,2rem)] z-[2]">
                <div className="font-display text-[clamp(1.1rem,1.8vw,1.4rem)] font-normal text-warm-white italic mb-0.5">
                  {w.name}
                </div>
                <div className="text-[0.7rem] tracking-[0.08em] uppercase text-warm-white/70">
                  {w.detail}
                </div>
                <div className="font-display text-[1.1rem] font-medium text-gold-light mt-2">
                  {w.price}
                </div>
              </div>

              <div className="absolute top-5 right-5 z-[3] w-10 h-10 rounded-full bg-warm-white/10 backdrop-blur-sm border border-warm-white/20 flex items-center justify-center text-warm-white opacity-0 translate-x-[-8px] translate-y-[8px] transition-all duration-500 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0">
                <iconify-icon icon="solar:arrow-right-up-linear" width="18" height="18" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
