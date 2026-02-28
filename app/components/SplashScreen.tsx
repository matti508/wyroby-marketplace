"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

interface SplashScreenProps {
  onExit: () => void;
}

// Same dark woodworking workshop photo used in HeroSection
const BG_URL =
  "https://images.unsplash.com/photo-1602631509987-231371efa2d2?q=90&w=2400&auto=format&fit=crop";

export default function SplashScreen({ onExit }: SplashScreenProps) {
  const splashRef   = useRef<HTMLDivElement>(null);
  const topRef      = useRef<HTMLDivElement>(null);
  const bottomRef   = useRef<HTMLDivElement>(null);
  const bgTopRef    = useRef<HTMLDivElement>(null);
  const bgBottomRef = useRef<HTMLDivElement>(null);
  const hasExited   = useRef(false);

  // ── EXIT ANIMATION ──────────────────────────────────────────────────────────
  // The screen tears apart: top half slides up, bottom half slides down,
  // revealing the hero beneath — like a theatrical curtain rising.
  // Each half contains a full copy of the bg image, positioned so
  // when split at the midpoint they form a seamless full image.
  const handleExit = () => {
    if (hasExited.current) return;
    hasExited.current = true;

    const tl = gsap.timeline({ onComplete: onExit });

    // Subtle scale punch — camera zooms into the crack
    tl.to([bgTopRef.current, bgBottomRef.current], {
      scale: 1.04,
      duration: 0.35,
      ease: "power2.in",
    })
    // The two halves split apart — dramatic curtain reveal
    .to(
      topRef.current,
      { y: "-100%", duration: 0.85, ease: "expo.in" },
      "<+=0.1"
    )
    .to(
      bottomRef.current,
      { y: "100%", duration: 0.85, ease: "expo.in" },
      "<"
    )
    // Whole splash fades out last traces
    .to(
      splashRef.current,
      { opacity: 0, duration: 0.25, ease: "power1.out" },
      "-=0.15"
    );
  };

  // ── ENTRY + AUTO-TIMER ───────────────────────────────────────────────────────
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Both halves start invisible
      gsap.set([topRef.current, bottomRef.current], { opacity: 0 });

      const tl = gsap.timeline();

      // Fade the split halves in — image breathes into existence from black
      tl.to(
        [topRef.current, bottomRef.current],
        { opacity: 1, duration: 1.4, ease: "power3.out" }
      )
      // Ken Burns slow zoom: scale down slightly for serene motion
      .fromTo(
        [bgTopRef.current, bgBottomRef.current],
        { scale: 1.1 },
        { scale: 1.0, duration: 16, ease: "none" },
        "<"
      );

    }, splashRef);

    // Auto-exit after 3.8 s if the user doesn't click
    const timer = setTimeout(() => handleExit(), 3800);

    return () => {
      ctx.revert();
      clearTimeout(timer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Shared style for the visible background image inside each half
  const bgStyle: React.CSSProperties = {
    position: "absolute",
    inset: 0,
    willChange: "transform",
    transformOrigin: "center center",
  };

  // Shared overlay — darkens + adds subtle warm-gold radial glow
  const overlayStyle: React.CSSProperties = {
    position: "absolute",
    inset: 0,
    background: [
      "radial-gradient(ellipse at 50% 45%, rgba(184,150,62,0.05) 0%, transparent 60%)",
      "linear-gradient(to bottom, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.22) 35%, rgba(0,0,0,0.30) 65%, rgba(0,0,0,0.75) 100%)",
    ].join(", "),
  };

  return (
    <div
      ref={splashRef}
      className="fixed inset-0 z-50 overflow-hidden cursor-pointer"
      style={{ backgroundColor: "#000" }}
      onClick={handleExit}
    >
      {/* ── TOP HALF ── covers the top 50% of the viewport */}
      <div
        ref={topRef}
        className="absolute left-0 right-0 top-0 overflow-hidden"
        style={{ height: "50%", opacity: 0 }}
      >
        {/* Full-height image positioned so the top half shows the upper portion */}
        <div ref={bgTopRef} style={{ ...bgStyle, height: "200%", top: 0 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={BG_URL}
            alt=""
            aria-hidden="true"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center 50%",
              display: "block",
            }}
          />
        </div>
        <div style={overlayStyle} />
      </div>

      {/* ── BOTTOM HALF ── covers the bottom 50% of the viewport */}
      <div
        ref={bottomRef}
        className="absolute left-0 right-0 bottom-0 overflow-hidden"
        style={{ height: "50%", opacity: 0 }}
      >
        {/* Full-height image offset upward so the bottom half shows the lower portion */}
        <div ref={bgBottomRef} style={{ ...bgStyle, height: "200%", top: "-100%" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={BG_URL}
            alt=""
            aria-hidden="true"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center 50%",
              display: "block",
            }}
          />
        </div>
        <div style={overlayStyle} />
      </div>

    </div>
  );
}
