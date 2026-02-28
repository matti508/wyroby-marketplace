"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, ShoppingBag, User, Heart, Menu, X } from "lucide-react";
import { useCartStore } from "../../lib/cart-store";
import { useWishlistStore } from "../../lib/wishlist-store";
import { SearchOverlay } from "../search/SearchOverlay";
import { ThemeToggle } from "../shared/ThemeToggle";
import { NotificationsPanel } from "../shared/NotificationsPanel";

const nav = [
  { label: "Produkty", href: "/produkty" },
  { label: "Rzemieślnicy", href: "/rzemieslnicy" },
  { label: "O nas", href: "/o-nas" },
  { label: "Sprzedawaj", href: "/zostansprzedawca" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const totalItems = useCartStore((s) => s.totalItems());
  const totalWishlist = useWishlistStore((s) => s.totalItems());
  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-[#D4C5B0]/30 bg-[var(--background)]/95 backdrop-blur-sm">
        <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="relative h-10 w-10 overflow-hidden rounded-full" style={{ mixBlendMode: "multiply" }}>
              <Image src="/wyroby-logo.png" alt="WYROBY" fill className="object-cover" sizes="40px" />
            </div>
            <span className="text-2xl font-bold tracking-tight text-[#B8963E]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              WYROBY
            </span>
          </Link>
          <nav className="hidden md:flex items-center gap-8">
            {nav.map(({ label, href }) => (
              <Link key={label} href={href} className="text-sm font-medium uppercase tracking-wider text-[var(--stone)] hover:text-[#B8963E] transition-colors" style={{ fontFamily: "'Cormorant SC', serif", letterSpacing: "0.1em" }}>
                {label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-1 text-[var(--stone)]">
            <button onClick={() => setSearchOpen(true)} className="p-2 hover:text-[#B8963E] transition-colors cursor-pointer" aria-label="Szukaj"><Search className="h-5 w-5" /></button>
            <ThemeToggle />
            <NotificationsPanel />
            <Link href="/ulubione" className="hidden sm:block relative p-2 hover:text-[#B8963E] transition-colors">
              <Heart className="h-5 w-5" />
              {totalWishlist > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#B8963E] text-[10px] font-bold text-white">
                  {totalWishlist > 9 ? "9+" : totalWishlist}
                </span>
              )}
            </Link>
            <Link href="/logowanie" className="hidden sm:block p-2 hover:text-[#B8963E] transition-colors"><User className="h-5 w-5" /></Link>
            <Link href="/koszyk" className="relative p-2 hover:text-[#B8963E] transition-colors">
              <ShoppingBag className="h-5 w-5" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#B8963E] text-[10px] font-bold text-white">
                  {totalItems > 9 ? "9+" : totalItems}
                </span>
              )}
            </Link>
            <button className="md:hidden p-2 cursor-pointer" onClick={() => setOpen(!open)}>
              {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
        {open && (
          <div className="md:hidden absolute top-20 left-0 w-full bg-[var(--background)] border-b border-[#D4C5B0] p-4 flex flex-col gap-4">
            {nav.map(({ label, href }) => (
              <Link key={label} href={href} className="text-lg font-medium p-2 border-b border-[#D4C5B0]/20 text-[var(--stone)]" onClick={() => setOpen(false)}>{label}</Link>
            ))}
          </div>
        )}
      </header>
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
