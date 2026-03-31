const images = [
  {
    src: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=600&q=80&auto=format",
    alt: "Atelier Voss watch on wrist in golden light",
    reveal: "reveal-right",
  },
  {
    src: "https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=600&q=80&auto=format",
    alt: "Intricate watch movement by Atelier Voss",
    reveal: "reveal-left",
  },
  {
    src: "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?w=600&q=80&auto=format",
    alt: "Sunset over Lake Geneva near the Voss manufacture",
    reveal: "reveal-right",
  },
  {
    src: "https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?w=600&q=80&auto=format",
    alt: "Close-up of a hand-finished watch dial",
    reveal: "reveal-left",
  },
  {
    src: "https://images.unsplash.com/photo-1539874754764-5a96559165b0?w=600&q=80&auto=format",
    alt: "Watchmaker hand-finishing a component",
    reveal: "reveal-right",
  },
  {
    src: "https://images.unsplash.com/photo-1508057198894-247b23fe5ade?w=600&q=80&auto=format",
    alt: "Luxury timepiece on display",
    reveal: "reveal-left",
  },
];

export default function Gallery() {
  return (
    <section
      id="gallery"
      className="py-[clamp(6rem,14vh,10rem)] bg-cream-dark scroll-mt-20"
    >
      <div className="mx-auto max-w-[1340px] px-[clamp(1.5rem,5vw,4rem)]">
        <div className="text-center mb-[clamp(3rem,6vw,5rem)]">
          <div className="text-[0.6rem] tracking-[0.3em] uppercase text-gold font-semibold mb-6 reveal-up">
            Moments
          </div>
          <h2 className="font-display text-[clamp(2rem,4.5vw,3.2rem)] font-normal leading-[1.15] italic reveal-up fd1">
            The world of{" "}
            <strong className="font-semibold not-italic text-navy">Voss</strong>
          </h2>
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 max-w-[1200px] mx-auto">
          {images.map((img) => (
            <div
              key={img.src}
              className={`break-inside-avoid mb-5 rounded overflow-hidden relative cursor-pointer group ${img.reveal}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={img.src}
                alt={img.alt}
                className="w-full block transition-all duration-[800ms] group-hover:scale-105 group-hover:brightness-[0.85]"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
