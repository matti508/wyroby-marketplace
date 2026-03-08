"use client";
import Link from "next/link";
import { Heart, Award } from "lucide-react";

interface ProductCardProps {
  id: string;
  slug?: string;
  name: string;
  artisan: string;
  price: number;
  image: string;
  verified?: boolean;
  hero?: boolean;
  className?: string;
}

export function ProductCard({ id, slug, name, artisan, price, image, verified, hero, className }: ProductCardProps) {
  const classNameStr = `group relative flex flex-col overflow-hidden bg-[#141416] transition-all duration-500 hover:brightness-110 ${className ?? ""}`;
  const children = (
    <>
      <div className={`relative overflow-hidden bg-[#0a0a0b] ${hero ? "aspect-[3/4] md:aspect-auto md:min-h-[560px]" : "aspect-[4/3]"}`}>
        <img src={image} alt={name} className="h-full w-full object-cover transition-transform duration-700 will-change-transform group-hover:scale-105" />
        {/* gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C1E]/60 via-transparent to-transparent" />
        <button
          className="absolute right-3 top-3 translate-y-2 opacity-0 transition-all duration-300 hover:scale-110 group-hover:translate-y-0 group-hover:opacity-100"
          onClick={(e) => e.preventDefault()}
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1C1C1E]/80 ring-1 ring-[#B8963E]/40 text-[#B8963E] backdrop-blur-sm hover:bg-[#B8963E] hover:text-white hover:ring-[#B8963E]">
            <Heart className="h-4 w-4" />
          </div>
        </button>
        {verified && (
          <div className="absolute left-3 top-3 flex items-center gap-1 bg-[#B8963E] px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-[#1C1C1E]">
            <Award className="h-3 w-3" />
            <span>Zweryfikowany</span>
          </div>
        )}
      </div>
      <div className={`flex flex-col ${hero ? "p-6" : "p-4"}`}>
        <p className="mb-1 text-[10px] uppercase tracking-[0.2em] text-[#B8963E]/60" style={{ fontFamily: "'Cormorant SC', serif" }}>{artisan}</p>
        <h3
          className={`leading-snug text-[#D4C5B0] transition-colors group-hover:text-[#B8963E] ${hero ? "text-2xl mb-4" : "text-base mb-3"}`}
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          {name}
        </h3>
        <p className={`text-[#D4C5B0]/50 ${hero ? "text-lg" : "text-sm"}`} style={{ fontFamily: "'Cormorant Garamond', serif" }}>
          {price.toLocaleString("pl-PL")} PLN
        </p>
      </div>
    </>
  );

  if (slug) {
    return (
      <Link href={`/produkty/${slug}`} className={classNameStr}>
        {children}
      </Link>
    );
  }

  return (
    <div className={classNameStr}>
      {children}
    </div>
  );
}
