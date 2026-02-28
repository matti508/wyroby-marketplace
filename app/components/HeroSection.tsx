"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const BG_URL = "https://images.unsplash.com/photo-1602631509987-231371efa2d2?q=90&w=2400&auto=format&fit=crop";

interface HeroSectionProps {
  animate?: boolean;
}

export default function HeroSection({ animate = false }: HeroSectionProps) {
  const heroRef      = useRef<HTMLElement>(null);
  const bgRef        = useRef<HTMLDivElement>(null);
  const contentRef   = useRef<HTMLDivElement>(null);
  const didAnimate   = useRef(false);

  useEffect(() => {
    if (!animate || didAnimate.current) return;
    didAnimate.current = true;

    const ctx = gsap.context(() => {

      // ── ENTRY SEQUENCE ────────────────────────────────────────────────────
      const tl = gsap.timeline({ delay: 0.2 });

      tl.fromTo(
        bgRef.current,
        { opacity: 0, scale: 1.05, filter: "brightness(0.2) saturate(0.4)" },
        { opacity: 1, scale: 1.0, filter: "brightness(1) saturate(1)", duration: 3.0, ease: "power2.out" }
      )
      .fromTo(
        ".hero-wordmark",
        { opacity: 0, letterSpacing: "0.6em", filter: "blur(18px)" },
        { opacity: 1, letterSpacing: "0.08em", filter: "blur(0px)", duration: 2.8, ease: "power2.out" },
        "-=1.8"
      )
      .fromTo(
        ".hero-tagline",
        { opacity: 0, filter: "blur(6px)", letterSpacing: "0.6em" },
        { opacity: 1, filter: "blur(0px)", letterSpacing: "0.32em", duration: 2.2, ease: "power2.out" },
        "-=1.2"
      );

      // Ken Burns
      gsap.to(bgRef.current, {
        scale: 1.06,
        duration: 22,
        ease: "none",
        delay: 3.0,
      });

      // ── SCROLL EXIT — hero zostaje przyklejony, treść wyjeżdża ───────────
      // Zdjęcie zwalnia i ciemnieje w trakcie scrolla
      gsap.to(bgRef.current, {
        scale: 1.12,
        filter: "brightness(0.35) saturate(0.6)",
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1.5,
        },
      });

      // Napisy znikają w górę podczas scrolla
      gsap.to(contentRef.current, {
        opacity: 0,
        y: -60,
        filter: "blur(8px)",
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "40% top",
          scrub: 1,
        },
      });

    }, heroRef);

    return () => ctx.revert();
  }, [animate]);

  return (
    // sticky — hero zostaje przyklejony na górze podczas gdy reszta wyjeżdża po wierzchu
    <section
      ref={heroRef}
      className="sticky top-0 w-full h-screen overflow-hidden bg-black"
      style={{ zIndex: 0 }}
    >
      {/* ── BACKGROUND ── */}
      <div
        ref={bgRef}
        className="absolute inset-0 will-change-transform"
        style={{ opacity: 0, transformOrigin: "center center" }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={BG_URL}
          alt="Warsztat rzemieślniczy"
          className="h-full w-full object-cover"
          style={{ objectPosition: "center 50%" }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: [
              "radial-gradient(ellipse at 50% 45%, rgba(184,150,62,0.06) 0%, transparent 60%)",
              "linear-gradient(to bottom, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.20) 35%, rgba(0,0,0,0.30) 65%, rgba(0,0,0,0.78) 100%)",
            ].join(", "),
          }}
        />
      </div>

      {/* ── CENTRE CONTENT ── */}
      <div
        ref={contentRef}
        className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center px-6"
      >
        <h1
          className="hero-wordmark"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(56px, 9.5vw, 128px)",
            fontWeight: 700,
            color: "#1C1C1E",
            letterSpacing: "0.08em",
            lineHeight: 1,
            textShadow: "0 4px 48px rgba(0,0,0,0.55), 0 2px 12px rgba(0,0,0,0.4)",
            opacity: 0,
          }}
        >
          WYROBY
        </h1>

        <p
          className="hero-tagline mt-5"
          style={{
            fontFamily: "'Cormorant SC', serif",
            fontSize: "clamp(11px, 1.1vw, 15px)",
            fontWeight: 500,
            color: "#B8963E",
            letterSpacing: "0.32em",
            textTransform: "uppercase",
            opacity: 0,
          }}
        >
          Polskie Rzemiosło
        </p>
      </div>
    </section>
  );
}
