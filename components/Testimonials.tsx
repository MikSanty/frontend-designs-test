"use client";

import { useState, useCallback, useRef } from "react";
import gsap from "gsap";

const testimonials = [
  {
    quote:
      '&ldquo;The Eclipse Tourbillon is not simply a watch — it is <strong>mechanical poetry</strong>. Each glance at the dial reveals another layer of finishing, another detail invisible to all but the devoted. In thirty years of collecting, nothing has moved me like this.&rdquo;',
    name: "Marcus Chen",
    role: "Editor-in-Chief, Hodinkee",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80&auto=format",
  },
  {
    quote:
      '&ldquo;Voss&rsquo;s Meridian Perpetual possesses a dial architecture that is <strong>almost sculptural</strong>. It builds on the wrist like a quiet statement — layer upon layer of hand-guilloche, enamel, and sapphire, culminating in a legibility that belies its complexity.&rdquo;',
    name: "Sofia Laurent",
    role: "Director of Horology, Christie's Geneva",
    img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80&auto=format",
  },
  {
    quote:
      '&ldquo;In twenty years of covering haute horlogerie, I have never encountered a house so <strong>quietly radical</strong>. Their in-house movements and hand-finishing produce watches of startling originality. Atelier Voss is the future of tradition.&rdquo;',
    name: "James Blackwood",
    role: "Watch Correspondent, Financial Times",
    img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80&auto=format",
  },
];

export default function Testimonials() {
  const [idx, setIdx] = useState(0);
  const animating = useRef(false);

  const goTo = useCallback(
    (i: number) => {
      if (i === idx || animating.current) return;
      animating.current = true;
      const t = testimonials[i];

      gsap.to(["#tQuote", "#tName", "#tRole", "#tAvatar"], {
        opacity: 0,
        y: 15,
        duration: 0.3,
        stagger: 0.04,
        onComplete: () => {
          const quoteEl = document.getElementById("tQuote");
          const nameEl = document.getElementById("tName");
          const roleEl = document.getElementById("tRole");
          const avatarEl = document.getElementById("tAvatar") as HTMLImageElement | null;
          if (quoteEl) quoteEl.innerHTML = t.quote;
          if (nameEl) nameEl.textContent = t.name;
          if (roleEl) roleEl.textContent = t.role;
          if (avatarEl) avatarEl.src = t.img;

          gsap.to(["#tQuote", "#tName", "#tRole", "#tAvatar"], {
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.04,
            ease: "power3.out",
            onComplete: () => {
              animating.current = false;
            },
          });
        },
      });

      setIdx(i);
    },
    [idx]
  );

  const first = testimonials[0];

  return (
    <section className="py-[clamp(6rem,14vh,10rem)] bg-cream text-center relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(184,147,86,0.04),transparent_60%)] pointer-events-none" />

      <div className="mx-auto max-w-[700px] px-8 relative">
        <div className="font-display text-[6rem] font-light leading-none text-cream-border italic mb-[-2rem] reveal-up">
          &ldquo;
        </div>
        <p
          id="tQuote"
          className="font-display text-[clamp(1.2rem,2.2vw,1.7rem)] font-light italic leading-[1.7] mb-8 reveal-up fd1"
          dangerouslySetInnerHTML={{ __html: first.quote }}
        />

        <div className="flex items-center justify-center gap-4 reveal-up fd2">
          <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-cream-border">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              id="tAvatar"
              src={first.img}
              alt={first.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="text-left">
            <h5 id="tName" className="text-[0.85rem] font-semibold">
              {first.name}
            </h5>
            <p id="tRole" className="text-[0.72rem] text-text-muted mt-0.5">
              {first.role}
            </p>
          </div>
        </div>

        <div className="flex justify-center gap-2.5 mt-10">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={`Testimonial ${i + 1}`}
              className={`h-0.5 rounded-full transition-all duration-400 cursor-pointer ${
                i === idx
                  ? "w-10 bg-navy"
                  : "w-7 bg-cream-border hover:bg-text-dim"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
