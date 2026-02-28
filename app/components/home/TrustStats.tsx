"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { label: "Rzemieślników", value: 847, display: "847" },
  { label: "Wyrobów", value: 12400, display: "12 400" },
  { label: "Unikatowych", value: 98, display: "98%", suffix: "%" },
];

export function TrustStats() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const section = sectionRef.current;
      if (!section) return;

      // Section slides up from below — slow, weighty entry
      gsap.fromTo(
        section,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 1.4,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 88%",
            toggleActions: "play none none none",
          },
        }
      );

      // Gold divider lines between stats
      gsap.fromTo(
        ".truststats-divider",
        { scaleY: 0, opacity: 0 },
        {
          scaleY: 1,
          opacity: 1,
          duration: 1.2,
          ease: "expo.out",
          stagger: 0.2,
          scrollTrigger: {
            trigger: section,
            start: "top 82%",
            toggleActions: "play none none none",
          },
        }
      );

      // Each stat block: stagger fade+rise, then number count-up
      gsap.fromTo(
        ".truststats-item",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1.0,
          ease: "power3.out",
          stagger: 0.18,
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );

      // Count-up animation on each number
      stats.forEach((stat, i) => {
        const el = section.querySelector(`[data-stat="${i}"]`);
        if (!el) return;
        const obj = { val: 0 };
        gsap.to(obj, {
          val: stat.value,
          duration: 2.2,
          ease: "power2.out",
          delay: 0.3 + i * 0.18,
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            toggleActions: "play none none none",
          },
          onUpdate() {
            const formatted =
              stat.value >= 1000
                ? Math.round(obj.val)
                    .toString()
                    .replace(/\B(?=(\d{3})+(?!\d))/g, "\u00A0")
                : Math.round(obj.val).toString();
            el.textContent = formatted + (stat.suffix ?? "");
          },
        });
      });

      // Gold glow pulse on numbers after count finishes
      gsap.to(".truststats-number", {
        textShadow: "0 0 28px rgba(184,150,62,0.55), 0 0 8px rgba(184,150,62,0.3)",
        duration: 0.9,
        ease: "power2.inOut",
        delay: 2.8,
        stagger: 0.15,
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-[#1C1C1E] py-8 text-white" style={{ opacity: 0 }}>
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center justify-center md:flex-row">
          {stats.map((stat, i) => (
            <div key={i} className="truststats-item relative flex w-full flex-col items-center justify-center px-8 py-6 md:w-auto md:py-0" style={{ opacity: 0 }}>
              {/* Divider */}
              {i > 0 && (
                <div
                  className="truststats-divider absolute left-0 top-1/2 -translate-y-1/2 hidden h-16 w-px bg-[#B8963E]/30 md:block"
                  style={{ transformOrigin: "top", transform: "scaleY(0)", opacity: 0 }}
                />
              )}
              <span
                className="truststats-number font-serif text-4xl font-light italic text-[#B8963E] md:text-5xl"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
                data-stat={i}
              >
                0{stat.suffix ?? ""}
              </span>
              <span
                className="mt-2 text-xs tracking-[0.2em] uppercase text-[#D4C5B0]"
                style={{ fontFamily: "'Cormorant SC', serif" }}
              >
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
