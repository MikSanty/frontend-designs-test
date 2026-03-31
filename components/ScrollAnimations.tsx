"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ScrollAnimations() {
  useEffect(() => {
    /* Hero entrance */
    const hTl = gsap.timeline();
    hTl
      .from(".hero-est", { y: 20, opacity: 0, duration: 0.7, ease: "power3.out" })
      .from(".hero-title", { y: 50, opacity: 0, duration: 1, ease: "power3.out" }, "-=0.3")
      .from(".hero-sub", { y: 30, opacity: 0, duration: 0.7 }, "-=0.4")
      .from(".hero-divider", { scaleX: 0, opacity: 0, duration: 0.6 }, "-=0.3")
      .from(".hero-buttons", { y: 25, opacity: 0, duration: 0.7 }, "-=0.2");

    /* Hero parallax */
    gsap.to("#heroBgImg", {
      y: "20%",
      ease: "none",
      scrollTrigger: { trigger: ".hero-section", start: "top top", end: "bottom top", scrub: true },
    });

    /* Heritage parallax */
    gsap.to("#heritageBgImg", {
      y: "15%",
      ease: "none",
      scrollTrigger: { trigger: ".heritage-section", start: "top bottom", end: "bottom top", scrub: true },
    });

    /* Heritage counters */
    document.querySelectorAll<HTMLElement>(".heritage-stat-val").forEach((el) => {
      const target = parseInt(el.dataset.count || "0");
      ScrollTrigger.create({
        trigger: el,
        start: "top 85%",
        once: true,
        onEnter: () => {
          gsap.to(
            { v: 0 },
            {
              v: target,
              duration: 2,
              ease: "power2.out",
              onUpdate() {
                el.textContent = Math.round(this.targets()[0].v).toString();
              },
            }
          );
        },
      });
    });

    /* Footer stagger */
    gsap.from(".footer-col-anim", {
      y: 25,
      opacity: 0,
      duration: 0.6,
      stagger: 0.08,
      immediateRender: false,
      scrollTrigger: { trigger: ".footer-top-grid", start: "top 88%" },
    });

    /* Reveal observers */
    const revealEls = document.querySelectorAll(
      ".reveal-up,.reveal-right,.reveal-left,.reveal-center"
    );
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => obs.observe(el));

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
      obs.disconnect();
    };
  }, []);

  return null;
}
