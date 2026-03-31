import Ornament from "./Ornament";

export default function About() {
  return (
    <section
      id="atelier"
      className="py-[clamp(6rem,14vh,10rem)] bg-cream scroll-mt-20"
    >
      <div className="mx-auto max-w-[1340px] px-[clamp(1.5rem,5vw,4rem)]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[clamp(3rem,8vw,8rem)] items-center">
          <div className="max-w-[480px]">
            <div className="text-[0.6rem] tracking-[0.3em] uppercase text-gold font-semibold mb-6 reveal-up">
              The Atelier
            </div>
            <h2 className="font-display text-[clamp(2rem,4.5vw,3.2rem)] font-normal leading-[1.15] italic reveal-up fd1">
              A legacy forged in{" "}
              <strong className="font-semibold not-italic text-navy">
                precision
              </strong>
            </h2>
            <p className="font-display text-[clamp(1.2rem,2vw,1.55rem)] font-light italic leading-[1.6] mt-6 reveal-up fd2">
              &ldquo;A great timepiece is not merely an instrument — it is a{" "}
              <strong className="font-medium not-italic text-navy">
                philosophy of permanence
              </strong>
              , a defiance of entropy, a whisper from one generation to the
              next.&rdquo;
            </p>
            <p className="text-[0.9rem] font-light leading-[1.9] text-text-muted mt-6 reveal-up fd3">
              Founded in 1887 by Friedrich Voss in the workshops above Lake
              Geneva, Atelier Voss has remained a family endeavour for five
              generations. We craft 48 in-house calibres across our 12,000 sq ft
              manufacture, where every wheel, spring, and escapement is finished
              by hand using techniques unchanged for over a century.
            </p>
            <div className="reveal-up fd4 mt-8 flex justify-start">
              <Ornament />
            </div>
          </div>

          <div className="relative">
            <div className="rounded overflow-hidden aspect-[3/4] reveal-right">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1612817159949-195b6eb9e31a?w=800&q=80&auto=format"
                alt="Master watchmaker at Atelier Voss"
                className="w-full h-full object-cover transition-transform duration-1000 hover:scale-[1.04]"
                loading="lazy"
              />
            </div>

            <div className="absolute top-8 -right-8 -bottom-8 left-8 border border-gold/25 rounded pointer-events-none -z-[1] hidden lg:block" />

            <div className="lg:absolute lg:bottom-8 lg:-left-6 z-[2] mt-6 lg:mt-0 inline-flex items-center gap-3 px-5 py-4 bg-warm-white shadow-[0_8px_30px_rgba(28,25,23,0.08)] rounded reveal-up">
              <span className="text-gold text-2xl">
                <iconify-icon icon="solar:medal-ribbons-star-bold-duotone" width="32" height="32" />
              </span>
              <div>
                <span className="block text-[0.6rem] tracking-[0.1em] uppercase text-text-dim">
                  GPHG 2024
                </span>
                <strong className="block text-[0.85rem] font-semibold text-text-main mt-0.5">
                  Best Chronograph — Winner
                </strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
