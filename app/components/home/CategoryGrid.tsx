"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Układ editorial:
// ┌─────────────┬────────────┬─────────────┐
// │             │  DREWNO    │  ODNOWIONE  │
// │   KAMIEŃ    ├────────────┼─────────────┤
// │   (tall)    │  GLINA     │  NOWOCZESNE │
// └─────────────┴────────────┴─────────────┘
// │          ŻYWICA (panoramiczna)          │
// └─────────────────────────────────────────┘

type CatItem = {
  name: string;
  sub: string;
  image: string;
  pos: string;
  fit?: "cover" | "contain";
};

const tallLeft: CatItem = {
  name: "KAMIEŃ",
  sub: "Rzeźba · Mozaika · Toczenie",
  image: "/categories/kamien.png",
  pos: "center 60%",
  fit: "contain",
};

const grid4: CatItem[] = [
  {
    name: "DREWNO",
    sub: "Stolarka · Rzeźba · Intarsja",
    image: "/categories/drewno.png",
    pos: "center 35%",
  },
  {
    name: "GLINA",
    sub: "Ceramika · Garncarstwo · Terakota",
    image: "/categories/glina.png",
    pos: "center 25%",
  },
  {
    name: "ODNOWIONE",
    sub: "Vintage · Upcycling · Renowacja",
    image: "/categories/odnowione.png",
    pos: "30% 40%",
  },
  {
    name: "NOWOCZESNE",
    sub: "Minimalizm · Design · Eksperyment",
    image: "/categories/nowoczesne.png",
    pos: "center 45%",
  },
];

const wideBottom: CatItem = {
  name: "ŻYWICA",
  sub: "Epoksyd · Biżuteria · Meble",
  image: "/categories/zywica.png",
  pos: "center center",
  fit: "contain",
};

export function CategoryGrid() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const section = sectionRef.current;
      if (!section) return;

      const cards = section.querySelectorAll(".catgrid-card");
      cards.forEach((card, i) => {
        const xFrom = i === 0 ? -40 : i === 5 ? 40 : 0;
        gsap.fromTo(
          card,
          { opacity: 0, y: 50, x: xFrom, filter: "blur(6px) brightness(0.6)" },
          {
            opacity: 1, y: 0, x: 0, filter: "blur(0px) brightness(1)",
            duration: 1.4,
            ease: "power3.out",
            delay: 0.1 * i,
            scrollTrigger: {
              trigger: section,
              start: "top 80%",
              toggleActions: "play none none none",
            },
          }
        );
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-[#1C1C1E] py-20">
      <div className="container mx-auto px-4 flex flex-col gap-3">

        <div
          className="grid gap-3"
          style={{
            gridTemplateColumns: "1.1fr 0.95fr 0.95fr",
            gridTemplateRows: "390px 390px",
          }}
        >
          <CategoryCard cat={tallLeft} index={0} gridStyle={{ gridColumn: "1", gridRow: "1 / 3" }} />
          <CategoryCard cat={grid4[0]} index={1} gridStyle={{ gridColumn: "2", gridRow: "1" }} />
          <CategoryCard cat={grid4[1]} index={2} gridStyle={{ gridColumn: "2", gridRow: "2" }} />
          <CategoryCard cat={grid4[2]} index={3} gridStyle={{ gridColumn: "3", gridRow: "1" }} />
          <CategoryCard cat={grid4[3]} index={4} gridStyle={{ gridColumn: "3", gridRow: "2" }} />
        </div>

        <CategoryCard cat={wideBottom} index={5} wide />
      </div>
    </section>
  );
}

function CategoryCard({
  cat,
  gridStyle,
  index,
  wide = false,
}: {
  cat: CatItem;
  gridStyle?: React.CSSProperties;
  index: number;
  wide?: boolean;
}) {
  return (
    <div
      className="catgrid-card group relative overflow-hidden cursor-pointer"
      style={{ opacity: 0, height: wide ? "520px" : undefined, backgroundColor: "#0a0908", ...gridStyle }}
    >
      {/* Zdjęcie */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={cat.image}
        alt={cat.name}
        className="absolute inset-0 h-full w-full transition-transform duration-[1800ms] ease-out group-hover:scale-[1.06]"
        style={{ objectFit: cat.fit ?? "cover", objectPosition: cat.pos }}
      />

      {/* Ciemny gradient od dołu */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to top, rgba(8,6,4,0.94) 0%, rgba(8,6,4,0.40) 45%, rgba(8,6,4,0.10) 100%)",
        }}
      />

      {/* Złoty blask na hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
        style={{
          background:
            "radial-gradient(ellipse at 50% 90%, rgba(184,150,62,0.18) 0%, transparent 60%)",
        }}
      />

      {/* Tekst */}
      <div className={`absolute bottom-0 left-0 w-full ${wide ? "px-10 py-8" : "px-6 py-5"}`}>
        <div
          className="mb-3 h-px origin-left bg-[#B8963E] transition-[width] duration-500 ease-out group-hover:w-14"
          style={{ width: "24px" }}
        />
        <h3
          style={{
            fontFamily: "'Cormorant SC', serif",
            fontSize: wide ? "clamp(17px, 1.8vw, 24px)" : "clamp(13px, 1.3vw, 18px)",
            fontWeight: 600,
            letterSpacing: "0.22em",
            color: "#FAFAF5",
            lineHeight: 1,
          }}
        >
          {cat.name}
        </h3>
        <p
          className="mt-2 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out"
          style={{
            fontFamily: "'Cormorant SC', serif",
            fontSize: "clamp(9px, 0.75vw, 11px)",
            letterSpacing: "0.17em",
            color: "#B8963E",
          }}
        >
          {cat.sub}
        </p>
      </div>
    </div>
  );
}
