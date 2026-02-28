"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowLeft,
  Check,
  User,
  Briefcase,
  FileText,
  Upload,
  Camera,
} from "lucide-react";
import { toast } from "sonner";

/* ── Steps ── */
const steps = [
  { key: "dane", label: "Dane osobowe", icon: User },
  { key: "pracownia", label: "Pracownia", icon: Briefcase },
  { key: "portfolio", label: "Portfolio", icon: Camera },
  { key: "podsumowanie", label: "Podsumowanie", icon: FileText },
] as const;

type Step = (typeof steps)[number]["key"];

const specializations = [
  "Meble",
  "Ceramika",
  "Drewno",
  "Biżuteria",
  "Tekstylia",
  "Żywica epoksydowa",
  "Kamień",
  "Metal",
  "Inne",
];

export function OnboardingForm() {
  const [currentStep, setCurrentStep] = useState<Step>("dane");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  /* Form state */
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    city: "",
    nip: "",
    shopName: "",
    specialty: "",
    experience: "",
    bio: "",
    website: "",
    instagram: "",
    portfolioImages: [] as string[],
    acceptTerms: false,
    acceptMarketing: false,
  });

  function update(field: string, value: string | boolean) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  const stepIndex = steps.findIndex((s) => s.key === currentStep);

  function canProceed(): boolean {
    switch (currentStep) {
      case "dane":
        return !!(form.firstName && form.lastName && form.email && form.city);
      case "pracownia":
        return !!(form.shopName && form.specialty && form.bio);
      case "portfolio":
        return true; // optional
      case "podsumowanie":
        return form.acceptTerms;
      default:
        return false;
    }
  }

  function next() {
    if (!canProceed()) {
      toast.error("Wypełnij wymagane pola");
      return;
    }
    const idx = steps.findIndex((s) => s.key === currentStep);
    if (idx < steps.length - 1) {
      setCurrentStep(steps[idx + 1].key);
      window.scrollTo({ top: document.getElementById("formularz")?.offsetTop ?? 0, behavior: "smooth" });
    }
  }

  function prev() {
    const idx = steps.findIndex((s) => s.key === currentStep);
    if (idx > 0) {
      setCurrentStep(steps[idx - 1].key);
    }
  }

  function addImage() {
    if (form.portfolioImages.length >= 6) {
      toast.error("Maksymalnie 6 zdjęć");
      return;
    }
    setForm((prev) => ({
      ...prev,
      portfolioImages: [...prev.portfolioImages, `/images/portfolio-${prev.portfolioImages.length + 1}.webp`],
    }));
    toast.success("Zdjęcie dodane");
  }

  function removeImage(idx: number) {
    setForm((prev) => ({
      ...prev,
      portfolioImages: prev.portfolioImages.filter((_, i) => i !== idx),
    }));
  }

  async function handleSubmit() {
    if (!form.acceptTerms) {
      toast.error("Zaakceptuj regulamin");
      return;
    }
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 2000));
    setSubmitting(false);
    setSubmitted(true);
    toast.success("Zgłoszenie wysłane!");
  }

  /* ── Success state ── */
  if (submitted) {
    return (
      <div className="max-w-lg mx-auto text-center py-12">
        <div className="w-16 h-16 rounded-full bg-green-400/10 flex items-center justify-center mx-auto mb-6">
          <Check className="h-8 w-8 text-green-400" strokeWidth={1.5} />
        </div>
        <h2
          className="text-3xl text-[#D4C5B0] mb-4"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          Dziękujemy!
        </h2>
        <p className="text-sm text-[#D4C5B0]/50 font-light leading-relaxed mb-3">
          Twoje zgłoszenie zostało przyjęte. Nasz zespół zweryfikuje aplikację
          w ciągu <strong className="text-[#D4C5B0]/70">48 godzin</strong>.
        </p>
        <p className="text-sm text-[#D4C5B0]/30 font-light mb-10">
          Wyślemy informację na adres: <span className="text-[#B8963E]">{form.email}</span>
        </p>
        <Link
          href="/"
          className="inline-block px-10 py-4 bg-[#B8963E] text-[#1C1C1E] text-[11px] font-bold uppercase tracking-[0.2em] transition-colors hover:bg-[#c9a84c]"
          style={{ fontFamily: "'Cormorant SC', serif" }}
        >
          Wróć do sklepu
        </Link>
      </div>
    );
  }

  /* ── Input helper ── */
  const inputClass =
    "w-full bg-transparent border border-[#D4C5B0]/15 rounded-sm px-4 py-3 text-sm text-[#D4C5B0] placeholder-[#D4C5B0]/20 focus:outline-none focus:border-[#B8963E]/40 transition-colors";

  const labelClass = "text-[10px] uppercase tracking-[0.2em] text-[#D4C5B0]/40 mb-2 block";

  return (
    <div className="max-w-2xl mx-auto">
      {/* Stepper */}
      <div className="flex items-center justify-between mb-10">
        {steps.map((step, i) => {
          const Icon = step.icon;
          const isActive = step.key === currentStep;
          const isCompleted = i < stepIndex;
          return (
            <div key={step.key} className="flex items-center gap-0 flex-1">
              <div className="flex flex-col items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors ${
                    isCompleted
                      ? "bg-[#B8963E] border-[#B8963E]"
                      : isActive
                      ? "border-[#B8963E] bg-[#B8963E]/10"
                      : "border-[#D4C5B0]/15 bg-transparent"
                  }`}
                >
                  {isCompleted ? (
                    <Check className="h-4 w-4 text-[#1C1C1E]" strokeWidth={2.5} />
                  ) : (
                    <Icon
                      className={`h-4 w-4 ${isActive ? "text-[#B8963E]" : "text-[#D4C5B0]/20"}`}
                      strokeWidth={1.5}
                    />
                  )}
                </div>
                <span
                  className={`mt-2 text-[8px] uppercase tracking-[0.15em] hidden sm:block ${
                    isActive ? "text-[#B8963E]" : "text-[#D4C5B0]/20"
                  }`}
                  style={{ fontFamily: "'Cormorant SC', serif" }}
                >
                  {step.label}
                </span>
              </div>
              {i < steps.length - 1 && (
                <div className={`flex-1 h-px mx-3 ${i < stepIndex ? "bg-[#B8963E]" : "bg-[#D4C5B0]/10"}`} />
              )}
            </div>
          );
        })}
      </div>

      {/* Step content */}
      <div className="bg-[#1C1C1E]/50 border border-[#D4C5B0]/8 rounded-sm p-6 sm:p-8">
        {/* ─ Step 1: Dane osobowe ─ */}
        {currentStep === "dane" && (
          <div className="space-y-6">
            <h3
              className="text-xl text-[#D4C5B0] mb-2"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Dane osobowe
            </h3>
            <p className="text-sm text-[#D4C5B0]/30 font-light mb-6">
              Podstawowe informacje potrzebne do weryfikacji konta.
            </p>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelClass} style={{ fontFamily: "'Cormorant SC', serif" }}>
                  Imię *
                </label>
                <input
                  type="text"
                  value={form.firstName}
                  onChange={(e) => update("firstName", e.target.value)}
                  className={inputClass}
                  placeholder="Jan"
                />
              </div>
              <div>
                <label className={labelClass} style={{ fontFamily: "'Cormorant SC', serif" }}>
                  Nazwisko *
                </label>
                <input
                  type="text"
                  value={form.lastName}
                  onChange={(e) => update("lastName", e.target.value)}
                  className={inputClass}
                  placeholder="Kowalski"
                />
              </div>
            </div>

            <div>
              <label className={labelClass} style={{ fontFamily: "'Cormorant SC', serif" }}>
                Email *
              </label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => update("email", e.target.value)}
                className={inputClass}
                placeholder="jan@example.com"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelClass} style={{ fontFamily: "'Cormorant SC', serif" }}>
                  Telefon
                </label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => update("phone", e.target.value)}
                  className={inputClass}
                  placeholder="+48 600 000 000"
                />
              </div>
              <div>
                <label className={labelClass} style={{ fontFamily: "'Cormorant SC', serif" }}>
                  Miasto *
                </label>
                <input
                  type="text"
                  value={form.city}
                  onChange={(e) => update("city", e.target.value)}
                  className={inputClass}
                  placeholder="Kraków"
                />
              </div>
            </div>

            <div>
              <label className={labelClass} style={{ fontFamily: "'Cormorant SC', serif" }}>
                NIP (opcjonalnie)
              </label>
              <input
                type="text"
                value={form.nip}
                onChange={(e) => update("nip", e.target.value)}
                className={inputClass}
                placeholder="123-456-78-90"
              />
            </div>
          </div>
        )}

        {/* ─ Step 2: Pracownia ─ */}
        {currentStep === "pracownia" && (
          <div className="space-y-6">
            <h3
              className="text-xl text-[#D4C5B0] mb-2"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Twoja pracownia
            </h3>
            <p className="text-sm text-[#D4C5B0]/30 font-light mb-6">
              Opowiedz nam o swojej działalności rzemieślniczej.
            </p>

            <div>
              <label className={labelClass} style={{ fontFamily: "'Cormorant SC', serif" }}>
                Nazwa pracowni / marki *
              </label>
              <input
                type="text"
                value={form.shopName}
                onChange={(e) => update("shopName", e.target.value)}
                className={inputClass}
                placeholder="np. Pracownia Kowalski"
              />
            </div>

            <div>
              <label className={labelClass} style={{ fontFamily: "'Cormorant SC', serif" }}>
                Specjalizacja *
              </label>
              <div className="grid grid-cols-3 gap-2">
                {specializations.map((spec) => (
                  <button
                    key={spec}
                    type="button"
                    onClick={() => update("specialty", spec)}
                    className={`px-3 py-2.5 text-[10px] uppercase tracking-wider border rounded-sm transition-colors cursor-pointer ${
                      form.specialty === spec
                        ? "border-[#B8963E] bg-[#B8963E]/10 text-[#B8963E]"
                        : "border-[#D4C5B0]/10 text-[#D4C5B0]/40 hover:border-[#D4C5B0]/20 hover:text-[#D4C5B0]/60"
                    }`}
                    style={{ fontFamily: "'Cormorant SC', serif" }}
                  >
                    {spec}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className={labelClass} style={{ fontFamily: "'Cormorant SC', serif" }}>
                Doświadczenie
              </label>
              <div className="flex gap-2">
                {["< 1 rok", "1-3 lata", "3-5 lat", "5+ lat"].map((exp) => (
                  <button
                    key={exp}
                    type="button"
                    onClick={() => update("experience", exp)}
                    className={`flex-1 px-2 py-2.5 text-[10px] uppercase tracking-wider border rounded-sm transition-colors cursor-pointer ${
                      form.experience === exp
                        ? "border-[#B8963E] bg-[#B8963E]/10 text-[#B8963E]"
                        : "border-[#D4C5B0]/10 text-[#D4C5B0]/40 hover:border-[#D4C5B0]/20"
                    }`}
                    style={{ fontFamily: "'Cormorant SC', serif" }}
                  >
                    {exp}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className={labelClass} style={{ fontFamily: "'Cormorant SC', serif" }}>
                Opis pracowni *
              </label>
              <textarea
                rows={4}
                value={form.bio}
                onChange={(e) => update("bio", e.target.value)}
                className={`${inputClass} resize-none`}
                placeholder="Opowiedz o swojej pracy, inspiracjach i materiałach, których używasz..."
              />
              <p className="text-[10px] text-[#D4C5B0]/20 mt-1">
                Min. 50 znaków ({form.bio.length}/50)
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelClass} style={{ fontFamily: "'Cormorant SC', serif" }}>
                  Strona www
                </label>
                <input
                  type="url"
                  value={form.website}
                  onChange={(e) => update("website", e.target.value)}
                  className={inputClass}
                  placeholder="https://"
                />
              </div>
              <div>
                <label className={labelClass} style={{ fontFamily: "'Cormorant SC', serif" }}>
                  Instagram
                </label>
                <input
                  type="text"
                  value={form.instagram}
                  onChange={(e) => update("instagram", e.target.value)}
                  className={inputClass}
                  placeholder="@username"
                />
              </div>
            </div>
          </div>
        )}

        {/* ─ Step 3: Portfolio ─ */}
        {currentStep === "portfolio" && (
          <div className="space-y-6">
            <h3
              className="text-xl text-[#D4C5B0] mb-2"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Portfolio
            </h3>
            <p className="text-sm text-[#D4C5B0]/30 font-light mb-6">
              Pokaż nam swoje najlepsze prace. To opcjonalne, ale pomaga przyspieszyć weryfikację.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {form.portfolioImages.map((_, i) => (
                <div key={i} className="relative aspect-square bg-[#141416] rounded-sm overflow-hidden group">
                  <div className="w-full h-full flex items-center justify-center">
                    <Camera className="h-8 w-8 text-[#D4C5B0]/10" strokeWidth={1} />
                  </div>
                  <button
                    onClick={() => removeImage(i)}
                    className="absolute top-2 right-2 w-6 h-6 bg-red-500/20 rounded-sm flex items-center justify-center text-red-400 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                  >
                    &times;
                  </button>
                </div>
              ))}

              {form.portfolioImages.length < 6 && (
                <button
                  onClick={addImage}
                  className="aspect-square border-2 border-dashed border-[#D4C5B0]/10 rounded-sm flex flex-col items-center justify-center gap-2 hover:border-[#B8963E]/30 hover:bg-[#B8963E]/5 transition-colors cursor-pointer"
                >
                  <Upload className="h-6 w-6 text-[#D4C5B0]/20" strokeWidth={1.5} />
                  <span
                    className="text-[9px] uppercase tracking-wider text-[#D4C5B0]/20"
                    style={{ fontFamily: "'Cormorant SC', serif" }}
                  >
                    Dodaj zdjęcie
                  </span>
                </button>
              )}
            </div>
            <p className="text-[10px] text-[#D4C5B0]/20">
              Maksymalnie 6 zdjęć. Format JPG, PNG lub WebP.
            </p>
          </div>
        )}

        {/* ─ Step 4: Podsumowanie ─ */}
        {currentStep === "podsumowanie" && (
          <div className="space-y-6">
            <h3
              className="text-xl text-[#D4C5B0] mb-2"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Podsumowanie
            </h3>
            <p className="text-sm text-[#D4C5B0]/30 font-light mb-6">
              Sprawdź swoje dane przed wysłaniem zgłoszenia.
            </p>

            {/* Summary sections */}
            <div className="space-y-4">
              <div className="p-4 border border-[#D4C5B0]/8 rounded-sm">
                <p className="text-[9px] uppercase tracking-wider text-[#B8963E] mb-3" style={{ fontFamily: "'Cormorant SC', serif" }}>
                  Dane osobowe
                </p>
                <div className="grid grid-cols-2 gap-y-2 text-sm">
                  <span className="text-[#D4C5B0]/30">Imię i nazwisko</span>
                  <span className="text-[#D4C5B0]">{form.firstName} {form.lastName}</span>
                  <span className="text-[#D4C5B0]/30">Email</span>
                  <span className="text-[#D4C5B0]">{form.email}</span>
                  {form.phone && (
                    <>
                      <span className="text-[#D4C5B0]/30">Telefon</span>
                      <span className="text-[#D4C5B0]">{form.phone}</span>
                    </>
                  )}
                  <span className="text-[#D4C5B0]/30">Miasto</span>
                  <span className="text-[#D4C5B0]">{form.city}</span>
                </div>
              </div>

              <div className="p-4 border border-[#D4C5B0]/8 rounded-sm">
                <p className="text-[9px] uppercase tracking-wider text-[#B8963E] mb-3" style={{ fontFamily: "'Cormorant SC', serif" }}>
                  Pracownia
                </p>
                <div className="grid grid-cols-2 gap-y-2 text-sm">
                  <span className="text-[#D4C5B0]/30">Nazwa</span>
                  <span className="text-[#D4C5B0]">{form.shopName}</span>
                  <span className="text-[#D4C5B0]/30">Specjalizacja</span>
                  <span className="text-[#D4C5B0]">{form.specialty}</span>
                  {form.experience && (
                    <>
                      <span className="text-[#D4C5B0]/30">Doświadczenie</span>
                      <span className="text-[#D4C5B0]">{form.experience}</span>
                    </>
                  )}
                </div>
                <div className="mt-3 pt-3 border-t border-[#D4C5B0]/5">
                  <p className="text-[10px] text-[#D4C5B0]/30 mb-1">Bio:</p>
                  <p className="text-sm text-[#D4C5B0]/60 italic leading-relaxed">{form.bio}</p>
                </div>
              </div>

              {form.portfolioImages.length > 0 && (
                <div className="p-4 border border-[#D4C5B0]/8 rounded-sm">
                  <p className="text-[9px] uppercase tracking-wider text-[#B8963E] mb-2" style={{ fontFamily: "'Cormorant SC', serif" }}>
                    Portfolio
                  </p>
                  <p className="text-sm text-[#D4C5B0]/60">
                    {form.portfolioImages.length} zdjęć załączonych
                  </p>
                </div>
              )}
            </div>

            {/* Terms */}
            <div className="space-y-3 pt-4 border-t border-[#D4C5B0]/8">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.acceptTerms}
                  onChange={(e) => update("acceptTerms", e.target.checked)}
                  className="mt-1 accent-[#B8963E]"
                />
                <p className="text-[11px] text-[#D4C5B0]/40 font-light leading-relaxed">
                  Akceptuję <Link href="/regulamin" className="text-[#B8963E] hover:underline">Regulamin</Link> oraz{" "}
                  <Link href="/polityka-prywatnosci" className="text-[#B8963E] hover:underline">Politykę Prywatności</Link> WYROBY. *
                </p>
              </label>
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.acceptMarketing}
                  onChange={(e) => update("acceptMarketing", e.target.checked)}
                  className="mt-1 accent-[#B8963E]"
                />
                <p className="text-[11px] text-[#D4C5B0]/40 font-light leading-relaxed">
                  Chcę otrzymywać porady dla sprzedawców i nowości WYROBY.
                </p>
              </label>
            </div>
          </div>
        )}

        {/* Navigation buttons */}
        <div className="flex justify-between mt-8 pt-6 border-t border-[#D4C5B0]/8">
          {stepIndex > 0 ? (
            <button
              onClick={prev}
              className="flex items-center gap-2 px-5 py-3 border border-[#D4C5B0]/15 text-[#D4C5B0]/50 text-[10px] uppercase tracking-[0.15em] transition-colors hover:text-[#D4C5B0] hover:border-[#D4C5B0]/30 cursor-pointer"
              style={{ fontFamily: "'Cormorant SC', serif" }}
            >
              <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
              Wstecz
            </button>
          ) : (
            <div />
          )}

          {currentStep === "podsumowanie" ? (
            <button
              onClick={handleSubmit}
              disabled={submitting || !form.acceptTerms}
              className="flex items-center gap-2 px-8 py-3 bg-[#B8963E] text-[#1C1C1E] text-[10px] font-bold uppercase tracking-[0.15em] transition-colors hover:bg-[#c9a84c] disabled:opacity-50 cursor-pointer"
              style={{ fontFamily: "'Cormorant SC', serif" }}
            >
              {submitting ? (
                <span className="animate-pulse">Wysyłanie...</span>
              ) : (
                <>
                  <Check className="h-3.5 w-3.5" strokeWidth={2} />
                  Wyślij zgłoszenie
                </>
              )}
            </button>
          ) : (
            <button
              onClick={next}
              className="flex items-center gap-2 px-6 py-3 bg-[#B8963E] text-[#1C1C1E] text-[10px] font-bold uppercase tracking-[0.15em] transition-colors hover:bg-[#c9a84c] cursor-pointer"
              style={{ fontFamily: "'Cormorant SC', serif" }}
            >
              Dalej
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
