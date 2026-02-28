import type { Metadata } from "next";
import Link from "next/link";
import { Award } from "lucide-react";
import { products, categories, type Product } from "../../lib/mock-data";
import { CatalogSort } from "../../components/catalog/CatalogControls";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Katalog Produktów — WYROBY",
  description: "Przeglądaj unikatowe polskie wyroby rękodzielnicze. Meble, ceramika, biżuteria i więcej.",
};

function sortProducts(items: Product[], sort: string | undefined): Product[] {
  if (!sort) return items;
  const sorted = [...items];
  switch (sort) {
    case "price-asc":
      return sorted.sort((a, b) => a.price - b.price);
    case "price-desc":
      return sorted.sort((a, b) => b.price - a.price);
    case "name-asc":
      return sorted.sort((a, b) => a.name.localeCompare(b.name, "pl"));
    case "name-desc":
      return sorted.sort((a, b) => b.name.localeCompare(a.name, "pl"));
    default:
      return sorted;
  }
}

function getPriceRange(items: Product[]): { min: number; max: number } {
  if (items.length === 0) return { min: 0, max: 0 };
  const prices = items.map((p) => p.price);
  return { min: Math.min(...prices), max: Math.max(...prices) };
}

export default async function CatalogPage({
  searchParams,
}: {
  searchParams: Promise<{ kategoria?: string; sort?: string }>;
}) {
  const params = await searchParams;
  const activeCategory = params.kategoria;
  const activeSort = params.sort;

  const filtered = activeCategory
    ? products.filter((p) => p.categorySlug === activeCategory)
    : products;

  const sorted = sortProducts(filtered, activeSort);
  const priceRange = getPriceRange(filtered);

  // Count products per category (only those with products)
  const categoryCounts = categories.map((cat) => ({
    ...cat,
    count: products.filter((p) => p.categorySlug === cat.slug).length,
  }));

  return (
    <div className="bg-[#1C1C1E] min-h-[60vh]">
      {/* Header */}
      <div className="border-b border-[#B8963E]/10">
        <div className="container mx-auto px-6 py-20 md:py-28">
          <span
            className="text-[10px] uppercase tracking-[0.3em] text-[#B8963E] mb-4 block"
            style={{ fontFamily: "'Cormorant SC', serif" }}
          >
            Katalog
          </span>
          <h1
            className="text-4xl md:text-5xl lg:text-6xl font-light text-[#D4C5B0]"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Wszystkie Wyroby
          </h1>
          {activeCategory && (
            <p className="mt-4 text-sm text-[#D4C5B0]/40 font-light">
              Kategoria:{" "}
              <span className="text-[#B8963E]">
                {categories.find((c) => c.slug === activeCategory)?.name || activeCategory}
              </span>
            </p>
          )}
        </div>
      </div>

      <div className="container mx-auto px-6 py-12">
        {/* Filters row */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-12">
          {/* Category pills */}
          <div className="flex flex-wrap gap-2">
            <Link
              href="/produkty"
              className={`px-4 py-2 text-[10px] uppercase tracking-[0.2em] border transition-colors duration-300 ${
                !activeCategory
                  ? "border-[#B8963E] text-[#B8963E]"
                  : "border-[#D4C5B0]/15 text-[#D4C5B0]/40 hover:border-[#B8963E]/40 hover:text-[#D4C5B0]/70"
              }`}
              style={{ fontFamily: "'Cormorant SC', serif" }}
            >
              Wszystkie
              <span className="ml-1.5 text-[8px] opacity-50">{products.length}</span>
            </Link>
            {categoryCounts
              .filter((cat) => cat.count > 0)
              .map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/produkty?kategoria=${cat.slug}${activeSort ? `&sort=${activeSort}` : ""}`}
                  className={`px-4 py-2 text-[10px] uppercase tracking-[0.2em] border transition-colors duration-300 ${
                    activeCategory === cat.slug
                      ? "border-[#B8963E] text-[#B8963E]"
                      : "border-[#D4C5B0]/15 text-[#D4C5B0]/40 hover:border-[#B8963E]/40 hover:text-[#D4C5B0]/70"
                  }`}
                  style={{ fontFamily: "'Cormorant SC', serif" }}
                >
                  {cat.name}
                  <span className="ml-1.5 text-[8px] opacity-50">{cat.count}</span>
                </Link>
              ))}
          </div>

          {/* Sort dropdown */}
          <Suspense>
            <CatalogSort />
          </Suspense>
        </div>

        {/* Results info bar */}
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-[#D4C5B0]/5">
          <p
            className="text-[11px] text-[#D4C5B0]/30 uppercase tracking-widest"
            style={{ fontFamily: "'Cormorant SC', serif" }}
          >
            {sorted.length} {sorted.length === 1 ? "wyrób" : "wyrobów"}
            {priceRange.min !== priceRange.max && (
              <span className="ml-3 text-[#D4C5B0]/20">
                {priceRange.min.toLocaleString("pl-PL")} – {priceRange.max.toLocaleString("pl-PL")} PLN
              </span>
            )}
          </p>
          {activeCategory && (
            <Link
              href="/produkty"
              className="text-[10px] uppercase tracking-widest text-[#D4C5B0]/30 hover:text-[#B8963E] transition-colors"
              style={{ fontFamily: "'Cormorant SC', serif" }}
            >
              Wyczyść filtry
            </Link>
          )}
        </div>

        {/* Product grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-12">
          {sorted.map((p) => (
            <Link key={p.id} href={`/produkty/${p.slug}`} className="group">
              <div className="overflow-hidden aspect-[4/5] mb-4 relative bg-[#141416]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.image}
                  alt={p.name}
                  className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141416]/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                {p.verified && (
                  <div className="absolute top-3 left-3 flex items-center gap-1 bg-[#1C1C1E]/80 backdrop-blur-sm px-2 py-1">
                    <Award className="h-3 w-3 text-[#B8963E]" strokeWidth={1.5} />
                    <span className="text-[8px] uppercase tracking-wider text-[#B8963E]">Zweryfikowany</span>
                  </div>
                )}
              </div>
              <p
                className="text-[10px] uppercase tracking-[0.15em] text-[#D4C5B0]/40 mb-1"
                style={{ fontFamily: "'Cormorant SC', serif" }}
              >
                {p.artisan}
              </p>
              <h3
                className="text-base text-[#D4C5B0] group-hover:text-white transition-colors mb-2 leading-snug"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                {p.name}
              </h3>
              <p
                className="text-sm text-[#B8963E]"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                {p.price.toLocaleString("pl-PL")} <span className="text-[10px]">PLN</span>
              </p>
            </Link>
          ))}
        </div>

        {/* Empty state */}
        {sorted.length === 0 && (
          <div className="text-center py-24">
            <p className="text-lg text-[#D4C5B0]/40" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              Brak wyrobów w tej kategorii.
            </p>
            <Link
              href="/produkty"
              className="inline-block mt-6 text-[10px] uppercase tracking-[0.2em] text-[#B8963E] hover:underline"
              style={{ fontFamily: "'Cormorant SC', serif" }}
            >
              Zobacz wszystkie
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
