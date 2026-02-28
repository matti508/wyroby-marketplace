"use client";

import { useState } from "react";
import {
  Search,
  Clock,
  CheckCircle2,
  XCircle,
  Truck,
  Package,
  ChevronDown,
  ChevronUp,
  MapPin,
  Phone,
  Mail,
  Copy,
  ShoppingCart,
} from "lucide-react";
import { toast } from "sonner";

/* ── Mock orders ── */
type OrderStatus = "new" | "processing" | "shipped" | "completed" | "cancelled";

type OrderItem = {
  name: string;
  quantity: number;
  price: number;
};

type Order = {
  id: string;
  customer: string;
  email: string;
  phone: string;
  address: string;
  items: OrderItem[];
  total: number;
  status: OrderStatus;
  date: string;
  note?: string;
};

const initialOrders: Order[] = [
  {
    id: "WYR-2026-0047",
    customer: "Anna Wiśniewska",
    email: "anna.w@email.pl",
    phone: "+48 501 234 567",
    address: "ul. Kwiatowa 12/4, 30-001 Kraków",
    items: [{ name: "Misa ceramiczna Wabi", quantity: 1, price: 420 }],
    total: 420,
    status: "new",
    date: "26 lut 2026, 14:32",
  },
  {
    id: "WYR-2026-0046",
    customer: "Piotr Zieliński",
    email: "piotr.z@gmail.com",
    phone: "+48 600 111 222",
    address: "ul. Długa 45, 00-241 Warszawa",
    items: [
      { name: "Lampa Zen Garden", quantity: 1, price: 1850 },
      { name: "Deska do krojenia Natur", quantity: 2, price: 340 },
    ],
    total: 2530,
    status: "processing",
    date: "25 lut 2026, 09:15",
  },
  {
    id: "WYR-2026-0045",
    customer: "Katarzyna Nowak",
    email: "k.nowak@firma.pl",
    phone: "+48 512 345 678",
    address: "ul. Morska 8, 80-001 Gdańsk",
    items: [{ name: "Kolczyki jantarowe Bałtyk", quantity: 3, price: 290 }],
    total: 870,
    status: "shipped",
    date: "24 lut 2026, 16:48",
    note: "Proszę o zapakowanie na prezent",
  },
  {
    id: "WYR-2026-0044",
    customer: "Michał Kowalczyk",
    email: "michal.k@email.pl",
    phone: "+48 601 987 654",
    address: "ul. Leśna 3, 50-001 Wrocław",
    items: [{ name: "Wazon Origami", quantity: 1, price: 580 }],
    total: 580,
    status: "completed",
    date: "22 lut 2026, 11:20",
  },
  {
    id: "WYR-2026-0043",
    customer: "Ewa Dąbrowska",
    email: "ewa.d@mail.com",
    phone: "+48 505 111 333",
    address: "ul. Słoneczna 22, 60-001 Poznań",
    items: [{ name: "Naszyjnik Morski Wiatr", quantity: 1, price: 380 }],
    total: 380,
    status: "cancelled",
    date: "21 lut 2026, 08:05",
  },
  {
    id: "WYR-2026-0042",
    customer: "Tomasz Lewandowski",
    email: "tomek.l@poczta.pl",
    phone: "+48 502 444 666",
    address: "ul. Polna 15, 40-001 Katowice",
    items: [
      { name: "Misa ceramiczna Wabi", quantity: 2, price: 420 },
      { name: "Wazon Origami", quantity: 1, price: 580 },
    ],
    total: 1420,
    status: "new",
    date: "26 lut 2026, 10:11",
  },
];

const statusConfig: Record<OrderStatus, { label: string; icon: typeof Clock; color: string; bg: string; dot: string }> = {
  new: { label: "Nowe", icon: Package, color: "text-[#B8963E]", bg: "bg-[#B8963E]/10", dot: "bg-[#B8963E]" },
  processing: { label: "W realizacji", icon: Clock, color: "text-blue-400", bg: "bg-blue-400/10", dot: "bg-blue-400" },
  shipped: { label: "Wysłane", icon: Truck, color: "text-purple-400", bg: "bg-purple-400/10", dot: "bg-purple-400" },
  completed: { label: "Zrealizowane", icon: CheckCircle2, color: "text-green-400", bg: "bg-green-400/10", dot: "bg-green-400" },
  cancelled: { label: "Anulowane", icon: XCircle, color: "text-red-400", bg: "bg-red-400/10", dot: "bg-red-400" },
};

const statusFlow: OrderStatus[] = ["new", "processing", "shipped", "completed"];

export default function OrdersPage() {
  const [orders, setOrders] = useState(initialOrders);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | OrderStatus>("all");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filtered = orders.filter((o) => {
    if (statusFilter !== "all" && o.status !== statusFilter) return false;
    if (search) {
      const q = search.toLowerCase();
      return (
        o.id.toLowerCase().includes(q) ||
        o.customer.toLowerCase().includes(q) ||
        o.items.some((i) => i.name.toLowerCase().includes(q))
      );
    }
    return true;
  });

  function advanceStatus(orderId: string) {
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id !== orderId) return o;
        const idx = statusFlow.indexOf(o.status);
        if (idx === -1 || idx >= statusFlow.length - 1) return o;
        const next = statusFlow[idx + 1];
        toast.success(`Zamówienie ${o.id} — status: ${statusConfig[next].label}`);
        return { ...o, status: next };
      })
    );
  }

  function cancelOrder(orderId: string) {
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id !== orderId) return o;
        toast.success(`Zamówienie ${o.id} anulowane`);
        return { ...o, status: "cancelled" as OrderStatus };
      })
    );
  }

  function copyToClipboard(text: string) {
    navigator.clipboard.writeText(text);
    toast.success("Skopiowano do schowka");
  }

  const counts = {
    all: orders.length,
    new: orders.filter((o) => o.status === "new").length,
    processing: orders.filter((o) => o.status === "processing").length,
    shipped: orders.filter((o) => o.status === "shipped").length,
    completed: orders.filter((o) => o.status === "completed").length,
    cancelled: orders.filter((o) => o.status === "cancelled").length,
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <span
          className="block text-[10px] uppercase tracking-[0.3em] text-[#B8963E] mb-1"
          style={{ fontFamily: "'Cormorant SC', serif" }}
        >
          Realizacja
        </span>
        <h1
          className="text-2xl md:text-3xl font-light text-[#D4C5B0]"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          Zamówienia
        </h1>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {(["new", "processing", "shipped", "completed"] as OrderStatus[]).map((status) => {
          const cfg = statusConfig[status];
          const StatusIcon = cfg.icon;
          return (
            <button
              key={status}
              onClick={() => setStatusFilter(statusFilter === status ? "all" : status)}
              className={`p-4 rounded-sm border transition-colors cursor-pointer text-left ${
                statusFilter === status
                  ? `border-[#B8963E]/30 bg-[#B8963E]/5`
                  : "border-[#D4C5B0]/8 bg-[#1C1C1E] hover:border-[#D4C5B0]/15"
              }`}
            >
              <StatusIcon className={`h-4 w-4 ${cfg.color} mb-2`} strokeWidth={1.5} />
              <p className="text-xl font-light text-[#D4C5B0]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                {counts[status]}
              </p>
              <p className="text-[9px] uppercase tracking-wider text-[#D4C5B0]/30" style={{ fontFamily: "'Cormorant SC', serif" }}>
                {cfg.label}
              </p>
            </button>
          );
        })}
      </div>

      {/* Search */}
      <div className="relative max-w-sm mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#D4C5B0]/30" strokeWidth={1.5} />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Szukaj po numerze, kliencie..."
          className="w-full bg-[#1C1C1E] border border-[#D4C5B0]/10 rounded-sm pl-10 pr-4 py-2.5 text-sm text-[#D4C5B0] placeholder-[#D4C5B0]/20 focus:outline-none focus:border-[#B8963E]/40 transition-colors"
        />
      </div>

      {/* Orders list */}
      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="bg-[#1C1C1E] border border-[#D4C5B0]/8 rounded-sm px-5 py-16 text-center">
            <ShoppingCart className="h-8 w-8 text-[#D4C5B0]/10 mx-auto mb-3" strokeWidth={1} />
            <p className="text-sm text-[#D4C5B0]/30">Brak zamówień</p>
          </div>
        ) : (
          filtered.map((order) => {
            const st = statusConfig[order.status];
            const StatusIcon = st.icon;
            const isExpanded = expandedId === order.id;
            const nextIdx = statusFlow.indexOf(order.status);
            const canAdvance = nextIdx >= 0 && nextIdx < statusFlow.length - 1;
            const canCancel = order.status === "new" || order.status === "processing";

            return (
              <div
                key={order.id}
                className="bg-[#1C1C1E] border border-[#D4C5B0]/8 rounded-sm overflow-hidden hover:border-[#D4C5B0]/15 transition-colors"
              >
                {/* Order row */}
                <button
                  onClick={() => setExpandedId(isExpanded ? null : order.id)}
                  className="w-full flex items-center gap-4 px-5 py-4 cursor-pointer text-left"
                >
                  <div className={`shrink-0 w-8 h-8 rounded-sm flex items-center justify-center ${st.bg}`}>
                    <StatusIcon className={`h-4 w-4 ${st.color}`} strokeWidth={1.5} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="text-[11px] text-[#D4C5B0]/50 font-mono">{order.id}</span>
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-sm text-[8px] uppercase tracking-wider ${st.color} ${st.bg}`}>
                        <span className={`w-1 h-1 rounded-full ${st.dot}`} />
                        {st.label}
                      </span>
                    </div>
                    <p className="text-sm text-[#D4C5B0] truncate" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                      {order.customer}
                    </p>
                  </div>

                  <div className="text-right shrink-0 hidden sm:block">
                    <p className="text-sm text-[#D4C5B0]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                      {order.total.toLocaleString("pl-PL")} PLN
                    </p>
                    <p className="text-[10px] text-[#D4C5B0]/30">{order.date}</p>
                  </div>

                  {isExpanded ? (
                    <ChevronUp className="h-4 w-4 text-[#D4C5B0]/20 shrink-0" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-[#D4C5B0]/20 shrink-0" />
                  )}
                </button>

                {/* Expanded details */}
                {isExpanded && (
                  <div className="border-t border-[#D4C5B0]/8 px-5 py-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Items */}
                      <div>
                        <h3 className="text-[10px] uppercase tracking-[0.15em] text-[#D4C5B0]/30 mb-3" style={{ fontFamily: "'Cormorant SC', serif" }}>
                          Produkty
                        </h3>
                        <div className="space-y-2">
                          {order.items.map((item, i) => (
                            <div key={i} className="flex justify-between text-sm">
                              <span className="text-[#D4C5B0]/70">
                                {item.name} <span className="text-[#D4C5B0]/30">&times;{item.quantity}</span>
                              </span>
                              <span className="text-[#D4C5B0]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                                {(item.price * item.quantity).toLocaleString("pl-PL")} PLN
                              </span>
                            </div>
                          ))}
                          <div className="pt-2 mt-2 border-t border-[#D4C5B0]/8 flex justify-between text-sm font-medium">
                            <span className="text-[#D4C5B0]/50">Razem</span>
                            <span className="text-[#B8963E]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                              {order.total.toLocaleString("pl-PL")} PLN
                            </span>
                          </div>
                        </div>

                        {order.note && (
                          <div className="mt-4 px-3 py-2 bg-[#B8963E]/5 border border-[#B8963E]/10 rounded-sm">
                            <p className="text-[10px] text-[#B8963E]/60 uppercase tracking-wider mb-1" style={{ fontFamily: "'Cormorant SC', serif" }}>
                              Notatka od klienta
                            </p>
                            <p className="text-sm text-[#D4C5B0]/60 italic">{order.note}</p>
                          </div>
                        )}
                      </div>

                      {/* Customer info */}
                      <div>
                        <h3 className="text-[10px] uppercase tracking-[0.15em] text-[#D4C5B0]/30 mb-3" style={{ fontFamily: "'Cormorant SC', serif" }}>
                          Dane klienta
                        </h3>
                        <div className="space-y-2.5">
                          <div className="flex items-start gap-2 text-sm">
                            <MapPin className="h-3.5 w-3.5 text-[#D4C5B0]/20 mt-0.5 shrink-0" strokeWidth={1.5} />
                            <span className="text-[#D4C5B0]/60">{order.address}</span>
                            <button onClick={() => copyToClipboard(order.address)} className="p-1 text-[#D4C5B0]/20 hover:text-[#D4C5B0]/50 transition-colors cursor-pointer shrink-0">
                              <Copy className="h-3 w-3" />
                            </button>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <Phone className="h-3.5 w-3.5 text-[#D4C5B0]/20 shrink-0" strokeWidth={1.5} />
                            <span className="text-[#D4C5B0]/60">{order.phone}</span>
                            <button onClick={() => copyToClipboard(order.phone)} className="p-1 text-[#D4C5B0]/20 hover:text-[#D4C5B0]/50 transition-colors cursor-pointer shrink-0">
                              <Copy className="h-3 w-3" />
                            </button>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <Mail className="h-3.5 w-3.5 text-[#D4C5B0]/20 shrink-0" strokeWidth={1.5} />
                            <span className="text-[#D4C5B0]/60">{order.email}</span>
                            <button onClick={() => copyToClipboard(order.email)} className="p-1 text-[#D4C5B0]/20 hover:text-[#D4C5B0]/50 transition-colors cursor-pointer shrink-0">
                              <Copy className="h-3 w-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Action buttons */}
                    <div className="flex gap-3 mt-6 pt-4 border-t border-[#D4C5B0]/8">
                      {canAdvance && (
                        <button
                          onClick={() => advanceStatus(order.id)}
                          className="flex items-center gap-2 px-4 py-2.5 bg-[#B8963E] text-[#1C1C1E] text-[10px] font-bold uppercase tracking-[0.15em] transition-colors hover:bg-[#c9a84c] cursor-pointer"
                          style={{ fontFamily: "'Cormorant SC', serif" }}
                        >
                          {order.status === "new" && <><Clock className="h-3.5 w-3.5" /> Rozpocznij realizację</>}
                          {order.status === "processing" && <><Truck className="h-3.5 w-3.5" /> Oznacz jako wysłane</>}
                          {order.status === "shipped" && <><CheckCircle2 className="h-3.5 w-3.5" /> Oznacz jako zrealizowane</>}
                        </button>
                      )}
                      {canCancel && (
                        <button
                          onClick={() => cancelOrder(order.id)}
                          className="flex items-center gap-2 px-4 py-2.5 border border-red-400/20 text-red-400/70 text-[10px] uppercase tracking-[0.15em] transition-colors hover:bg-red-400/5 hover:text-red-400 cursor-pointer"
                          style={{ fontFamily: "'Cormorant SC', serif" }}
                        >
                          <XCircle className="h-3.5 w-3.5" />
                          Anuluj
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
