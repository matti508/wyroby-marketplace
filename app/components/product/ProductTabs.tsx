"use client";

import { useState } from "react";

interface ProductTabsProps {
  description: string;
  materials: string[];
  shipping: string;
}

const tabs = [
  { id: "opis", label: "Opis" },
  { id: "materialy", label: "Materiały" },
  { id: "wysylka", label: "Wysyłka" },
] as const;

type TabId = (typeof tabs)[number]["id"];

export function ProductTabs({ description, materials, shipping }: ProductTabsProps) {
  const [active, setActive] = useState<TabId>("opis");

  return (
    <div className="border-t border-[#B8963E]/10 pt-8">
      {/* Tab headers */}
      <div className="flex gap-0 border-b border-[#D4C5B0]/10 mb-8">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActive(tab.id)}
            className={`relative px-5 py-3 text-[11px] uppercase tracking-[0.2em] transition-colors cursor-pointer ${
              active === tab.id
                ? "text-[#B8963E]"
                : "text-[#D4C5B0]/40 hover:text-[#D4C5B0]/70"
            }`}
            style={{ fontFamily: "'Cormorant SC', serif" }}
          >
            {tab.label}
            {active === tab.id && (
              <span className="absolute bottom-0 left-0 right-0 h-px bg-[#B8963E]" />
            )}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="min-h-[80px]">
        {active === "opis" && (
          <p className="text-sm text-[#D4C5B0]/50 font-light leading-relaxed max-w-xl">
            {description}
          </p>
        )}

        {active === "materialy" && (
          <div className="flex flex-wrap gap-2">
            {materials.map((m) => (
              <span
                key={m}
                className="px-4 py-2 text-[10px] uppercase tracking-wider text-[#D4C5B0]/50 border border-[#D4C5B0]/15 hover:border-[#B8963E]/30 hover:text-[#D4C5B0]/70 transition-colors"
              >
                {m}
              </span>
            ))}
          </div>
        )}

        {active === "wysylka" && (
          <div className="space-y-3">
            <p className="text-sm text-[#D4C5B0]/50 font-light leading-relaxed max-w-xl">
              {shipping}
            </p>
            <div className="flex items-center gap-4 pt-2">
              <div className="flex items-center gap-2 text-[10px] uppercase tracking-wider text-[#D4C5B0]/30">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500/60" />
                Darmowa dostawa od 500 PLN
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
