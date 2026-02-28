"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function Newsletter() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const section = sectionRef.current;
      if (!section) return;

      gsap.fromTo(".nl-inner",
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1.3, ease: "power3.out",
          scrollTrigger: { trigger: section, start: "top 80%", toggleActions: "play none none none" } }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-[#141416] py-28">
      <div className="nl-inner container mx-auto px-6 max-w-lg text-center" style={{ opacity: 0 }}>

        {/* Eyebrow */}
        <p
          className="mb-4 text-[10px] uppercase tracking-[0.4em] text-[#B8963E]/70"
          style={{ fontFamily: "'Cormorant SC', serif" }}
        >
          Newsletter
        </p>

        {/* Tytuł */}
        <h2
          className="mb-3 text-3xl md:text-4xl font-light text-white"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          Nowe rzemiosło, <em className="not-italic text-[#B8963E]">co tydzień.</em>
        </h2>

        {/* Podtytuł */}
        <p className="mb-10 text-sm text-[#D4C5B0]/40 leading-relaxed">
          Dołącz do 4&nbsp;800 pasjonatów rękodzieła.
        </p>

        {/* Formularz — jedna linia z border */}
        <form className="flex border border-[#B8963E]/25 overflow-hidden">
          <input
            type="email"
            placeholder="Twój adres email"
            className="flex-1 min-w-0 bg-transparent px-5 py-4 text-sm text-[#D4C5B0]
                       placeholder:text-[#D4C5B0]/25 outline-none"
          />
          <button
            type="submit"
            className="shrink-0 px-6 py-4 bg-[#B8963E] text-[#1C1C1E] text-[11px] font-bold
                       uppercase tracking-[0.2em] transition-colors hover:bg-[#c9a84c]"
            style={{ fontFamily: "'Cormorant SC', serif" }}
          >
            Dołącz
          </button>
        </form>

        <p className="mt-4 text-[11px] text-[#D4C5B0]/25">
          Możesz się wypisać w każdej chwili.
        </p>
      </div>
    </section>
  );
}
