"use client";

import Link from "next/link";
import {
  Package,
  ShoppingCart,
  TrendingUp,
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
  Eye,
  Plus,
  Clock,
  CheckCircle2,
  XCircle,
  Truck,
} from "lucide-react";

/* ── Mock data ── */
const stats = [
  {
    label: "Przychód (miesiąc)",
    value: "12 450",
    unit: "PLN",
    change: "+18%",
    up: true,
    icon: DollarSign,
    color: "#B8963E",
  },
  {
    label: "Zamówienia",
    value: "23",
    unit: "",
    change: "+5%",
    up: true,
    icon: ShoppingCart,
    color: "#B8963E",
  },
  {
    label: "Produkty aktywne",
    value: "8",
    unit: "",
    change: "0",
    up: true,
    icon: Package,
    color: "#D4C5B0",
  },
  {
    label: "Wyświetlenia",
    value: "1 284",
    unit: "",
    change: "+32%",
    up: true,
    icon: Eye,
    color: "#D4C5B0",
  },
];

const recentOrders = [
  {
    id: "WYR-2024-0047",
    customer: "Anna Wiśniewska",
    product: "Misa ceramiczna Wabi",
    amount: 420,
    status: "completed" as const,
    date: "25 lut 2026",
  },
  {
    id: "WYR-2024-0046",
    customer: "Piotr Zieliński",
    product: "Lampa Zen Garden",
    amount: 1850,
    status: "shipped" as const,
    date: "24 lut 2026",
  },
  {
    id: "WYR-2024-0045",
    customer: "Katarzyna Nowak",
    product: "Deska do krojenia",
    amount: 340,
    status: "processing" as const,
    date: "23 lut 2026",
  },
  {
    id: "WYR-2024-0044",
    customer: "Michał Kowalczyk",
    product: "Wazon Origami",
    amount: 580,
    status: "processing" as const,
    date: "22 lut 2026",
  },
  {
    id: "WYR-2024-0043",
    customer: "Ewa Dąbrowska",
    product: "Kolczyki jantarowe",
    amount: 290,
    status: "cancelled" as const,
    date: "21 lut 2026",
  },
];

const statusConfig = {
  completed: { label: "Zrealizowane", icon: CheckCircle2, color: "text-green-400", bg: "bg-green-400/10" },
  shipped: { label: "Wysłane", icon: Truck, color: "text-blue-400", bg: "bg-blue-400/10" },
  processing: { label: "W realizacji", icon: Clock, color: "text-[#B8963E]", bg: "bg-[#B8963E]/10" },
  cancelled: { label: "Anulowane", icon: XCircle, color: "text-red-400", bg: "bg-red-400/10" },
};

const topProducts = [
  { name: "Misa ceramiczna Wabi", sold: 12, revenue: 5040 },
  { name: "Lampa Zen Garden", sold: 4, revenue: 7400 },
  { name: "Deska do krojenia", sold: 8, revenue: 2720 },
  { name: "Kolczyki jantarowe", sold: 6, revenue: 1740 },
];

export default function DashboardOverview() {
  return (
    <div>
      {/* Page title */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <span
            className="block text-[10px] uppercase tracking-[0.3em] text-[#B8963E] mb-1"
            style={{ fontFamily: "'Cormorant SC', serif" }}
          >
            Panel sprzedawcy
          </span>
          <h1
            className="text-2xl md:text-3xl font-light text-[#D4C5B0]"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Przegląd
          </h1>
        </div>
        <Link
          href="/dashboard/produkty/nowy"
          className="flex items-center gap-2 px-5 py-3 bg-[#B8963E] text-[#1C1C1E] text-[10px] font-bold uppercase tracking-[0.15em] transition-colors hover:bg-[#c9a84c]"
          style={{ fontFamily: "'Cormorant SC', serif" }}
        >
          <Plus className="h-3.5 w-3.5" strokeWidth={2} />
          Dodaj produkt
        </Link>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        {stats.map(({ label, value, unit, change, up, icon: Icon, color }) => (
          <div
            key={label}
            className="bg-[#1C1C1E] border border-[#D4C5B0]/8 rounded-sm p-5 hover:border-[#B8963E]/20 transition-colors"
          >
            <div className="flex items-start justify-between mb-4">
              <div
                className="w-9 h-9 rounded-sm flex items-center justify-center"
                style={{ backgroundColor: `${color}10` }}
              >
                <Icon className="h-4 w-4" style={{ color }} strokeWidth={1.5} />
              </div>
              {change !== "0" && (
                <span
                  className={`flex items-center gap-0.5 text-[10px] font-medium ${
                    up ? "text-green-400" : "text-red-400"
                  }`}
                >
                  {up ? (
                    <ArrowUpRight className="h-3 w-3" />
                  ) : (
                    <ArrowDownRight className="h-3 w-3" />
                  )}
                  {change}
                </span>
              )}
            </div>
            <p className="text-2xl font-light text-[#D4C5B0] mb-1" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              {value}
              {unit && <span className="text-sm ml-1 text-[#D4C5B0]/50">{unit}</span>}
            </p>
            <p
              className="text-[9px] uppercase tracking-[0.15em] text-[#D4C5B0]/40"
              style={{ fontFamily: "'Cormorant SC', serif" }}
            >
              {label}
            </p>
          </div>
        ))}
      </div>

      {/* Two-column layout */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Recent orders — takes 2 cols */}
        <div className="xl:col-span-2 bg-[#1C1C1E] border border-[#D4C5B0]/8 rounded-sm">
          <div className="flex items-center justify-between px-5 py-4 border-b border-[#D4C5B0]/8">
            <h2
              className="text-[11px] uppercase tracking-[0.15em] text-[#D4C5B0]"
              style={{ fontFamily: "'Cormorant SC', serif" }}
            >
              Ostatnie zamówienia
            </h2>
            <Link
              href="/dashboard/zamowienia"
              className="text-[10px] uppercase tracking-wider text-[#B8963E] hover:text-[#c9a84c] transition-colors"
              style={{ fontFamily: "'Cormorant SC', serif" }}
            >
              Zobacz wszystkie
            </Link>
          </div>
          <div className="divide-y divide-[#D4C5B0]/5">
            {recentOrders.map((order) => {
              const st = statusConfig[order.status];
              const StatusIcon = st.icon;
              return (
                <div
                  key={order.id}
                  className="flex items-center gap-4 px-5 py-4 hover:bg-[#D4C5B0]/3 transition-colors"
                >
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-[#D4C5B0] truncate" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                      {order.product}
                    </p>
                    <p className="text-[10px] text-[#D4C5B0]/30 mt-0.5">
                      {order.customer} &middot; {order.id}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-sm text-[#D4C5B0]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                      {order.amount.toLocaleString("pl-PL")} PLN
                    </p>
                    <p className="text-[10px] text-[#D4C5B0]/30 mt-0.5">{order.date}</p>
                  </div>
                  <div className={`shrink-0 flex items-center gap-1.5 px-2.5 py-1 rounded-sm text-[9px] uppercase tracking-wider ${st.color} ${st.bg}`}>
                    <StatusIcon className="h-3 w-3" strokeWidth={1.5} />
                    <span style={{ fontFamily: "'Cormorant SC', serif" }}>{st.label}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Top products — takes 1 col */}
        <div className="bg-[#1C1C1E] border border-[#D4C5B0]/8 rounded-sm">
          <div className="flex items-center justify-between px-5 py-4 border-b border-[#D4C5B0]/8">
            <h2
              className="text-[11px] uppercase tracking-[0.15em] text-[#D4C5B0]"
              style={{ fontFamily: "'Cormorant SC', serif" }}
            >
              Popularne produkty
            </h2>
            <TrendingUp className="h-4 w-4 text-[#D4C5B0]/20" strokeWidth={1.5} />
          </div>
          <div className="divide-y divide-[#D4C5B0]/5">
            {topProducts.map((product, i) => (
              <div key={product.name} className="flex items-center gap-3 px-5 py-4">
                <span className="text-lg text-[#D4C5B0]/15 font-light w-6" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-[#D4C5B0] truncate" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                    {product.name}
                  </p>
                  <p className="text-[10px] text-[#D4C5B0]/30 mt-0.5">
                    {product.sold} sprzedanych
                  </p>
                </div>
                <p className="text-sm text-[#B8963E] shrink-0" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                  {product.revenue.toLocaleString("pl-PL")} PLN
                </p>
              </div>
            ))}
          </div>

          {/* Quick actions */}
          <div className="px-5 py-4 border-t border-[#D4C5B0]/8 space-y-2">
            <p
              className="text-[9px] uppercase tracking-[0.15em] text-[#D4C5B0]/30 mb-3"
              style={{ fontFamily: "'Cormorant SC', serif" }}
            >
              Szybkie akcje
            </p>
            <Link
              href="/dashboard/produkty/nowy"
              className="flex items-center gap-2 px-3 py-2.5 text-[10px] uppercase tracking-wider text-[#D4C5B0]/50 hover:text-[#B8963E] hover:bg-[#B8963E]/5 rounded-sm transition-colors"
              style={{ fontFamily: "'Cormorant SC', serif" }}
            >
              <Plus className="h-3.5 w-3.5" strokeWidth={1.5} />
              Nowy produkt
            </Link>
            <Link
              href="/dashboard/zamowienia"
              className="flex items-center gap-2 px-3 py-2.5 text-[10px] uppercase tracking-wider text-[#D4C5B0]/50 hover:text-[#B8963E] hover:bg-[#B8963E]/5 rounded-sm transition-colors"
              style={{ fontFamily: "'Cormorant SC', serif" }}
            >
              <ShoppingCart className="h-3.5 w-3.5" strokeWidth={1.5} />
              Zamówienia do realizacji
            </Link>
            <Link
              href="/dashboard/ustawienia"
              className="flex items-center gap-2 px-3 py-2.5 text-[10px] uppercase tracking-wider text-[#D4C5B0]/50 hover:text-[#B8963E] hover:bg-[#B8963E]/5 rounded-sm transition-colors"
              style={{ fontFamily: "'Cormorant SC', serif" }}
            >
              <TrendingUp className="h-3.5 w-3.5" strokeWidth={1.5} />
              Edytuj profil
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
