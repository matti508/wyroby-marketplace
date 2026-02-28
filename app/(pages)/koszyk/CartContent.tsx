"use client";

import Link from "next/link";
import { ShoppingBag, Minus, Plus, Trash2, ArrowRight } from "lucide-react";
import { useCartStore } from "../../lib/cart-store";

export function CartContent() {
  const items = useCartStore((s) => s.items);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const clearCart = useCartStore((s) => s.clearCart);
  const totalItems = useCartStore((s) => s.totalItems);
  const totalPrice = useCartStore((s) => s.totalPrice);

  const count = totalItems();
  const total = totalPrice();

  /* ── Empty state ── */
  if (items.length === 0) {
    return (
      <div className="bg-[#1C1C1E] min-h-screen">
        <div className="container mx-auto px-6 py-20">
          <div className="max-w-2xl mx-auto text-center">
            <ShoppingBag
              className="w-14 h-14 text-[#D4C5B0]/15 mx-auto mb-8"
              strokeWidth={1}
            />
            <h1
              className="text-3xl text-[#D4C5B0]/40 mb-4"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Twój koszyk jest pusty
            </h1>
            <p className="text-sm text-[#D4C5B0]/30 font-light mb-12">
              Odkryj unikatowe wyroby polskich rzemieślników i dodaj je do
              koszyka.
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

  /* ── Cart with items ── */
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
              Zakupy
            </span>
            <h1
              className="text-3xl md:text-4xl font-light text-[#D4C5B0]"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Koszyk{" "}
              <span className="text-lg text-[#D4C5B0]/30">({count})</span>
            </h1>
          </div>
          <button
            onClick={clearCart}
            className="text-[10px] uppercase tracking-widest text-[#D4C5B0]/30 hover:text-[#C4714A] transition-colors cursor-pointer"
            style={{ fontFamily: "'Cormorant SC', serif" }}
          >
            Wyczyść koszyk
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
          {/* Items list */}
          <div className="lg:col-span-2 space-y-0 divide-y divide-[#B8963E]/10">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex gap-6 py-8 first:pt-0"
              >
                {/* Thumbnail */}
                <Link
                  href={`/produkty/${item.slug}`}
                  className="shrink-0 w-24 h-28 md:w-32 md:h-36 overflow-hidden bg-[#141416]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt={item.name}
                    className="object-cover w-full h-full opacity-80 hover:opacity-100 transition-opacity"
                  />
                </Link>

                {/* Details */}
                <div className="flex-1 flex flex-col justify-between min-w-0">
                  <div>
                    <p
                      className="text-[10px] uppercase tracking-[0.2em] text-[#D4C5B0]/30 mb-1"
                      style={{ fontFamily: "'Cormorant SC', serif" }}
                    >
                      {item.artisan}
                    </p>
                    <Link
                      href={`/produkty/${item.slug}`}
                      className="text-base text-[#D4C5B0] hover:text-white transition-colors line-clamp-2"
                      style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    >
                      {item.name}
                    </Link>
                  </div>

                  <div className="flex items-center justify-between mt-4">
                    {/* Quantity */}
                    <div className="flex items-center gap-0 border border-[#D4C5B0]/15">
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                        className="w-9 h-9 flex items-center justify-center text-[#D4C5B0]/40 hover:text-[#B8963E] transition-colors cursor-pointer"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="w-10 text-center text-sm text-[#D4C5B0]">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                        className="w-9 h-9 flex items-center justify-center text-[#D4C5B0]/40 hover:text-[#B8963E] transition-colors cursor-pointer"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>

                    <div className="flex items-center gap-6">
                      {/* Price */}
                      <span
                        className="text-base text-[#B8963E]"
                        style={{
                          fontFamily: "'Cormorant Garamond', serif",
                        }}
                      >
                        {(item.price * item.quantity).toLocaleString("pl-PL")}{" "}
                        <span className="text-xs">PLN</span>
                      </span>

                      {/* Remove */}
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-[#D4C5B0]/20 hover:text-[#C4714A] transition-colors cursor-pointer"
                        aria-label="Usuń"
                      >
                        <Trash2 className="h-4 w-4" strokeWidth={1.5} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-8 bg-[#141416] p-8">
              <h2
                className="text-[11px] uppercase tracking-[0.2em] text-[#D4C5B0]/50 mb-8"
                style={{ fontFamily: "'Cormorant SC', serif" }}
              >
                Podsumowanie
              </h2>

              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-sm">
                  <span className="text-[#D4C5B0]/40 font-light">
                    Produkty ({count})
                  </span>
                  <span className="text-[#D4C5B0]/60">
                    {total.toLocaleString("pl-PL")} PLN
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#D4C5B0]/40 font-light">
                    Dostawa
                  </span>
                  <span className="text-[#D4C5B0]/40 text-xs italic">
                    Obliczana przy zamówieniu
                  </span>
                </div>
              </div>

              <div className="border-t border-[#B8963E]/10 pt-6 mb-8">
                <div className="flex justify-between items-baseline">
                  <span
                    className="text-[11px] uppercase tracking-[0.2em] text-[#D4C5B0]/50"
                    style={{ fontFamily: "'Cormorant SC', serif" }}
                  >
                    Razem
                  </span>
                  <span
                    className="text-2xl text-[#B8963E]"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    {total.toLocaleString("pl-PL")}{" "}
                    <span className="text-sm">PLN</span>
                  </span>
                </div>
              </div>

              <button
                className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-[#B8963E] text-[#1C1C1E] text-[11px] font-bold uppercase tracking-[0.2em] transition-colors hover:bg-[#c9a84c] cursor-pointer"
                style={{ fontFamily: "'Cormorant SC', serif" }}
              >
                Przejdź do kasy
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </button>

              <Link
                href="/produkty"
                className="block text-center mt-6 text-[10px] uppercase tracking-widest text-[#D4C5B0]/30 hover:text-[#B8963E] transition-colors"
                style={{ fontFamily: "'Cormorant SC', serif" }}
              >
                Kontynuuj zakupy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
