"use client";

import { Package, Truck, MapPin, CheckCircle2 } from "lucide-react";

type ShippingStep = {
  label: string;
  icon: typeof Package;
  date?: string;
  active: boolean;
  completed: boolean;
};

const defaultSteps: ShippingStep[] = [
  { label: "Zamówienie przyjęte", icon: Package, date: "25 lut, 14:32", active: false, completed: true },
  { label: "W przygotowaniu", icon: Package, date: "25 lut, 16:00", active: false, completed: true },
  { label: "Wysłano", icon: Truck, date: "26 lut, 10:15", active: true, completed: false },
  { label: "W drodze", icon: MapPin, active: false, completed: false },
  { label: "Dostarczono", icon: CheckCircle2, active: false, completed: false },
];

export function ShippingTracker({ steps = defaultSteps }: { steps?: ShippingStep[] }) {
  const activeIndex = steps.findIndex((s) => s.active);
  const progressPercent = activeIndex >= 0 ? ((activeIndex) / (steps.length - 1)) * 100 : 0;

  return (
    <div className="bg-[#1C1C1E] border border-[#D4C5B0]/8 rounded-sm p-6">
      <h3
        className="text-[11px] uppercase tracking-[0.15em] text-[#D4C5B0] mb-6"
        style={{ fontFamily: "'Cormorant SC', serif" }}
      >
        Status przesyłki
      </h3>

      {/* Progress line */}
      <div className="relative mb-8">
        <div className="h-0.5 bg-[#D4C5B0]/10 rounded-full">
          <div
            className="h-full bg-[#B8963E] rounded-full transition-all duration-700"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Step dots */}
        <div className="absolute inset-0 flex justify-between" style={{ top: "-6px" }}>
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <div key={i} className="flex flex-col items-center" style={{ width: 0 }}>
                <div
                  className={`w-3.5 h-3.5 rounded-full border-2 transition-colors ${
                    step.completed
                      ? "bg-[#B8963E] border-[#B8963E]"
                      : step.active
                      ? "bg-[#1C1C1E] border-[#B8963E] ring-4 ring-[#B8963E]/20"
                      : "bg-[#1C1C1E] border-[#D4C5B0]/20"
                  }`}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Step labels */}
      <div className="flex justify-between">
        {steps.map((step, i) => {
          const Icon = step.icon;
          return (
            <div
              key={i}
              className="flex flex-col items-center text-center"
              style={{ width: `${100 / steps.length}%` }}
            >
              <Icon
                className={`h-4 w-4 mb-1.5 ${
                  step.completed || step.active ? "text-[#B8963E]" : "text-[#D4C5B0]/15"
                }`}
                strokeWidth={1.5}
              />
              <span
                className={`text-[9px] uppercase tracking-wider leading-tight ${
                  step.active
                    ? "text-[#B8963E]"
                    : step.completed
                    ? "text-[#D4C5B0]/60"
                    : "text-[#D4C5B0]/20"
                }`}
                style={{ fontFamily: "'Cormorant SC', serif" }}
              >
                {step.label}
              </span>
              {step.date && (
                <span className="text-[9px] text-[#D4C5B0]/20 mt-0.5">{step.date}</span>
              )}
            </div>
          );
        })}
      </div>

      {/* Active step detail */}
      {activeIndex >= 0 && (
        <div className="mt-6 p-3 bg-[#B8963E]/5 border border-[#B8963E]/10 rounded-sm flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-[#B8963E]/10 flex items-center justify-center shrink-0">
            <Truck className="h-4 w-4 text-[#B8963E]" strokeWidth={1.5} />
          </div>
          <div>
            <p className="text-sm text-[#D4C5B0]">Paczka w drodze</p>
            <p className="text-[10px] text-[#D4C5B0]/30">
              Szacowany czas dostawy: <span className="text-[#B8963E]">28 lut 2026</span>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
