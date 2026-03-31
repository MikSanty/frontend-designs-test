"use client";

import { useState, useEffect, useCallback } from "react";

const links = [
  { href: "#atelier", label: "The Atelier" },
  { href: "#collection", label: "Collection" },
  { href: "#heritage", label: "Heritage" },
  { href: "#experiences", label: "Experiences" },
  { href: "#gallery", label: "Gallery" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight - 200);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMobile = useCallback(() => {
    setMobileOpen(false);
    document.body.style.overflow = "";
  }, []);

  const toggleMobile = useCallback(() => {
    setMobileOpen((prev) => {
      document.body.style.overflow = prev ? "" : "hidden";
      return !prev;
    });
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 py-5 transition-all duration-500 ${
          scrolled
            ? "bg-cream/95 backdrop-blur-xl shadow-[0_1px_0_var(--color-cream-border)]"
            : ""
        }`}
      >
        <div className="mx-auto max-w-[1340px] px-[clamp(1.5rem,5vw,4rem)] flex items-center justify-between">
          <a
            href="#"
            className={`flex items-center gap-2 transition-colors duration-500 ${
              scrolled ? "text-navy" : "text-gold-light"
            }`}
          >
            <iconify-icon icon="solar:watch-square-linear" width="24" height="24" />
            <span className="font-display text-lg tracking-tighter italic font-light">
              Atelier Voss
            </span>
          </a>

          <div className="hidden lg:flex items-center gap-10">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-[0.72rem] uppercase tracking-[0.08em] font-medium transition-colors duration-300 relative group ${
                  scrolled
                    ? "text-text-muted hover:text-text-main"
                    : "text-warm-white/75 hover:text-warm-white"
                }`}
              >
                {link.label}
                <span className="absolute -bottom-[3px] left-0 w-0 h-px bg-navy transition-all duration-400 group-hover:w-full" />
              </a>
            ))}
            <a
              href="#visit"
              className="px-5 py-2.5 text-[0.68rem] uppercase tracking-[0.1em] font-semibold bg-navy text-cream rounded-full transition-all duration-300 shadow-[0_2px_12px_rgba(27,42,74,0.15)] hover:bg-navy-deep hover:shadow-[0_4px_20px_rgba(27,42,74,0.25)] hover:-translate-y-px"
            >
              Book Visit
            </a>
          </div>

          <button
            className="lg:hidden relative w-[26px] h-4 z-[600]"
            onClick={toggleMobile}
            aria-label="Toggle menu"
          >
            <span
              className={`absolute left-0 w-full h-px transition-all duration-300 ${
                scrolled || mobileOpen ? "bg-text-main" : "bg-warm-white"
              } ${mobileOpen ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0"}`}
            />
            <span
              className={`absolute left-0 top-1/2 -translate-y-1/2 w-full h-px transition-all duration-300 ${
                scrolled || mobileOpen ? "bg-text-main" : "bg-warm-white"
              } ${mobileOpen ? "opacity-0" : ""}`}
            />
            <span
              className={`absolute left-0 h-px transition-all duration-300 ${
                scrolled || mobileOpen ? "bg-text-main" : "bg-warm-white"
              } ${
                mobileOpen
                  ? "w-full top-1/2 -translate-y-1/2 -rotate-45"
                  : "bottom-0 w-1/2"
              }`}
            />
          </button>
        </div>
      </nav>

      <div
        className={`fixed inset-0 z-[550] bg-cream flex flex-col items-center justify-center gap-8 transition-all duration-500 ${
          mobileOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      >
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={closeMobile}
            className="font-display text-2xl font-light italic text-navy"
          >
            {link.label}
          </a>
        ))}
        <a
          href="#visit"
          onClick={closeMobile}
          className="font-display text-2xl font-light italic text-navy"
        >
          Visit Us
        </a>
      </div>
    </>
  );
}
