"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Search, X, ArrowRight, MapPin } from "lucide-react";
import { products, artisans } from "../../lib/mock-data";

interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
}

export function SearchOverlay({ open, onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  // Focus input when opened
  useEffect(() => {
    if (open) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setQuery("");
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [open]);

  // Close on Escape
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    if (open) {
      document.addEventListener("keydown", handleKey);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  // Search results
  const results = useMemo(() => {
    if (!query.trim() || query.length < 2) return { products: [], artisans: [] };
    const q = query.toLowerCase();
    return {
      products: products.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.artisan.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      ).slice(0, 4),
      artisans: artisans.filter(
        (a) =>
          a.name.toLowerCase().includes(q) ||
          a.city.toLowerCase().includes(q) ||
          a.specialty.toLowerCase().includes(q)
      ).slice(0, 2),
    };
  }, [query]);

  const hasResults = results.products.length > 0 || results.artisans.length > 0;
  const hasQuery = query.trim().length >= 2;

  function handleNavigate(href: string) {
    onClose();
    router.push(href);
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[90] flex flex-col">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-[#1C1C1E]/95 backdrop-blur-md" onClick={onClose} />

      {/* Content */}
      <div className="relative z-10 w-full max-w-3xl mx-auto mt-20 md:mt-32 px-6">
        {/* Search input */}
        <div className="relative mb-8">
          <Search className="absolute left-0 top-1/2 -translate-y-1/2 h-6 w-6 text-[#B8963E]" strokeWidth={1.5} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Czego szukasz?"
            className="w-full pl-10 pr-12 py-4 bg-transparent border-b-2 border-[#B8963E]/30 focus:border-[#B8963E] text-2xl md:text-3xl text-[#D4C5B0] placeholder:text-[#D4C5B0]/20 outline-none transition-colors"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          />
          <button
            onClick={onClose}
            className="absolute right-0 top-1/2 -translate-y-1/2 p-2 text-[#D4C5B0]/40 hover:text-[#D4C5B0] transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Results */}
        {hasQuery && hasResults && (
          <div className="space-y-8 max-h-[50vh] overflow-y-auto">
            {/* Products */}
            {results.products.length > 0 && (
              <div>
                <h3
                  className="text-[10px] uppercase tracking-[0.2em] text-[#B8963E] mb-4"
                  style={{ fontFamily: "'Cormorant SC', serif" }}
                >
                  Produkty
                </h3>
                <div className="space-y-1">
                  {results.products.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => handleNavigate(`/produkty/${p.slug}`)}
                      className="w-full flex items-center gap-4 p-3 hover:bg-[#D4C5B0]/5 transition-colors text-left cursor-pointer group"
                    >
                      <div className="w-12 h-14 shrink-0 overflow-hidden bg-[#141416]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={p.image} alt="" className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p
                          className="text-sm text-[#D4C5B0] group-hover:text-white transition-colors truncate"
                          style={{ fontFamily: "'Cormorant Garamond', serif" }}
                        >
                          {p.name}
                        </p>
                        <p className="text-[10px] uppercase tracking-wider text-[#D4C5B0]/30">
                          {p.artisan} · {p.category}
                        </p>
                      </div>
                      <span
                        className="text-sm text-[#B8963E] shrink-0"
                        style={{ fontFamily: "'Cormorant Garamond', serif" }}
                      >
                        {p.price.toLocaleString("pl-PL")} PLN
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Artisans */}
            {results.artisans.length > 0 && (
              <div>
                <h3
                  className="text-[10px] uppercase tracking-[0.2em] text-[#B8963E] mb-4"
                  style={{ fontFamily: "'Cormorant SC', serif" }}
                >
                  Rzemieślnicy
                </h3>
                <div className="space-y-1">
                  {results.artisans.map((a) => (
                    <button
                      key={a.id}
                      onClick={() => handleNavigate(`/rzemieslnicy/${a.slug}`)}
                      className="w-full flex items-center gap-4 p-3 hover:bg-[#D4C5B0]/5 transition-colors text-left cursor-pointer group"
                    >
                      <div className="w-12 h-12 shrink-0 overflow-hidden bg-[#141416] rounded-full">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={a.image} alt="" className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p
                          className="text-sm text-[#D4C5B0] group-hover:text-white transition-colors"
                          style={{ fontFamily: "'Cormorant Garamond', serif" }}
                        >
                          {a.name}
                        </p>
                        <p className="flex items-center text-[10px] uppercase tracking-wider text-[#D4C5B0]/30">
                          <MapPin className="w-2.5 h-2.5 mr-1" /> {a.city} · {a.specialty}
                        </p>
                      </div>
                      <ArrowRight className="h-4 w-4 text-[#D4C5B0]/20 group-hover:text-[#B8963E] transition-colors shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* View all link */}
            <div className="pt-4 border-t border-[#D4C5B0]/10">
              <button
                onClick={() => handleNavigate(`/produkty`)}
                className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-[#B8963E] hover:text-[#c9a84c] transition-colors cursor-pointer"
                style={{ fontFamily: "'Cormorant SC', serif" }}
              >
                Przeglądaj cały katalog
                <ArrowRight className="h-3 w-3" />
              </button>
            </div>
          </div>
        )}

        {/* No results */}
        {hasQuery && !hasResults && (
          <div className="text-center py-12">
            <p className="text-lg text-[#D4C5B0]/30" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              Nie znaleziono wyników dla &ldquo;{query}&rdquo;
            </p>
            <button
              onClick={() => handleNavigate("/produkty")}
              className="inline-flex items-center gap-2 mt-6 text-[10px] uppercase tracking-[0.2em] text-[#B8963E] hover:text-[#c9a84c] transition-colors cursor-pointer"
              style={{ fontFamily: "'Cormorant SC', serif" }}
            >
              Przeglądaj katalog
              <ArrowRight className="h-3 w-3" />
            </button>
          </div>
        )}

        {/* Hints when empty */}
        {!hasQuery && (
          <div className="space-y-6">
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#D4C5B0]/20 mb-4" style={{ fontFamily: "'Cormorant SC', serif" }}>
              Popularne wyszukiwania
            </p>
            <div className="flex flex-wrap gap-2">
              {["Ceramika", "Drewno", "Biżuteria", "Misa", "Lampa"].map((term) => (
                <button
                  key={term}
                  onClick={() => setQuery(term)}
                  className="px-4 py-2 border border-[#D4C5B0]/10 text-[10px] uppercase tracking-[0.15em] text-[#D4C5B0]/40 hover:border-[#B8963E]/30 hover:text-[#D4C5B0]/70 transition-colors cursor-pointer"
                  style={{ fontFamily: "'Cormorant SC', serif" }}
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
