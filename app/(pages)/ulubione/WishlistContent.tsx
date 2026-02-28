"use client";

import Link from "next/link";
import { Heart, Trash2, ShoppingBag } from "lucide-react";
import { useWishlistStore } from "../../lib/wishlist-store";
import { useCartStore } from "../../lib/cart-store";
import { toast } from "sonner";

export function WishlistContent() {
  const items = useWishlistStore((s) => s.items);
  const removeItem = useWishlistStore((s) => s.removeItem);
  const clearWishlist = useWishlistStore((s) => s.clearWishlist);
  const addToCart = useCartStore((s) => s.addItem);

  function handleAddToCart(item: (typeof items)[number]) {
    addToCart(item);
    toast.success(`Dodano "${item.name}" do koszyka`);
  }

  /* ── Empty state ── */
  if (items.length === 0) {
    return (
      <div className="bg-[#1C1C1E] min-h-screen">
        <div className="container mx-auto px-6 py-20">
          <div className="max-w-2xl mx-auto text-center">
            <Heart className="w-14 h-14 text-[#D4C5B0]/15 mx-auto mb-8" strokeWidth={1} />
            <h1
              className="text-3xl text-[#D4C5B0]/40 mb-4"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Brak ulubionych
            </h1>
            <p className="text-sm text-[#D4C5B0]/30 font-light mb-12">
              Dodaj wyroby do ulubionych, klikając ikonę serca przy produkcie.
            </p>
            <Link
              href="/produkty"
              className="inline-block px-10 py-4 bg-[#B8963E] text-[#1C1C1E] text-[11px] font-bold uppercase tracking-[0.2em] transition-colors hover:bg-[#c9a84c]"
              style={{ fontFamily: "'Cormorant SC', serif" }}
            >
              Przeglądaj wyroby
            </Link>
          </div>
        </div>
      </div>
    );
  }

  /* ── Wishlist with items ── */
  return (
    <div className="bg-[#1C1C1E] min-h-screen">
      <div className="container mx-auto px-6 py-12">
        {/* Header */}
        <div className="flex items-end justify-between mb-12">
          <div>
            <span
              className="block text-[10px] uppercase tracking-[0.3em] text-[#B8963E] mb-2"
              style={{ fontFamily: "'Cormorant SC', serif" }}
            >
              Zapisane
            </span>
            <h1
              className="text-3xl md:text-4xl font-light text-[#D4C5B0]"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Ulubione{" "}
              <span className="text-lg text-[#D4C5B0]/30">({items.length})</span>
            </h1>
          </div>
          <button
            onClick={clearWishlist}
            className="text-[10px] uppercase tracking-widest text-[#D4C5B0]/30 hover:text-[#C4714A] transition-colors cursor-pointer"
            style={{ fontFamily: "'Cormorant SC', serif" }}
          >
            Wyczyść listę
          </button>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-10">
          {items.map((item) => (
            <div key={item.id} className="group relative">
              <Link href={`/produkty/${item.slug}`}>
                <div className="overflow-hidden aspect-[4/5] mb-4 bg-[#141416] relative">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt={item.name}
                    className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                  />
                </div>
                <p
                  className="text-[10px] uppercase tracking-[0.15em] text-[#D4C5B0]/40 mb-1"
                  style={{ fontFamily: "'Cormorant SC', serif" }}
                >
                  {item.artisan}
                </p>
                <h3
                  className="text-base text-[#D4C5B0] group-hover:text-white transition-colors mb-2 leading-snug"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {item.name}
                </h3>
                <p className="text-sm text-[#B8963E]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                  {item.price.toLocaleString("pl-PL")} <span className="text-[10px]">PLN</span>
                </p>
              </Link>

              {/* Actions */}
              <div className="flex gap-2 mt-4">
                <button
                  onClick={() => handleAddToCart(item)}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-[#B8963E] text-[#1C1C1E] text-[9px] font-bold uppercase tracking-[0.15em] transition-colors hover:bg-[#c9a84c] cursor-pointer"
                  style={{ fontFamily: "'Cormorant SC', serif" }}
                >
                  <ShoppingBag className="h-3.5 w-3.5" strokeWidth={1.5} />
                  Do koszyka
                </button>
                <button
                  onClick={() => removeItem(item.id)}
                  className="px-3 py-3 border border-[#D4C5B0]/15 text-[#D4C5B0]/30 hover:text-[#C4714A] hover:border-[#C4714A]/30 transition-colors cursor-pointer"
                  aria-label="Usuń z ulubionych"
                >
                  <Trash2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
