"use client";

import Link from "next/link";
import { X, GitCompareArrows } from "lucide-react";
import { useCompareStore } from "../../lib/compare-store";

export function CompareBar() {
  const { items, removeItem, clearAll } = useCompareStore();

  if (items.length === 0) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-[#1C1C1E]/95 backdrop-blur-sm border-t border-[#B8963E]/20">
      <div className="container mx-auto px-4 md:px-6 py-3 flex items-center gap-4">
        <GitCompareArrows className="h-4 w-4 text-[#B8963E] shrink-0" strokeWidth={1.5} />
        <span
          className="text-[10px] uppercase tracking-[0.15em] text-[#D4C5B0]/50 shrink-0"
          style={{ fontFamily: "'Cormorant SC', serif" }}
        >
          Porównaj ({items.length}/3)
        </span>

        <div className="flex items-center gap-2 flex-1 overflow-x-auto">
          {items.map((item) => (
            <div
              key={item.slug}
              className="flex items-center gap-2 px-3 py-1.5 bg-[#D4C5B0]/5 border border-[#D4C5B0]/10 rounded-sm shrink-0"
            >
              <span className="text-[11px] text-[#D4C5B0]/70 max-w-32 truncate">
                {item.name}
              </span>
              <button
                onClick={() => removeItem(item.slug)}
                className="text-[#D4C5B0]/30 hover:text-red-400 transition-colors cursor-pointer"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={clearAll}
            className="text-[10px] uppercase tracking-wider text-[#D4C5B0]/30 hover:text-[#D4C5B0]/60 transition-colors cursor-pointer"
            style={{ fontFamily: "'Cormorant SC', serif" }}
          >
            Wyczyść
          </button>
          {items.length >= 2 && (
            <Link
              href="/porownaj"
              className="px-4 py-2 bg-[#B8963E] text-[#1C1C1E] text-[10px] font-bold uppercase tracking-[0.15em] hover:bg-[#c9a84c] transition-colors"
              style={{ fontFamily: "'Cormorant SC', serif" }}
            >
              Porównaj
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
