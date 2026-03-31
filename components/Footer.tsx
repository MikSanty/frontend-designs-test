const footerLinks = {
  "La Maison": ["Our History", "The Manufacture", "Watchmaking", "Sustainability"],
  Collection: ["Meridian Perpetual", "Zenith Chronograph", "Eclipse Tourbillon", "Gift Sets"],
  Experience: ["Book a Visit", "Private Viewing", "Corporate Events", "Contact"],
};

const socials = [
  { icon: "solar:gallery-bold-duotone", label: "Instagram" },
  { icon: "solar:pin-bold-duotone", label: "Pinterest" },
  { icon: "solar:play-bold-duotone", label: "YouTube" },
];

export default function Footer() {
  return (
    <footer className="pt-[clamp(4rem,8vw,6rem)] pb-8 bg-text-main text-cream">
      <div className="mx-auto max-w-[1340px] px-[clamp(1.5rem,5vw,4rem)]">
        <div className="footer-top-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.5fr_repeat(3,1fr)] gap-[clamp(2rem,4vw,4rem)] mb-12">
          <div className="footer-col-anim">
            <div className="font-display text-lg font-light italic tracking-[0.08em] text-gold-light mb-5 flex items-center gap-2">
              <iconify-icon icon="solar:watch-square-linear" width="20" height="20" />
              Atelier Voss
            </div>
            <p className="text-[0.78rem] font-light text-cream/50 leading-[1.7] max-w-[280px]">
              Crafting haute horlogerie in Geneva since 1887. Five generations
              devoted to the art of mechanical timekeeping.
            </p>
            <div className="flex gap-2.5 mt-5">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href="#"
                  aria-label={s.label}
                  className="w-9 h-9 flex items-center justify-center border border-cream/10 rounded-full text-cream/50 transition-all duration-300 hover:border-gold hover:text-gold"
                >
                  <iconify-icon icon={s.icon} width="16" height="16" />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, items]) => (
            <div key={title} className="footer-col-anim">
              <h4 className="text-[0.6rem] tracking-[0.15em] uppercase text-gold mb-5">
                {title}
              </h4>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-[0.78rem] font-light text-cream/50 transition-colors duration-300 hover:text-cream"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap justify-between items-center pt-8 border-t border-cream/[0.06] gap-4">
          <p className="text-[0.68rem] text-cream/35">
            &copy; 2026 Atelier Voss. Geneva, Switzerland.
          </p>
          <div className="flex gap-6">
            {["Privacy", "Terms", "Legal"].map((l) => (
              <a
                key={l}
                href="#"
                className="text-[0.68rem] text-cream/35 transition-colors duration-300 hover:text-cream"
              >
                {l}
              </a>
            ))}
          </div>
        </div>

        <p className="text-[0.6rem] text-cream/25 text-center mt-6">
          Atelier Voss timepieces are precision instruments. Please consult an
          authorized retailer for servicing.
        </p>
      </div>
    </footer>
  );
}
