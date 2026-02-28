"use client";

import Link from "next/link";
import Image from "next/image";
import { Clock } from "lucide-react";
import { useRecentlyViewedStore } from "../../lib/recently-viewed-store";

export function RecentlyViewed({ currentSlug }: { currentSlug: string }) {
  const items = useRecentlyViewedStore((s) => s.items).filter(
    (i) => i.slug !== currentSlug
  );

  if (items.length === 0) return null;

  return (
    <section className="border-t border-[#B8963E]/10">
      <div className="container mx-auto px-6 py-16">
        <div className="flex items-center gap-2 mb-8">
          <Clock className="h-4 w-4 text-[#B8963E]/40" strokeWidth={1.5} />
          <h2
            className="text-[11px] uppercase tracking-[0.2em] text-[#D4C5B0]/40"
            style={{ fontFamily: "'Cormorant SC', serif" }}
          >
            Ostatnio oglądane
          </h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {items.slice(0, 4).map((item) => (
            <Link
              key={item.slug}
              href={`/produkty/${item.slug}`}
              className="group"
            >
              <div className="relative aspect-[3/4] overflow-hidden rounded-sm bg-[#141416] mb-3">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width:640px) 50vw, 25vw"
                />
              </div>
              <p
                className="text-sm text-[#D4C5B0] group-hover:text-[#B8963E] transition-colors truncate"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                {item.name}
              </p>
              <p className="text-[10px] text-[#D4C5B0]/30">{item.artisan}</p>
              <p
                className="text-sm text-[#B8963E] mt-1"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                {item.price.toLocaleString("pl-PL")} PLN
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
