"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface GoldSeparatorProps {
  /** "light" = cream bg, "dark" = dark/forest bg */
  bg?: "light" | "dark";
}

export function GoldSeparator({ bg = "light" }: GoldSeparatorProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!ref.current) return;

      gsap.fromTo(
        ref.current.querySelector(".sep-center-line"),
        { scaleX: 0, opacity: 0 },
        {
          scaleX: 1,
          opacity: 1,
          duration: 1.6,
          ease: "expo.out",
          scrollTrigger: {
            trigger: ref.current,
            start: "top 90%",
            toggleActions: "play none none none",
          },
        }
      );

      gsap.fromTo(
        ref.current.querySelector(".sep-diamond"),
        { scale: 0, opacity: 0, rotate: -45 },
        {
          scale: 1,
          opacity: 1,
          rotate: 0,
          duration: 0.9,
          ease: "back.out(2)",
          delay: 0.4,
          scrollTrigger: {
            trigger: ref.current,
            start: "top 90%",
            toggleActions: "play none none none",
          },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, []);

  const bgColor = bg === "dark" ? "bg-[#1C1C1E]" : "bg-[#1C1C1E]";

  return (
    <div
      ref={ref}
      className={`${bgColor} flex items-center justify-center py-6`}
    >
      <div className="relative flex w-full max-w-xs items-center justify-center">
        <div
          className="sep-center-line absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-[#B8963E]/50 to-transparent"
          style={{ transform: "scaleX(0)", opacity: 0 }}
        />
        <span
          className="sep-diamond relative z-10 px-4 text-[#B8963E]/70 text-base"
          style={{ opacity: 0, backgroundColor: bg === "dark" ? "#1C1C1E" : "#1C1C1E" }}
        >
          ✦
        </span>
      </div>
    </div>
  );
}
