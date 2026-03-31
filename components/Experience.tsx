const experiences = [
  {
    icon: "solar:eye-bold-duotone",
    title: "Private Viewing",
    description:
      "An intimate appointment in our Geneva salon, guided by a horologist through our complete collection, accompanied by Swiss patisserie.",
  },
  {
    icon: "solar:compass-big-bold-duotone",
    title: "Atelier Tour",
    description:
      "Walk through our manufacture with a master watchmaker, witnessing hand-finishing, assembly, and quality control first-hand.",
  },
  {
    icon: "solar:pen-new-square-bold-duotone",
    title: "Bespoke Commission",
    description:
      "Collaborate with our design atelier to create a one-of-a-kind timepiece — from dial texture and gem-setting to personalized engravings.",
  },
  {
    icon: "solar:chef-hat-bold-duotone",
    title: "Collector\u2019s Dinner",
    description:
      "A seven-course dinner at our lakeside villa, each course paired with a different era of Voss watchmaking. Limited to twelve guests.",
  },
];

export default function Experience() {
  return (
    <section
      id="experiences"
      className="py-[clamp(6rem,14vh,10rem)] bg-cream scroll-mt-20"
    >
      <div className="mx-auto max-w-[1340px] px-[clamp(1.5rem,5vw,4rem)]">
        <div className="text-center mb-[clamp(3rem,6vw,5rem)]">
          <div className="text-[0.6rem] tracking-[0.3em] uppercase text-gold font-semibold mb-6 reveal-up">
            Experiences
          </div>
          <h2 className="font-display text-[clamp(2rem,4.5vw,3.2rem)] font-normal leading-[1.15] italic reveal-up fd1">
            Immerse yourself in{" "}
            <strong className="font-semibold not-italic text-navy">Voss</strong>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {experiences.map((exp, i) => (
            <div
              key={exp.title}
              className={`experience-card p-[clamp(1.5rem,2.5vw,2rem)] bg-warm-white border border-cream-border rounded-xl text-center transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_20px_50px_rgba(28,25,23,0.06)] hover:border-navy/15 overflow-hidden reveal-up ${
                i > 0 ? `fd${i}` : ""
              }`}
            >
              <div className="w-14 h-14 mx-auto mb-5 flex items-center justify-center rounded-full bg-gradient-to-br from-navy/[0.06] to-gold/[0.06] text-navy">
                <iconify-icon icon={exp.icon} width="28" height="28" />
              </div>
              <h3 className="font-display text-[1.1rem] font-medium italic mb-2">
                {exp.title}
              </h3>
              <p className="text-[0.78rem] font-light leading-[1.7] text-text-muted">
                {exp.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
