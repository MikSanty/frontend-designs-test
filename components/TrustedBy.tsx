const companies = [
  { name: "nasa", label: "NASA" },
  { name: "spacex", label: "SpaceX" },
  { name: "uber", label: "Uber" },
  { name: "visa", label: "Visa" },
  { name: "grab", label: "Grab" },
  { name: "bose", label: "Bose" },
  { name: "discover", label: "Discover" },
  { name: "dji", label: "DJI" },
  { name: "nikon", label: "Nikon" },
  { name: "craftsman", label: "Craftsman" },
  { name: "sony", label: "Sony" },
];

export default function TrustedBy() {
  return (
    <section className="py-14 bg-cream-dark border-y border-cream-border">
      <div className="mx-auto max-w-[1340px] px-[clamp(1.5rem,5vw,4rem)]">
        <p className="text-center text-[0.65rem] uppercase tracking-[0.2em] text-text-dim mb-10 font-medium">
          Trusted by visionaries worldwide
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
          {companies.map((c) => (
            <span
              key={c.name}
              className="text-text-dim/40 hover:text-text-muted transition-colors duration-300"
              title={c.label}
            >
              <iconify-icon
                icon={`simple-icons:${c.name}`}
                width="64"
                height="64"
              />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
