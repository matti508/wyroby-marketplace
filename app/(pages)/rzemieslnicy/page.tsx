import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, Award } from "lucide-react";
import { artisans, getProductsByArtisan } from "../../lib/mock-data";
import { ArtisanSearch } from "../../components/artisan/ArtisanFilters";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Rzemieślnicy — WYROBY",
  description: "Poznaj zweryfikowanych polskich rzemieślników na platformie WYROBY.",
};

export default async function ArtisansListPage({
  searchParams,
}: {
  searchParams: Promise<{ specjalizacja?: string; q?: string }>;
}) {
  const params = await searchParams;
  const activeSpecialty = params.specjalizacja;
  const query = params.q?.toLowerCase();

  // Get unique specialties from artisans
  const specialties = [...new Set(artisans.map((a) => a.specialty))];

  // Filter
  let filtered = artisans;
  if (activeSpecialty) {
    filtered = filtered.filter((a) => a.specialty.toLowerCase() === activeSpecialty.toLowerCase());
  }
  if (query) {
    filtered = filtered.filter(
      (a) =>
        a.name.toLowerCase().includes(query) ||
        a.city.toLowerCase().includes(query) ||
        a.specialty.toLowerCase().includes(query) ||
        a.bio.toLowerCase().includes(query)
    );
  }

  return (
    <div className="bg-[#1C1C1E] min-h-[60vh]">
      {/* Header */}
      <div className="border-b border-[#B8963E]/10">
        <div className="container mx-auto px-6 py-20 md:py-28">
          <span
            className="text-[10px] uppercase tracking-[0.3em] text-[#B8963E] mb-4 block"
            style={{ fontFamily: "'Cormorant SC', serif" }}
          >
            Nasi Twórcy
          </span>
          <h1
            className="text-4xl md:text-5xl lg:text-6xl font-light text-[#D4C5B0]"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Rzemieślnicy
          </h1>
          <p className="mt-4 text-sm text-[#D4C5B0]/40 font-light max-w-lg">
            Każdy z naszych twórców został osobiście zweryfikowany. Poznaj ludzi, którzy stoją za wyrobami.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-6 py-12">
        {/* Filters row */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-12">
          {/* Specialty pills */}
          <div className="flex flex-wrap gap-2">
            <Link
              href="/rzemieslnicy"
              className={`px-4 py-2 text-[10px] uppercase tracking-[0.2em] border transition-colors duration-300 ${
                !activeSpecialty
                  ? "border-[#B8963E] text-[#B8963E]"
                  : "border-[#D4C5B0]/15 text-[#D4C5B0]/40 hover:border-[#B8963E]/40 hover:text-[#D4C5B0]/70"
              }`}
              style={{ fontFamily: "'Cormorant SC', serif" }}
            >
              Wszyscy
              <span className="ml-1.5 text-[8px] opacity-50">{artisans.length}</span>
            </Link>
            {specialties.map((spec) => {
              const count = artisans.filter((a) => a.specialty === spec).length;
              return (
                <Link
                  key={spec}
                  href={`/rzemieslnicy?specjalizacja=${encodeURIComponent(spec)}${query ? `&q=${query}` : ""}`}
                  className={`px-4 py-2 text-[10px] uppercase tracking-[0.2em] border transition-colors duration-300 ${
                    activeSpecialty === spec
                      ? "border-[#B8963E] text-[#B8963E]"
                      : "border-[#D4C5B0]/15 text-[#D4C5B0]/40 hover:border-[#B8963E]/40 hover:text-[#D4C5B0]/70"
                  }`}
                  style={{ fontFamily: "'Cormorant SC', serif" }}
                >
                  {spec}
                  <span className="ml-1.5 text-[8px] opacity-50">{count}</span>
                </Link>
              );
            })}
          </div>

          {/* Search */}
          <Suspense>
            <ArtisanSearch />
          </Suspense>
        </div>

        {/* Results count */}
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-[#D4C5B0]/5">
          <p
            className="text-[11px] text-[#D4C5B0]/30 uppercase tracking-widest"
            style={{ fontFamily: "'Cormorant SC', serif" }}
          >
            {filtered.length} {filtered.length === 1 ? "twórca" : "twórców"}
          </p>
          {(activeSpecialty || query) && (
            <Link
              href="/rzemieslnicy"
              className="text-[10px] uppercase tracking-widest text-[#D4C5B0]/30 hover:text-[#B8963E] transition-colors"
              style={{ fontFamily: "'Cormorant SC', serif" }}
            >
              Wyczyść filtry
            </Link>
          )}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {filtered.map((a) => {
            const productCount = getProductsByArtisan(a.slug).length;
            return (
              <Link key={a.id} href={`/rzemieslnicy/${a.slug}`} className="group">
                <div className="overflow-hidden aspect-[4/5] mb-6 relative bg-[#141416]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={a.image}
                    alt={a.name}
                    className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141416]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <span className="text-[9px] uppercase tracking-wider text-[#D4C5B0]/60">
                      {productCount} {productCount === 1 ? "wyrób" : "wyrobów"}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <Award className="h-3 w-3 text-[#B8963E]" strokeWidth={1.5} />
                  <p
                    className="text-[10px] uppercase tracking-[0.2em] text-[#B8963E]"
                    style={{ fontFamily: "'Cormorant SC', serif" }}
                  >
                    {a.specialty}
                  </p>
                </div>
                <h3
                  className="text-xl font-light text-[#D4C5B0] mb-2 group-hover:text-white transition-colors duration-300"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {a.name}
                </h3>
                <p className="flex items-center text-[10px] text-[#D4C5B0]/40 tracking-widest uppercase mb-3">
                  <MapPin className="w-2.5 h-2.5 mr-1.5 shrink-0" strokeWidth={1.5} />
                  {a.city}
                </p>
                <p className="text-xs text-[#D4C5B0]/30 font-light leading-relaxed italic line-clamp-2">
                  &ldquo;{a.bio}&rdquo;
                </p>
              </Link>
            );
          })}
        </div>

        {/* Empty state */}
        {filtered.length === 0 && (
          <div className="text-center py-24">
            <p className="text-lg text-[#D4C5B0]/40" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              Nie znaleziono rzemieślników.
            </p>
            <Link
              href="/rzemieslnicy"
              className="inline-block mt-6 text-[10px] uppercase tracking-[0.2em] text-[#B8963E] hover:underline"
              style={{ fontFamily: "'Cormorant SC', serif" }}
            >
              Zobacz wszystkich
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
