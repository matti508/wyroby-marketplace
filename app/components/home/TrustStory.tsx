"use client";

import { useEffect, useRef } from "react";
import { ShieldCheck, UserCheck, Sparkles } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const trustPoints = [
  { Icon: UserCheck,   title: "Weryfikowani Twórcy",   text: "Każda pracownia sprawdzona osobiście." },
  { Icon: ShieldCheck, title: "Bezpieczna Dostawa",     text: "Ubezpieczona przesyłka od warsztatu do drzwi." },
  { Icon: Sparkles,    title: "100% Ręczna Robota",     text: "Krótkie serie lub pojedyncze egzemplarze." },
];

export function TrustStory() {
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const wrapper = wrapperRef.current;
      if (!wrapper) return;

      gsap.fromTo(
        ".ts-quote",
        { opacity: 0, y: 32 },
        {
          opacity: 1, y: 0, duration: 1.3, ease: "power3.out",
          scrollTrigger: { trigger: wrapper, start: "top 82%", toggleActions: "play none none none" },
        }
      );

      gsap.fromTo(
        ".ts-card",
        { opacity: 0, y: 24 },
        {
          opacity: 1, y: 0, duration: 0.9, ease: "power2.out", stagger: 0.12, delay: 0.2,
          scrollTrigger: { trigger: wrapper, start: "top 76%", toggleActions: "play none none none" },
        }
      );
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={wrapperRef}>

      {/* ── Cytat ── */}
      <section className="bg-[#1C1C1E] border-b border-[#B8963E]/10">
        <div className="container mx-auto px-6 py-32">
          <div className="max-w-4xl mx-auto text-center">
            <p
              className="ts-quote text-3xl md:text-5xl font-light italic text-[#D4C5B0] leading-snug md:leading-tight"
              style={{ fontFamily: "'Cormorant Garamond', serif", opacity: 0 }}
            >
              &ldquo;Każdy wyrób nosi w sobie historię twórcy,{" "}
              zapach warsztatu i dotyk ludzkiej ręki.&rdquo;
            </p>
          </div>
        </div>
      </section>

      {/* ── 3 cechy ── */}
      <section className="bg-[#1C1C1E] border-b border-[#B8963E]/10">
        <div className="container mx-auto px-6 py-24">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 text-center">
            {trustPoints.map(({ Icon, title, text }) => (
              <div key={title} className="ts-card flex flex-col items-center" style={{ opacity: 0 }}>
                <Icon className="w-8 h-8 text-[#B8963E] mb-6" strokeWidth={1} />
                <h4
                  className="text-[11px] uppercase tracking-[0.2em] text-[#D4C5B0] mb-3"
                  style={{ fontFamily: "'Cormorant SC', serif" }}
                >
                  {title}
                </h4>
                <p className="text-sm text-[#D4C5B0]/50 font-light leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
