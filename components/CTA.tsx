export default function CTA() {
  return (
    <section id="visit" className="relative overflow-hidden scroll-mt-20">
      <div className="grid grid-cols-1 md:grid-cols-2 min-h-[500px]">
        <div className="relative h-[300px] md:h-auto reveal-up">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900&q=80&auto=format"
            alt="The elegant showroom of Atelier Voss"
            className="w-full h-full object-cover block"
            loading="lazy"
          />
          <div className="absolute inset-0 md:bg-gradient-to-r md:from-transparent md:via-transparent md:to-cream-dark bg-gradient-to-t from-cream-dark via-cream-dark/60 to-transparent z-[1]" />
        </div>

        <div className="flex items-center p-[clamp(2rem,6vw,5rem)] bg-cream-dark">
          <div className="max-w-[440px]">
            <div className="text-[0.6rem] tracking-[0.3em] uppercase text-gold font-semibold mb-6 reveal-up">
              Visit Us
            </div>
            <h2 className="font-display text-[clamp(1.8rem,3.5vw,2.5rem)] font-normal italic leading-[1.15] mb-4 reveal-up fd1">
              Begin your{" "}
              <strong className="font-semibold not-italic text-navy">
                Voss
              </strong>{" "}
              journey
            </h2>
            <p className="text-[0.9rem] font-light leading-[1.8] text-text-muted mb-8 reveal-up fd2">
              Join us in Geneva for a private viewing, or receive our catalogue
              at your door. Subscribe to our atelier letter for first access to
              new releases, limited editions, and exclusive invitations.
            </p>

            <div className="flex flex-col sm:flex-row gap-2 reveal-up fd3">
              <input
                type="email"
                placeholder="Your email address"
                aria-label="Email address"
                className="flex-1 px-5 py-3 text-[0.82rem] font-sans bg-warm-white border border-cream-border rounded-full text-text-main outline-none transition-colors duration-300 placeholder:text-text-dim focus:border-navy"
              />
              <button
                type="button"
                className="px-6 py-3 text-[0.72rem] font-semibold tracking-[0.08em] uppercase bg-navy text-cream rounded-full transition-all duration-300 hover:bg-navy-deep whitespace-nowrap cursor-pointer"
              >
                Subscribe
              </button>
            </div>

            <p className="text-[0.68rem] text-text-dim mt-3 reveal-up fd4 flex items-center gap-1">
              <iconify-icon
                icon="solar:lock-bold-duotone"
                width="14"
                height="14"
                className="text-gold"
              />
              We respect your privacy. Unsubscribe anytime.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
