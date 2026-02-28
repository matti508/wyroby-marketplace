"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { useState, useRef, useEffect } from "react";

const sortOptions = [
  { value: "", label: "Polecane" },
  { value: "price-asc", label: "Cena: rosnąco" },
  { value: "price-desc", label: "Cena: malejąco" },
  { value: "name-asc", label: "Nazwa: A–Z" },
  { value: "name-desc", label: "Nazwa: Z–A" },
];

export function CatalogSort() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentSort = searchParams.get("sort") || "";
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const activeLabel = sortOptions.find((o) => o.value === currentSort)?.label || "Polecane";

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  function handleSort(value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set("sort", value);
    } else {
      params.delete("sort");
    }
    router.push(`/produkty?${params.toString()}`);
    setOpen(false);
  }

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 px-4 py-2.5 border border-[#D4C5B0]/15 text-[10px] uppercase tracking-[0.15em] text-[#D4C5B0]/60 hover:border-[#B8963E]/40 hover:text-[#D4C5B0] transition-colors cursor-pointer"
        style={{ fontFamily: "'Cormorant SC', serif" }}
      >
        {activeLabel}
        <ChevronDown className={`h-3 w-3 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-1 z-50 min-w-[180px] border border-[#D4C5B0]/15 bg-[#1C1C1E] shadow-xl">
          {sortOptions.map((opt) => (
            <button
              key={opt.value}
              onClick={() => handleSort(opt.value)}
              className={`block w-full text-left px-4 py-3 text-[10px] uppercase tracking-[0.15em] transition-colors cursor-pointer ${
                currentSort === opt.value
                  ? "text-[#B8963E] bg-[#B8963E]/5"
                  : "text-[#D4C5B0]/50 hover:text-[#D4C5B0] hover:bg-[#D4C5B0]/5"
              }`}
              style={{ fontFamily: "'Cormorant SC', serif" }}
            >
              {opt.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function CatalogViewToggle() {
  // Could be extended for grid/list view toggle
  return null;
}
