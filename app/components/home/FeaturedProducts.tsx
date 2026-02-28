"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ProductCard } from "./ProductCard";
import { products as allProducts } from "../../lib/mock-data";

gsap.registerPlugin(ScrollTrigger);

const products = allProducts.slice(0, 5);

export function FeaturedProducts() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const section = sectionRef.current;
      if (!section) return;

      gsap.fromTo(
        ".featprod-eyebrow",
        { opacity: 0, y: 24, letterSpacing: "0.5em" },
        {
          opacity: 1, y: 0, letterSpacing: "0.3em",
          duration: 1.2, ease: "power3.out",
          scrollTrigger: { trigger: section, start: "top 85%", toggleActions: "play none none none" },
        }
      );

      gsap.fromTo(
        ".featprod-title",
        { opacity: 0, y: 48, filter: "blur(6px)" },
        {
          opacity: 1, y: 0, filter: "blur(0px)",
          duration: 1.3, ease: "power3.out", delay: 0.15,
          scrollTrigger: { trigger: section, start: "top 85%", toggleActions: "play none none none" },
        }
      );

      gsap.fromTo(
        ".featprod-title-line",
        { scaleX: 0, opacity: 0 },
        {
          scaleX: 1, opacity: 1,
          duration: 1.4, ease: "expo.out", delay: 0.3,
          scrollTrigger: { trigger: section, start: "top 83%", toggleActions: "play none none none" },
        }
      );

      gsap.fromTo(
        ".featprod-link",
        { opacity: 0, x: 24 },
        {
          opacity: 1, x: 0,
          duration: 1.0, ease: "power3.out",
          scrollTrigger: { trigger: section, start: "top 85%", toggleActions: "play none none none" },
        }
      );

      const cards = section.querySelectorAll(".featprod-card");
      cards.forEach((card, i) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 60, scale: 0.95, filter: "blur(6px) brightness(0.75)" },
          {
            opacity: 1, y: 0, scale: 1, filter: "blur(0px) brightness(1)",
            duration: 1.1, ease: "power3.out", delay: 0.08 * i,
            scrollTrigger: { trigger: section, start: "top 75%", toggleActions: "play none none none" },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-[#141416]">

      {/* ── Nagłówek ── */}
      <div className="container mx-auto px-6 md:px-12 lg:px-20 pt-20 pb-12 flex items-end justify-between">
        <div>
          <p
            className="featprod-eyebrow mb-3 text-[10px] uppercase tracking-[0.4em] text-[#B8963E]"
            style={{ fontFamily: "'Cormorant SC', serif", opacity: 0 }}
          >
            Polecane
          </p>
          <h2
            className="featprod-title text-3xl md:text-4xl font-light text-[#D4C5B0]"
            style={{ fontFamily: "'Cormorant Garamond', serif", opacity: 0 }}
          >
            Wybrane dla Ciebie
          </h2>
          <div
            className="featprod-title-line mt-3 h-px w-12 bg-[#B8963E]"
            style={{ transformOrigin: "left", transform: "scaleX(0)", opacity: 0 }}
          />
        </div>
        <Link
          href="/produkty"
          className="featprod-link hidden md:flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#B8963E]/60 hover:text-[#B8963E] transition-colors"
          style={{ fontFamily: "'Cormorant SC', serif", opacity: 0 }}
        >
          Zobacz wszystkie <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* ── Asymetryczny grid full-bleed: hero lewa + 2×2 prawa ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-[#B8963E]/10 pb-px">

        {/* Hero karta — lewa, pełna wysokość */}
        <div className="featprod-card bg-[#141416]" style={{ opacity: 0 }}>
          <ProductCard {...products[0]} className="h-full" hero />
        </div>

        {/* 4 małe karty — prawa, 2×2 */}
        <div className="grid grid-cols-2 gap-px bg-[#B8963E]/10">
          {products.slice(1).map((p) => (
            <div key={p.id} className="featprod-card bg-[#141416]" style={{ opacity: 0 }}>
              <ProductCard {...p} className="h-full" />
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}
