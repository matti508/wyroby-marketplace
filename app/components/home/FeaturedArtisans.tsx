"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArtisanCard } from "./ArtisanCard";
import { artisans } from "../../lib/mock-data";

gsap.registerPlugin(ScrollTrigger);

export function FeaturedArtisans() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const section = sectionRef.current;
      if (!section) return;

      gsap.fromTo(
        ".artisans-eyebrow",
        { opacity: 0, y: 20, letterSpacing: "0.5em" },
        {
          opacity: 1, y: 0, letterSpacing: "0.3em",
          duration: 1.2, ease: "power3.out",
          scrollTrigger: { trigger: section, start: "top 85%", toggleActions: "play none none none" },
        }
      );

      gsap.fromTo(
        ".artisans-title",
        { opacity: 0, y: 40, filter: "blur(6px)" },
        {
          opacity: 1, y: 0, filter: "blur(0px)",
          duration: 1.3, ease: "power3.out", delay: 0.15,
          scrollTrigger: { trigger: section, start: "top 85%", toggleActions: "play none none none" },
        }
      );

      gsap.fromTo(
        ".artisans-see-all",
        { opacity: 0, x: 20 },
        {
          opacity: 1, x: 0,
          duration: 1.0, ease: "power3.out",
          scrollTrigger: { trigger: section, start: "top 85%", toggleActions: "play none none none" },
        }
      );

      const cards = section.querySelectorAll(".artisans-card");
      cards.forEach((card, i) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 50, filter: "blur(3px)" },
          {
            opacity: 1, y: 0, filter: "blur(0px)",
            duration: 1.1, ease: "power3.out", delay: 0.1 * i,
            scrollTrigger: { trigger: section, start: "top 78%", toggleActions: "play none none none" },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-[#1C1C1E] border-b border-[#B8963E]/10">
      <div className="container mx-auto px-6 py-24 md:py-32">

        {/* Nagłówek */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div>
            <span
              className="artisans-eyebrow text-[10px] uppercase tracking-[0.3em] text-[#B8963E] mb-4 block"
              style={{ fontFamily: "'Cormorant SC', serif", opacity: 0 }}
            >
              Nasi Twórcy
            </span>
            <h2
              className="artisans-title text-4xl md:text-5xl font-light text-[#D4C5B0]"
              style={{ fontFamily: "'Cormorant Garamond', serif", opacity: 0 }}
            >
              Poznaj Twórców
            </h2>
          </div>
          <Link
            href="/rzemieslnicy"
            className="artisans-see-all group flex items-center text-[11px] uppercase tracking-[0.2em] text-[#B8963E]/60 hover:text-[#B8963E] transition-colors mt-8 md:mt-0"
            style={{ fontFamily: "'Cormorant SC', serif", opacity: 0 }}
          >
            Zobacz wszystkich
            <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" strokeWidth={1.5} />
          </Link>
        </div>

        {/* 4-kolumnowy grid kart */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {artisans.map((a) => (
            <div key={a.id} className="artisans-card" style={{ opacity: 0 }}>
              <ArtisanCard {...a} />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
