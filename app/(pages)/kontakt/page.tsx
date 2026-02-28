import type { Metadata } from "next";
import { PageShell } from "../../components/shared/PageShell";
import { Mail, MapPin, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Kontakt — WYROBY",
  description: "Skontaktuj się z WYROBY — formularz kontaktowy, email, adres.",
};

export default function ContactPage() {
  return (
    <PageShell eyebrow="Porozmawiajmy" title="Kontakt">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">

        {/* Left — info */}
        <div className="space-y-10">
          <p className="text-sm text-[#D4C5B0]/50 font-light leading-relaxed">
            Masz pytanie, pomysł na współpracę lub chcesz dołączyć jako rzemieślnik?
            Napisz do nas — odpowiadamy w ciągu 24 godzin.
          </p>

          <div className="space-y-6">
            <div className="flex gap-4">
              <Mail className="w-5 h-5 text-[#B8963E] shrink-0 mt-0.5" strokeWidth={1.5} />
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#D4C5B0]/40 mb-1" style={{ fontFamily: "'Cormorant SC', serif" }}>Email</p>
                <p className="text-sm text-[#D4C5B0]">kontakt@wyroby.pl</p>
              </div>
            </div>

            <div className="flex gap-4">
              <MapPin className="w-5 h-5 text-[#B8963E] shrink-0 mt-0.5" strokeWidth={1.5} />
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#D4C5B0]/40 mb-1" style={{ fontFamily: "'Cormorant SC', serif" }}>Adres</p>
                <p className="text-sm text-[#D4C5B0]">WYROBY sp. z o.o.</p>
                <p className="text-sm text-[#D4C5B0]/50">ul. Rzemieślnicza 12, 31-000 Kraków</p>
              </div>
            </div>

            <div className="flex gap-4">
              <Clock className="w-5 h-5 text-[#B8963E] shrink-0 mt-0.5" strokeWidth={1.5} />
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#D4C5B0]/40 mb-1" style={{ fontFamily: "'Cormorant SC', serif" }}>Godziny pracy</p>
                <p className="text-sm text-[#D4C5B0]">Pon–Pt: 9:00–17:00</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right — form */}
        <div>
          <form className="space-y-6">
            <div>
              <label className="text-[10px] uppercase tracking-[0.2em] text-[#D4C5B0]/40 mb-2 block" style={{ fontFamily: "'Cormorant SC', serif" }}>
                Imię i nazwisko
              </label>
              <input
                type="text"
                className="w-full bg-transparent border-b border-[#D4C5B0]/20 py-3 text-sm text-[#D4C5B0] placeholder-[#D4C5B0]/20 focus:outline-none focus:border-[#B8963E] transition-colors"
                placeholder="Jan Kowalski"
              />
            </div>

            <div>
              <label className="text-[10px] uppercase tracking-[0.2em] text-[#D4C5B0]/40 mb-2 block" style={{ fontFamily: "'Cormorant SC', serif" }}>
                Email
              </label>
              <input
                type="email"
                className="w-full bg-transparent border-b border-[#D4C5B0]/20 py-3 text-sm text-[#D4C5B0] placeholder-[#D4C5B0]/20 focus:outline-none focus:border-[#B8963E] transition-colors"
                placeholder="jan@example.com"
              />
            </div>

            <div>
              <label className="text-[10px] uppercase tracking-[0.2em] text-[#D4C5B0]/40 mb-2 block" style={{ fontFamily: "'Cormorant SC', serif" }}>
                Temat
              </label>
              <select className="w-full bg-transparent border-b border-[#D4C5B0]/20 py-3 text-sm text-[#D4C5B0]/50 focus:outline-none focus:border-[#B8963E] transition-colors">
                <option value="">Wybierz temat</option>
                <option value="zamowienie">Pytanie o zamówienie</option>
                <option value="wspolpraca">Współpraca</option>
                <option value="sprzedawca">Chcę zostać sprzedawcą</option>
                <option value="inne">Inne</option>
              </select>
            </div>

            <div>
              <label className="text-[10px] uppercase tracking-[0.2em] text-[#D4C5B0]/40 mb-2 block" style={{ fontFamily: "'Cormorant SC', serif" }}>
                Wiadomość
              </label>
              <textarea
                rows={5}
                className="w-full bg-transparent border border-[#D4C5B0]/20 rounded-sm p-3 text-sm text-[#D4C5B0] placeholder-[#D4C5B0]/20 focus:outline-none focus:border-[#B8963E] transition-colors resize-none"
                placeholder="Twoja wiadomość..."
              />
            </div>

            <button
              type="submit"
              className="px-8 py-3 bg-[#B8963E] text-[#1C1C1E] text-[11px] font-bold uppercase tracking-[0.2em] transition-colors hover:bg-[#c9a84c]"
              style={{ fontFamily: "'Cormorant SC', serif" }}
            >
              Wyślij wiadomość
            </button>
          </form>
        </div>

      </div>
    </PageShell>
  );
}
