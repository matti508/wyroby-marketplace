import type { Metadata } from "next";
import { Award, TrendingUp, Users, ShieldCheck } from "lucide-react";
import { OnboardingForm } from "./OnboardingForm";

export const metadata: Metadata = {
  title: "Zostań Sprzedawcą — WYROBY",
  description: "Dołącz do WYROBY jako rzemieślnik i sprzedawaj swoje wyroby na premium platformie polskiego rękodzieła.",
};

const benefits = [
  {
    Icon: Users,
    title: "Docieraj do klientów",
    text: "Tysiące klientów szukających unikatowych, ręcznie robionych produktów.",
  },
  {
    Icon: ShieldCheck,
    title: "Zweryfikowany status",
    text: "Badge 'Zweryfikowany Twórca' buduje zaufanie i zwiększa sprzedaż.",
  },
  {
    Icon: TrendingUp,
    title: "Bez opłat stałych",
    text: "Prowizja 8-10% tylko od sprzedaży. Brak abonamentów.",
  },
  {
    Icon: Award,
    title: "Wsparcie i narzędzia",
    text: "Panel sprzedawcy, statystyki, profesjonalne zdjęcia — wszystko w jednym miejscu.",
  },
];

export default function BecomeSellerPage() {
  return (
    <div className="bg-[#1C1C1E]">
      {/* Hero */}
      <div className="bg-[#1A3A2A]">
        <div className="container mx-auto px-6 py-24 md:py-32 text-center">
          <span
            className="text-[10px] uppercase tracking-[0.3em] text-[#B8963E] mb-4 block"
            style={{ fontFamily: "'Cormorant SC', serif" }}
          >
            Dla Rzemieślników
          </span>
          <h1
            className="text-4xl md:text-5xl lg:text-6xl font-light text-[#D4C5B0] mb-6"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Zostań Sprzedawcą
          </h1>
          <p className="text-sm text-[#D4C5B0]/50 font-light max-w-xl mx-auto leading-relaxed mb-10">
            Dołącz do społeczności polskich rzemieślników. Pokaż światu swoje wyroby
            na platformie, która ceni autentyczność i jakość.
          </p>
          <a
            href="#formularz"
            className="inline-block px-10 py-4 bg-[#B8963E] text-[#1C1C1E] text-[11px] font-bold uppercase tracking-[0.2em] transition-colors hover:bg-[#c9a84c]"
            style={{ fontFamily: "'Cormorant SC', serif" }}
          >
            Rozpocznij
          </a>
        </div>
      </div>

      {/* Benefits */}
      <div className="border-b border-[#B8963E]/10">
        <div className="container mx-auto px-6 py-24">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {benefits.map(({ Icon, title, text }) => (
              <div key={title} className="text-center">
                <Icon className="w-8 h-8 text-[#B8963E] mx-auto mb-5" strokeWidth={1} />
                <h3
                  className="text-[11px] uppercase tracking-[0.2em] text-[#D4C5B0] mb-3"
                  style={{ fontFamily: "'Cormorant SC', serif" }}
                >
                  {title}
                </h3>
                <p className="text-sm text-[#D4C5B0]/50 font-light leading-relaxed">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* How it works */}
      <div className="border-b border-[#B8963E]/10">
        <div className="container mx-auto px-6 py-24">
          <h2
            className="text-3xl text-center text-[#D4C5B0] mb-16"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Jak to działa
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 max-w-5xl mx-auto">
            {[
              { step: "01", title: "Wypełnij formularz", desc: "Podaj dane osobowe i opowiedz o swojej pracowni." },
              { step: "02", title: "Dodaj portfolio", desc: "Pokaż nam swoje najlepsze prace — zdjęcia przyspieszają weryfikację." },
              { step: "03", title: "Weryfikacja", desc: "Nasz zespół sprawdzi Twoją aplikację. Proces trwa do 48 godzin." },
              { step: "04", title: "Zacznij sprzedawać", desc: "Dodaj produkty, ustaw ceny i czekaj na pierwsze zamówienia." },
            ].map(({ step, title, desc }) => (
              <div key={step} className="text-center">
                <span className="text-3xl text-[#B8963E]/30 font-light block mb-4" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                  {step}
                </span>
                <h3
                  className="text-[11px] uppercase tracking-[0.2em] text-[#D4C5B0] mb-3"
                  style={{ fontFamily: "'Cormorant SC', serif" }}
                >
                  {title}
                </h3>
                <p className="text-sm text-[#D4C5B0]/50 font-light">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Multi-step form */}
      <div id="formularz" className="container mx-auto px-6 py-24">
        <h2
          className="text-3xl text-[#D4C5B0] mb-12 text-center"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          Formularz zgłoszeniowy
        </h2>
        <OnboardingForm />
      </div>
    </div>
  );
}
