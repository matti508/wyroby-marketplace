"use client";

import Link from "next/link";
import Image from "next/image";
import { X, GitCompareArrows, ShoppingBag } from "lucide-react";
import { useCompareStore } from "../../lib/compare-store";
import { useCartStore } from "../../lib/cart-store";
import { toast } from "sonner";

const compareRows = [
  { label: "Cena", key: "price" },
  { label: "Kategoria", key: "category" },
  { label: "Rzemieślnik", key: "artisan" },
  { label: "Materiały", key: "materials" },
  { label: "Wysyłka", key: "shipping" },
] as const;

export function CompareContent() {
  const { items, removeItem, clearAll } = useCompareStore();
  const addToCart = useCartStore((s) => s.addItem);

  function handleAddToCart(item: (typeof items)[number]) {
    addToCart({
      id: item.id,
      slug: item.slug,
      name: item.name,
      artisan: item.artisan,
      price: item.price,
      image: item.image,
      quantity: 1,
    });
    toast.success(`${item.name} dodano do koszyka`);
  }

  if (items.length < 2) {
    return (
      <div className="bg-[#1C1C1E] min-h-[60vh]">
        <div className="container mx-auto px-6 py-24 text-center">
          <GitCompareArrows className="h-12 w-12 text-[#D4C5B0]/10 mx-auto mb-6" strokeWidth={1} />
          <h1
            className="text-3xl text-[#D4C5B0] mb-4"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Porównywarka
          </h1>
          <p className="text-sm text-[#D4C5B0]/40 mb-8">
            Dodaj co najmniej 2 produkty do porównania.
          </p>
          <Link
            href="/produkty"
            className="inline-block px-8 py-3 bg-[#B8963E] text-[#1C1C1E] text-[10px] font-bold uppercase tracking-[0.15em] hover:bg-[#c9a84c] transition-colors"
            style={{ fontFamily: "'Cormorant SC', serif" }}
          >
            Przeglądaj produkty
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#1C1C1E]">
      <div className="container mx-auto px-6 py-16">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <span
              className="block text-[10px] uppercase tracking-[0.3em] text-[#B8963E] mb-2"
              style={{ fontFamily: "'Cormorant SC', serif" }}
            >
              Narzędzie
            </span>
            <h1
              className="text-3xl md:text-4xl font-light text-[#D4C5B0]"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Porównaj produkty
            </h1>
          </div>
          <button
            onClick={clearAll}
            className="text-[10px] uppercase tracking-wider text-[#D4C5B0]/30 hover:text-[#D4C5B0]/60 transition-colors cursor-pointer"
            style={{ fontFamily: "'Cormorant SC', serif" }}
          >
            Wyczyść wszystko
          </button>
        </div>

        {/* Compare table */}
        <div className="border border-[#D4C5B0]/8 rounded-sm overflow-hidden">
          {/* Product images row */}
          <div className="grid" style={{ gridTemplateColumns: `180px repeat(${items.length}, 1fr)` }}>
            <div className="p-4 border-r border-b border-[#D4C5B0]/8" />
            {items.map((item) => (
              <div key={item.slug} className="p-4 border-r border-b border-[#D4C5B0]/8 last:border-r-0 text-center">
                <div className="relative">
                  <button
                    onClick={() => removeItem(item.slug)}
                    className="absolute -top-1 -right-1 w-6 h-6 bg-[#1C1C1E] border border-[#D4C5B0]/15 rounded-full flex items-center justify-center text-[#D4C5B0]/30 hover:text-red-400 hover:border-red-400/30 transition-colors cursor-pointer z-10"
                  >
                    <X className="h-3 w-3" />
                  </button>
                  <div className="relative w-full aspect-square rounded-sm overflow-hidden mb-3 bg-[#141416]">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                      sizes="300px"
                    />
                  </div>
                  <Link
                    href={`/produkty/${item.slug}`}
                    className="text-sm text-[#D4C5B0] hover:text-[#B8963E] transition-colors"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    {item.name}
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Data rows */}
          {compareRows.map(({ label, key }) => (
            <div
              key={key}
              className="grid"
              style={{ gridTemplateColumns: `180px repeat(${items.length}, 1fr)` }}
            >
              <div className="p-4 border-r border-b border-[#D4C5B0]/8 flex items-center">
                <span
                  className="text-[10px] uppercase tracking-[0.15em] text-[#D4C5B0]/40"
                  style={{ fontFamily: "'Cormorant SC', serif" }}
                >
                  {label}
                </span>
              </div>
              {items.map((item) => {
                let value: React.ReactNode;
                switch (key) {
                  case "price":
                    value = (
                      <span className="text-[#B8963E]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                        {item.price.toLocaleString("pl-PL")} PLN
                      </span>
                    );
                    break;
                  case "materials":
                    value = (
                      <div className="flex flex-wrap gap-1">
                        {item.materials.map((m) => (
                          <span key={m} className="px-2 py-0.5 bg-[#D4C5B0]/5 text-[10px] text-[#D4C5B0]/50 rounded-sm">
                            {m}
                          </span>
                        ))}
                      </div>
                    );
                    break;
                  default:
                    value = <span className="text-[#D4C5B0]/60">{item[key]}</span>;
                }
                return (
                  <div key={item.slug} className="p-4 border-r border-b border-[#D4C5B0]/8 last:border-r-0 text-sm">
                    {value}
                  </div>
                );
              })}
            </div>
          ))}

          {/* Add to cart row */}
          <div className="grid" style={{ gridTemplateColumns: `180px repeat(${items.length}, 1fr)` }}>
            <div className="p-4 border-r border-[#D4C5B0]/8" />
            {items.map((item) => (
              <div key={item.slug} className="p-4 border-r border-[#D4C5B0]/8 last:border-r-0 text-center">
                <button
                  onClick={() => handleAddToCart(item)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#B8963E] text-[#1C1C1E] text-[10px] font-bold uppercase tracking-[0.15em] hover:bg-[#c9a84c] transition-colors cursor-pointer"
                  style={{ fontFamily: "'Cormorant SC', serif" }}
                >
                  <ShoppingBag className="h-3.5 w-3.5" strokeWidth={2} />
                  Do koszyka
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
