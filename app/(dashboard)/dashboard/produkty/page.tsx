"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Plus,
  Search,
  MoreHorizontal,
  Edit3,
  Trash2,
  Eye,
  EyeOff,
  Package,
  ArrowUpDown,
} from "lucide-react";
import { toast } from "sonner";

/* ── Mock seller products ── */
type SellerProduct = {
  id: string;
  name: string;
  slug: string;
  category: string;
  price: number;
  stock: number;
  status: "active" | "draft" | "hidden";
  image: string;
  sold: number;
  views: number;
};

const initialProducts: SellerProduct[] = [
  {
    id: "p1",
    name: "Misa ceramiczna Wabi",
    slug: "misa-ceramiczna-wabi",
    category: "Ceramika",
    price: 420,
    stock: 5,
    status: "active",
    image: "/images/misa.webp",
    sold: 12,
    views: 342,
  },
  {
    id: "p2",
    name: "Lampa Zen Garden",
    slug: "lampa-zen-garden",
    category: "Drewno",
    price: 1850,
    stock: 2,
    status: "active",
    image: "/images/lampa.webp",
    sold: 4,
    views: 218,
  },
  {
    id: "p3",
    name: "Deska do krojenia Natur",
    slug: "deska-do-krojenia-natur",
    category: "Drewno",
    price: 340,
    stock: 8,
    status: "active",
    image: "/images/deska.webp",
    sold: 8,
    views: 156,
  },
  {
    id: "p4",
    name: "Wazon Origami",
    slug: "wazon-origami",
    category: "Ceramika",
    price: 580,
    stock: 3,
    status: "active",
    image: "/images/wazon.webp",
    sold: 6,
    views: 189,
  },
  {
    id: "p5",
    name: "Kolczyki jantarowe Bałtyk",
    slug: "kolczyki-jantarowe-baltyk",
    category: "Biżuteria",
    price: 290,
    stock: 12,
    status: "active",
    image: "/images/kolczyki.webp",
    sold: 15,
    views: 421,
  },
  {
    id: "p6",
    name: "Świecznik Spirala",
    slug: "swiecznik-spirala",
    category: "Metal",
    price: 760,
    stock: 0,
    status: "hidden",
    image: "/images/swiecznik.webp",
    sold: 2,
    views: 87,
  },
  {
    id: "p7",
    name: "Taca z żywicy Ocean",
    slug: "taca-z-zywicy-ocean",
    category: "Żywica",
    price: 520,
    stock: 4,
    status: "draft",
    image: "/images/taca.webp",
    sold: 0,
    views: 0,
  },
  {
    id: "p8",
    name: "Naszyjnik Morski Wiatr",
    slug: "naszyjnik-morski-wiatr",
    category: "Biżuteria",
    price: 380,
    stock: 6,
    status: "active",
    image: "/images/naszyjnik.webp",
    sold: 9,
    views: 267,
  },
];

const statusConfig = {
  active: { label: "Aktywny", color: "text-green-400", bg: "bg-green-400/10", dot: "bg-green-400" },
  draft: { label: "Szkic", color: "text-[#D4C5B0]/50", bg: "bg-[#D4C5B0]/5", dot: "bg-[#D4C5B0]/30" },
  hidden: { label: "Ukryty", color: "text-yellow-500", bg: "bg-yellow-500/10", dot: "bg-yellow-500" },
};

type SortKey = "name" | "price" | "stock" | "sold";
type SortDir = "asc" | "desc";

export default function SellerProductsPage() {
  const [products, setProducts] = useState(initialProducts);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "draft" | "hidden">("all");
  const [menuOpen, setMenuOpen] = useState<string | null>(null);
  const [sortKey, setSortKey] = useState<SortKey>("name");
  const [sortDir, setSortDir] = useState<SortDir>("asc");

  /* ── Filter & sort ── */
  const filtered = products
    .filter((p) => {
      if (statusFilter !== "all" && p.status !== statusFilter) return false;
      if (search && !p.name.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    })
    .sort((a, b) => {
      const mul = sortDir === "asc" ? 1 : -1;
      if (sortKey === "name") return mul * a.name.localeCompare(b.name, "pl");
      return mul * (a[sortKey] - b[sortKey]);
    });

  function toggleSort(key: SortKey) {
    if (sortKey === key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
  }

  function handleToggleStatus(id: string) {
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id !== id) return p;
        const next = p.status === "active" ? "hidden" : "active";
        toast.success(`Produkt ${next === "active" ? "aktywowany" : "ukryty"}`);
        return { ...p, status: next };
      })
    );
    setMenuOpen(null);
  }

  function handleDelete(id: string) {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    toast.success("Produkt usunięty");
    setMenuOpen(null);
  }

  const activeCount = products.filter((p) => p.status === "active").length;
  const draftCount = products.filter((p) => p.status === "draft").length;
  const hiddenCount = products.filter((p) => p.status === "hidden").length;

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <span
            className="block text-[10px] uppercase tracking-[0.3em] text-[#B8963E] mb-1"
            style={{ fontFamily: "'Cormorant SC', serif" }}
          >
            Katalog
          </span>
          <h1
            className="text-2xl md:text-3xl font-light text-[#D4C5B0]"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Moje produkty
          </h1>
        </div>
        <Link
          href="/dashboard/produkty/nowy"
          className="flex items-center gap-2 px-5 py-3 bg-[#B8963E] text-[#1C1C1E] text-[10px] font-bold uppercase tracking-[0.15em] transition-colors hover:bg-[#c9a84c] self-start"
          style={{ fontFamily: "'Cormorant SC', serif" }}
        >
          <Plus className="h-3.5 w-3.5" strokeWidth={2} />
          Dodaj produkt
        </Link>
      </div>

      {/* Filters bar */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        {/* Search */}
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#D4C5B0]/30" strokeWidth={1.5} />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Szukaj produktu..."
            className="w-full bg-[#1C1C1E] border border-[#D4C5B0]/10 rounded-sm pl-10 pr-4 py-2.5 text-sm text-[#D4C5B0] placeholder-[#D4C5B0]/20 focus:outline-none focus:border-[#B8963E]/40 transition-colors"
          />
        </div>

        {/* Status filter pills */}
        <div className="flex gap-2">
          {(
            [
              { key: "all", label: "Wszystkie", count: products.length },
              { key: "active", label: "Aktywne", count: activeCount },
              { key: "draft", label: "Szkice", count: draftCount },
              { key: "hidden", label: "Ukryte", count: hiddenCount },
            ] as const
          ).map(({ key, label, count }) => (
            <button
              key={key}
              onClick={() => setStatusFilter(key)}
              className={`px-3 py-2 text-[10px] uppercase tracking-wider rounded-sm border transition-colors cursor-pointer ${
                statusFilter === key
                  ? "border-[#B8963E]/30 bg-[#B8963E]/10 text-[#B8963E]"
                  : "border-[#D4C5B0]/10 text-[#D4C5B0]/40 hover:text-[#D4C5B0]/60 hover:border-[#D4C5B0]/20"
              }`}
              style={{ fontFamily: "'Cormorant SC', serif" }}
            >
              {label} <span className="opacity-50">({count})</span>
            </button>
          ))}
        </div>
      </div>

      {/* Products table */}
      <div className="bg-[#1C1C1E] border border-[#D4C5B0]/8 rounded-sm overflow-hidden">
        {/* Table header */}
        <div className="hidden md:grid grid-cols-[1fr_100px_100px_80px_80px_100px_48px] gap-4 px-5 py-3 border-b border-[#D4C5B0]/8 text-[9px] uppercase tracking-[0.15em] text-[#D4C5B0]/30" style={{ fontFamily: "'Cormorant SC', serif" }}>
          <span>Produkt</span>
          <button onClick={() => toggleSort("price")} className="flex items-center gap-1 cursor-pointer hover:text-[#D4C5B0]/60 transition-colors">
            Cena <ArrowUpDown className="h-3 w-3" />
          </button>
          <span>Status</span>
          <button onClick={() => toggleSort("stock")} className="flex items-center gap-1 cursor-pointer hover:text-[#D4C5B0]/60 transition-colors">
            Stan <ArrowUpDown className="h-3 w-3" />
          </button>
          <button onClick={() => toggleSort("sold")} className="flex items-center gap-1 cursor-pointer hover:text-[#D4C5B0]/60 transition-colors">
            Sprzed. <ArrowUpDown className="h-3 w-3" />
          </button>
          <span>Wyśw.</span>
          <span></span>
        </div>

        {/* Rows */}
        {filtered.length === 0 ? (
          <div className="px-5 py-12 text-center">
            <Package className="h-8 w-8 text-[#D4C5B0]/10 mx-auto mb-3" strokeWidth={1} />
            <p className="text-sm text-[#D4C5B0]/30">Brak produktów spełniających kryteria</p>
          </div>
        ) : (
          <div className="divide-y divide-[#D4C5B0]/5">
            {filtered.map((product) => {
              const st = statusConfig[product.status];
              return (
                <div
                  key={product.id}
                  className="grid grid-cols-1 md:grid-cols-[1fr_100px_100px_80px_80px_100px_48px] gap-2 md:gap-4 items-center px-5 py-4 hover:bg-[#D4C5B0]/3 transition-colors"
                >
                  {/* Product info */}
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-sm bg-[#141416] overflow-hidden shrink-0">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover opacity-70"
                        onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm text-[#D4C5B0] truncate" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                        {product.name}
                      </p>
                      <p className="text-[10px] text-[#D4C5B0]/30">{product.category}</p>
                    </div>
                  </div>

                  {/* Price */}
                  <p className="text-sm text-[#D4C5B0]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                    {product.price.toLocaleString("pl-PL")} <span className="text-[10px] text-[#D4C5B0]/40">PLN</span>
                  </p>

                  {/* Status */}
                  <div className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-sm text-[9px] uppercase tracking-wider w-fit ${st.bg}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${st.dot}`} />
                    <span className={st.color} style={{ fontFamily: "'Cormorant SC', serif" }}>
                      {st.label}
                    </span>
                  </div>

                  {/* Stock */}
                  <p className={`text-sm ${product.stock === 0 ? "text-red-400" : "text-[#D4C5B0]/60"}`}>
                    {product.stock}
                  </p>

                  {/* Sold */}
                  <p className="text-sm text-[#D4C5B0]/60">{product.sold}</p>

                  {/* Views */}
                  <p className="text-sm text-[#D4C5B0]/40">{product.views.toLocaleString("pl-PL")}</p>

                  {/* Actions menu */}
                  <div className="relative">
                    <button
                      onClick={() => setMenuOpen(menuOpen === product.id ? null : product.id)}
                      className="p-2 hover:bg-[#D4C5B0]/5 rounded-sm transition-colors cursor-pointer text-[#D4C5B0]/30 hover:text-[#D4C5B0]/60"
                    >
                      <MoreHorizontal className="h-4 w-4" strokeWidth={1.5} />
                    </button>
                    {menuOpen === product.id && (
                      <div className="absolute right-0 top-full mt-1 w-44 bg-[#242426] border border-[#D4C5B0]/10 rounded-sm shadow-lg z-20 py-1">
                        <Link
                          href={`/dashboard/produkty/${product.slug}`}
                          className="flex items-center gap-2 px-3 py-2 text-[11px] text-[#D4C5B0]/70 hover:text-[#D4C5B0] hover:bg-[#D4C5B0]/5 transition-colors"
                          onClick={() => setMenuOpen(null)}
                        >
                          <Edit3 className="h-3.5 w-3.5" strokeWidth={1.5} />
                          Edytuj
                        </Link>
                        <button
                          onClick={() => handleToggleStatus(product.id)}
                          className="w-full flex items-center gap-2 px-3 py-2 text-[11px] text-[#D4C5B0]/70 hover:text-[#D4C5B0] hover:bg-[#D4C5B0]/5 transition-colors cursor-pointer"
                        >
                          {product.status === "active" ? (
                            <><EyeOff className="h-3.5 w-3.5" strokeWidth={1.5} /> Ukryj</>
                          ) : (
                            <><Eye className="h-3.5 w-3.5" strokeWidth={1.5} /> Aktywuj</>
                          )}
                        </button>
                        <button
                          onClick={() => handleDelete(product.id)}
                          className="w-full flex items-center gap-2 px-3 py-2 text-[11px] text-red-400/70 hover:text-red-400 hover:bg-red-400/5 transition-colors cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                          Usuń
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Footer summary */}
        <div className="px-5 py-3 border-t border-[#D4C5B0]/8 flex items-center justify-between">
          <p className="text-[10px] text-[#D4C5B0]/30">
            {filtered.length} z {products.length} produktów
          </p>
          <p className="text-[10px] text-[#D4C5B0]/30">
            Wartość katalogowa:{" "}
            <span className="text-[#B8963E]">
              {filtered.reduce((s, p) => s + p.price * p.stock, 0).toLocaleString("pl-PL")} PLN
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
