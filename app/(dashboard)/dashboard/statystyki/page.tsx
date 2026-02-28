"use client";

import { useState } from "react";
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  ShoppingCart,
  Eye,
  Users,
  BarChart3,
  ArrowUpRight,
} from "lucide-react";

/* ── Mock data ── */
const periods = ["7 dni", "30 dni", "90 dni", "12 mies."] as const;
type Period = (typeof periods)[number];

const kpiData: Record<Period, { revenue: number; orders: number; views: number; conversion: number; avgOrder: number; newCustomers: number }> = {
  "7 dni": { revenue: 3240, orders: 6, views: 312, conversion: 1.9, avgOrder: 540, newCustomers: 4 },
  "30 dni": { revenue: 12450, orders: 23, views: 1284, conversion: 1.8, avgOrder: 541, newCustomers: 18 },
  "90 dni": { revenue: 34800, orders: 67, views: 4120, conversion: 1.6, avgOrder: 519, newCustomers: 52 },
  "12 mies.": { revenue: 128600, orders: 248, views: 18400, conversion: 1.3, avgOrder: 518, newCustomers: 196 },
};

const monthlyRevenue = [
  { month: "Mar", value: 8200 },
  { month: "Kwi", value: 9800 },
  { month: "Maj", value: 11200 },
  { month: "Cze", value: 10400 },
  { month: "Lip", value: 7800 },
  { month: "Sie", value: 9100 },
  { month: "Wrz", value: 12600 },
  { month: "Paź", value: 14200 },
  { month: "Lis", value: 13800 },
  { month: "Gru", value: 16400 },
  { month: "Sty", value: 11200 },
  { month: "Lut", value: 12450 },
];

const topCategories = [
  { name: "Ceramika", revenue: 42800, percent: 33 },
  { name: "Drewno", revenue: 38200, percent: 30 },
  { name: "Biżuteria", revenue: 28400, percent: 22 },
  { name: "Żywica", revenue: 12800, percent: 10 },
  { name: "Inne", revenue: 6400, percent: 5 },
];

const topProductsAll = [
  { name: "Misa ceramiczna Wabi", sold: 42, revenue: 17640 },
  { name: "Lampa Zen Garden", sold: 18, revenue: 33300 },
  { name: "Deska do krojenia Natur", sold: 38, revenue: 12920 },
  { name: "Kolczyki jantarowe Bałtyk", sold: 56, revenue: 16240 },
  { name: "Wazon Origami", sold: 24, revenue: 13920 },
  { name: "Naszyjnik Morski Wiatr", sold: 32, revenue: 12160 },
];

const recentActivity = [
  { text: "Nowe zamówienie WYR-2026-0047", time: "2 godz. temu", up: true },
  { text: "Produkt 'Misa Wabi' — 3 wyświetlenia", time: "4 godz. temu", up: true },
  { text: "Zamówienie WYR-2026-0043 anulowane", time: "1 dzień temu", up: false },
  { text: "Nowy klient: Ewa Dąbrowska", time: "1 dzień temu", up: true },
  { text: "Wysyłka WYR-2026-0046 potwierdzona", time: "2 dni temu", up: true },
];

export default function StatisticsPage() {
  const [period, setPeriod] = useState<Period>("30 dni");
  const kpi = kpiData[period];
  const maxRevenue = Math.max(...monthlyRevenue.map((m) => m.value));

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <span
            className="block text-[10px] uppercase tracking-[0.3em] text-[#B8963E] mb-1"
            style={{ fontFamily: "'Cormorant SC', serif" }}
          >
            Analityka
          </span>
          <h1
            className="text-2xl md:text-3xl font-light text-[#D4C5B0]"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Statystyki
          </h1>
        </div>

        {/* Period selector */}
        <div className="flex gap-1 bg-[#1C1C1E] border border-[#D4C5B0]/8 rounded-sm p-1">
          {periods.map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`px-3 py-1.5 text-[10px] uppercase tracking-wider rounded-sm transition-colors cursor-pointer ${
                period === p
                  ? "bg-[#B8963E] text-[#1C1C1E] font-bold"
                  : "text-[#D4C5B0]/40 hover:text-[#D4C5B0]/70"
              }`}
              style={{ fontFamily: "'Cormorant SC', serif" }}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3 mb-8">
        {[
          { label: "Przychód", value: `${kpi.revenue.toLocaleString("pl-PL")} PLN`, icon: DollarSign, color: "#B8963E" },
          { label: "Zamówienia", value: String(kpi.orders), icon: ShoppingCart, color: "#B8963E" },
          { label: "Wyświetlenia", value: kpi.views.toLocaleString("pl-PL"), icon: Eye, color: "#D4C5B0" },
          { label: "Konwersja", value: `${kpi.conversion}%`, icon: TrendingUp, color: "#4ade80" },
          { label: "Śr. zamówienie", value: `${kpi.avgOrder} PLN`, icon: BarChart3, color: "#D4C5B0" },
          { label: "Nowi klienci", value: String(kpi.newCustomers), icon: Users, color: "#D4C5B0" },
        ].map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="bg-[#1C1C1E] border border-[#D4C5B0]/8 rounded-sm p-4">
            <Icon className="h-4 w-4 mb-3" style={{ color }} strokeWidth={1.5} />
            <p className="text-lg font-light text-[#D4C5B0]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              {value}
            </p>
            <p className="text-[9px] uppercase tracking-wider text-[#D4C5B0]/30 mt-0.5" style={{ fontFamily: "'Cormorant SC', serif" }}>
              {label}
            </p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-6">
        {/* Revenue chart — 2 cols */}
        <div className="xl:col-span-2 bg-[#1C1C1E] border border-[#D4C5B0]/8 rounded-sm p-6">
          <h2
            className="text-[11px] uppercase tracking-[0.15em] text-[#D4C5B0] mb-6"
            style={{ fontFamily: "'Cormorant SC', serif" }}
          >
            Przychód miesięczny
          </h2>

          {/* Simple bar chart */}
          <div className="flex items-end gap-2 h-48">
            {monthlyRevenue.map(({ month, value }) => (
              <div key={month} className="flex-1 flex flex-col items-center gap-1">
                <span className="text-[9px] text-[#D4C5B0]/30">
                  {(value / 1000).toFixed(1)}k
                </span>
                <div
                  className="w-full rounded-t-sm bg-[#B8963E]/20 hover:bg-[#B8963E]/40 transition-colors relative group"
                  style={{ height: `${(value / maxRevenue) * 100}%`, minHeight: 4 }}
                >
                  <div
                    className="absolute bottom-0 left-0 right-0 rounded-t-sm bg-[#B8963E]"
                    style={{ height: `${(value / maxRevenue) * 60}%`, minHeight: 2 }}
                  />
                </div>
                <span className="text-[8px] uppercase text-[#D4C5B0]/30" style={{ fontFamily: "'Cormorant SC', serif" }}>
                  {month}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Categories breakdown — 1 col */}
        <div className="bg-[#1C1C1E] border border-[#D4C5B0]/8 rounded-sm p-6">
          <h2
            className="text-[11px] uppercase tracking-[0.15em] text-[#D4C5B0] mb-6"
            style={{ fontFamily: "'Cormorant SC', serif" }}
          >
            Kategorie
          </h2>
          <div className="space-y-4">
            {topCategories.map(({ name, revenue, percent }) => (
              <div key={name}>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="text-[#D4C5B0]/70">{name}</span>
                  <span className="text-[#D4C5B0]/40">{percent}%</span>
                </div>
                <div className="h-1.5 bg-[#D4C5B0]/5 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#B8963E] rounded-full transition-all duration-700"
                    style={{ width: `${percent}%` }}
                  />
                </div>
                <p className="text-[10px] text-[#D4C5B0]/20 mt-1">
                  {revenue.toLocaleString("pl-PL")} PLN
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Top products */}
        <div className="bg-[#1C1C1E] border border-[#D4C5B0]/8 rounded-sm">
          <div className="px-5 py-4 border-b border-[#D4C5B0]/8">
            <h2
              className="text-[11px] uppercase tracking-[0.15em] text-[#D4C5B0]"
              style={{ fontFamily: "'Cormorant SC', serif" }}
            >
              Najlepiej sprzedające się produkty
            </h2>
          </div>
          <div className="divide-y divide-[#D4C5B0]/5">
            {topProductsAll.map((p, i) => (
              <div key={p.name} className="flex items-center gap-3 px-5 py-3.5">
                <span className="text-lg text-[#D4C5B0]/10 font-light w-6" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-[#D4C5B0] truncate">{p.name}</p>
                  <p className="text-[10px] text-[#D4C5B0]/30">{p.sold} sprzedanych</p>
                </div>
                <p className="text-sm text-[#B8963E] shrink-0" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                  {p.revenue.toLocaleString("pl-PL")} PLN
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Recent activity */}
        <div className="bg-[#1C1C1E] border border-[#D4C5B0]/8 rounded-sm">
          <div className="px-5 py-4 border-b border-[#D4C5B0]/8">
            <h2
              className="text-[11px] uppercase tracking-[0.15em] text-[#D4C5B0]"
              style={{ fontFamily: "'Cormorant SC', serif" }}
            >
              Ostatnia aktywność
            </h2>
          </div>
          <div className="divide-y divide-[#D4C5B0]/5">
            {recentActivity.map((a, i) => (
              <div key={i} className="flex items-center gap-3 px-5 py-3.5">
                <div className={`w-6 h-6 rounded-sm flex items-center justify-center ${a.up ? "bg-green-400/10" : "bg-red-400/10"}`}>
                  {a.up ? (
                    <ArrowUpRight className="h-3 w-3 text-green-400" />
                  ) : (
                    <TrendingDown className="h-3 w-3 text-red-400" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-[#D4C5B0]/70 truncate">{a.text}</p>
                </div>
                <span className="text-[10px] text-[#D4C5B0]/20 shrink-0">{a.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
