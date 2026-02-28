"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Package,
  Truck,
  MapPin,
  CheckCircle2,
  Search,
  Clock,
  Phone,
  Mail,
  Copy,
} from "lucide-react";
import { toast } from "sonner";

type TrackingStep = {
  label: string;
  description: string;
  icon: typeof Package;
  date?: string;
  time?: string;
  active: boolean;
  completed: boolean;
};

const mockSteps: TrackingStep[] = [
  {
    label: "Zamówienie przyjęte",
    description: "Potwierdziliśmy Twoje zamówienie i przekazaliśmy je do rzemieślnika",
    icon: Package,
    date: "25 lut 2026",
    time: "14:32",
    active: false,
    completed: true,
  },
  {
    label: "W przygotowaniu",
    description: "Rzemieślnik przygotowuje Twój wyrób z najwyższą starannością",
    icon: Clock,
    date: "25 lut 2026",
    time: "16:00",
    active: false,
    completed: true,
  },
  {
    label: "Wysłano",
    description: "Przesyłka została nadana kurierem DPD. Numer śledzenia: DPD-284729183PL",
    icon: Truck,
    date: "26 lut 2026",
    time: "10:15",
    active: true,
    completed: false,
  },
  {
    label: "W drodze",
    description: "Przesyłka jest w drodze do Ciebie. Szacowany czas dostawy: 28 lut 2026",
    icon: MapPin,
    active: false,
    completed: false,
  },
  {
    label: "Dostarczono",
    description: "Przesyłka doręczona",
    icon: CheckCircle2,
    active: false,
    completed: false,
  },
];

const mockOrder = {
  id: "WYR-2026-0047",
  items: [
    { name: "Misa Dębowa 'Słoje Czasu'", artisan: "Jan Kowalski", price: 350 },
  ],
  total: 350,
  shipping: 0,
  address: "ul. Kwiatowa 12/4, 30-001 Kraków",
  carrier: "DPD",
  trackingNumber: "DPD-284729183PL",
  estimatedDelivery: "28 lut 2026",
};

export function OrderTrackingContent() {
  const [orderInput, setOrderInput] = useState("");
  const [tracked, setTracked] = useState(true); // show mock data by default

  function copyToClipboard(text: string) {
    navigator.clipboard.writeText(text);
    toast.success("Skopiowano");
  }

  return (
    <div className="bg-[#1C1C1E] min-h-[60vh]">
      <div className="container mx-auto px-6 py-16">
        {/* Header */}
        <div className="text-center mb-12">
          <span
            className="block text-[10px] uppercase tracking-[0.3em] text-[#B8963E] mb-2"
            style={{ fontFamily: "'Cormorant SC', serif" }}
          >
            Śledzenie
          </span>
          <h1
            className="text-3xl md:text-4xl font-light text-[#D4C5B0] mb-4"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Twoje zamówienie
          </h1>
          <p className="text-sm text-[#D4C5B0]/40 max-w-md mx-auto">
            Śledź status swojego zamówienia w czasie rzeczywistym.
          </p>
        </div>

        {/* Search bar */}
        <div className="max-w-md mx-auto mb-12">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#D4C5B0]/30" />
            <input
              type="text"
              value={orderInput}
              onChange={(e) => setOrderInput(e.target.value)}
              placeholder="Numer zamówienia (np. WYR-2026-0047)"
              className="w-full bg-[#1C1C1E] border border-[#D4C5B0]/15 rounded-sm pl-11 pr-4 py-3.5 text-sm text-[#D4C5B0] placeholder-[#D4C5B0]/20 focus:outline-none focus:border-[#B8963E]/40 transition-colors"
            />
          </div>
        </div>

        {tracked && (
          <div className="max-w-3xl mx-auto">
            {/* Order ID */}
            <div className="flex items-center justify-between mb-8">
              <div>
                <p className="text-[10px] uppercase tracking-wider text-[#D4C5B0]/30" style={{ fontFamily: "'Cormorant SC', serif" }}>
                  Zamówienie
                </p>
                <p className="text-lg text-[#D4C5B0] font-mono">{mockOrder.id}</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] uppercase tracking-wider text-[#D4C5B0]/30" style={{ fontFamily: "'Cormorant SC', serif" }}>
                  Szacowana dostawa
                </p>
                <p className="text-lg text-[#B8963E]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                  {mockOrder.estimatedDelivery}
                </p>
              </div>
            </div>

            {/* Visual tracker */}
            <div className="bg-[#1C1C1E] border border-[#D4C5B0]/8 rounded-sm p-6 sm:p-8 mb-8">
              <div className="space-y-0">
                {mockSteps.map((step, i) => {
                  const Icon = step.icon;
                  const isLast = i === mockSteps.length - 1;
                  return (
                    <div key={i} className="flex gap-4">
                      {/* Timeline */}
                      <div className="flex flex-col items-center">
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center border-2 shrink-0 ${
                            step.completed
                              ? "bg-[#B8963E] border-[#B8963E]"
                              : step.active
                              ? "bg-[#1C1C1E] border-[#B8963E] ring-4 ring-[#B8963E]/15"
                              : "bg-[#1C1C1E] border-[#D4C5B0]/15"
                          }`}
                        >
                          {step.completed ? (
                            <CheckCircle2 className="h-4 w-4 text-[#1C1C1E]" strokeWidth={2} />
                          ) : (
                            <Icon
                              className={`h-4 w-4 ${step.active ? "text-[#B8963E]" : "text-[#D4C5B0]/20"}`}
                              strokeWidth={1.5}
                            />
                          )}
                        </div>
                        {!isLast && (
                          <div
                            className={`w-0.5 flex-1 min-h-8 ${
                              step.completed ? "bg-[#B8963E]" : "bg-[#D4C5B0]/10"
                            }`}
                          />
                        )}
                      </div>

                      {/* Content */}
                      <div className={`pb-8 ${isLast ? "pb-0" : ""}`}>
                        <div className="flex items-center gap-2 mb-1">
                          <p
                            className={`text-sm font-medium ${
                              step.completed || step.active ? "text-[#D4C5B0]" : "text-[#D4C5B0]/30"
                            }`}
                          >
                            {step.label}
                          </p>
                          {step.active && (
                            <span className="px-2 py-0.5 bg-[#B8963E]/10 text-[#B8963E] text-[8px] uppercase tracking-wider rounded-sm font-bold">
                              Aktualny
                            </span>
                          )}
                        </div>
                        <p className={`text-[11px] leading-relaxed ${step.completed || step.active ? "text-[#D4C5B0]/50" : "text-[#D4C5B0]/20"}`}>
                          {step.description}
                        </p>
                        {step.date && (
                          <p className="text-[10px] text-[#D4C5B0]/20 mt-1">
                            {step.date}, {step.time}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Order details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Items */}
              <div className="bg-[#1C1C1E] border border-[#D4C5B0]/8 rounded-sm p-6">
                <h3 className="text-[10px] uppercase tracking-[0.15em] text-[#D4C5B0]/30 mb-4" style={{ fontFamily: "'Cormorant SC', serif" }}>
                  Produkty
                </h3>
                {mockOrder.items.map((item, i) => (
                  <div key={i} className="flex justify-between mb-2">
                    <div>
                      <p className="text-sm text-[#D4C5B0]">{item.name}</p>
                      <p className="text-[10px] text-[#D4C5B0]/30">{item.artisan}</p>
                    </div>
                    <p className="text-sm text-[#B8963E]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                      {item.price} PLN
                    </p>
                  </div>
                ))}
                <div className="pt-3 mt-3 border-t border-[#D4C5B0]/8 flex justify-between">
                  <span className="text-[10px] uppercase tracking-wider text-[#D4C5B0]/30">Razem</span>
                  <span className="text-[#B8963E]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                    {mockOrder.total} PLN
                  </span>
                </div>
              </div>

              {/* Shipping info */}
              <div className="bg-[#1C1C1E] border border-[#D4C5B0]/8 rounded-sm p-6">
                <h3 className="text-[10px] uppercase tracking-[0.15em] text-[#D4C5B0]/30 mb-4" style={{ fontFamily: "'Cormorant SC', serif" }}>
                  Dane wysyłki
                </h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-2">
                    <MapPin className="h-3.5 w-3.5 text-[#D4C5B0]/20 mt-0.5 shrink-0" strokeWidth={1.5} />
                    <span className="text-sm text-[#D4C5B0]/60">{mockOrder.address}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Truck className="h-3.5 w-3.5 text-[#D4C5B0]/20 shrink-0" strokeWidth={1.5} />
                    <span className="text-sm text-[#D4C5B0]/60">{mockOrder.carrier}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Package className="h-3.5 w-3.5 text-[#D4C5B0]/20 shrink-0" strokeWidth={1.5} />
                    <span className="text-sm text-[#D4C5B0]/60 font-mono">{mockOrder.trackingNumber}</span>
                    <button
                      onClick={() => copyToClipboard(mockOrder.trackingNumber)}
                      className="text-[#D4C5B0]/20 hover:text-[#B8963E] transition-colors cursor-pointer"
                    >
                      <Copy className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Help */}
            <div className="mt-8 p-4 bg-[#1A3A2A]/30 border border-[#1A3A2A]/50 rounded-sm flex items-center justify-between">
              <p className="text-[11px] text-[#D4C5B0]/40">
                Problem z zamówieniem?
              </p>
              <Link
                href="/kontakt"
                className="text-[10px] uppercase tracking-wider text-[#B8963E] hover:text-[#c9a84c] transition-colors"
                style={{ fontFamily: "'Cormorant SC', serif" }}
              >
                Skontaktuj się
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
