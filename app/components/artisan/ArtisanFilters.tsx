"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";
import { useState, useEffect, useRef } from "react";

import { Suspense } from "react";

function ArtisanSearchContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentQuery = searchParams.get("q") || "";
  const [value, setValue] = useState(currentQuery);
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    setValue(currentQuery);
  }, [currentQuery]);

  function updateSearch(q: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (q.trim()) {
      params.set("q", q.trim());
    } else {
      params.delete("q");
    }
    const qs = params.toString();
    router.push(`/rzemieslnicy${qs ? `?${qs}` : ""}`);
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const v = e.target.value;
    setValue(v);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => updateSearch(v), 400);
  }

  function handleClear() {
    setValue("");
    updateSearch("");
  }

  return (
    <div className="relative">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#D4C5B0]/30" strokeWidth={1.5} />
      <input
        type="text"
        value={value}
        onChange={handleChange}
        placeholder="Szukaj twórcy..."
        className="w-full md:w-[220px] pl-9 pr-8 py-2.5 bg-transparent border border-[#D4C5B0]/15 text-[11px] text-[#D4C5B0]/70 placeholder:text-[#D4C5B0]/25 tracking-wider focus:outline-none focus:border-[#B8963E]/40 transition-colors"
        style={{ fontFamily: "'Cormorant SC', serif" }}
      />
      {value && (
        <button
          onClick={handleClear}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-[#D4C5B0]/30 hover:text-[#D4C5B0]/60 transition-colors cursor-pointer"
        >
          <X className="h-3 w-3" />
        </button>
      )}
    </div>
  );
}

export function ArtisanSearch() {
  return (
    <Suspense fallback={
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#D4C5B0]/30" strokeWidth={1.5} />
        <input
          type="text"
          placeholder="Szukaj twórcy..."
          disabled
          className="w-full md:w-[220px] pl-9 pr-8 py-2.5 bg-transparent border border-[#D4C5B0]/15 text-[11px] text-[#D4C5B0]/70 placeholder:text-[#D4C5B0]/25 tracking-wider focus:outline-none focus:border-[#B8963E]/40 transition-colors"
          style={{ fontFamily: "'Cormorant SC', serif" }}
        />
      </div>
    }>
      <ArtisanSearchContent />
    </Suspense>
  );
}
