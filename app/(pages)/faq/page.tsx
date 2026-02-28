import type { Metadata } from "next";
import { PageShell } from "../../components/shared/PageShell";

export const metadata: Metadata = {
  title: "FAQ — WYROBY",
  description: "Najczęściej zadawane pytania o platformie WYROBY.",
};

const faqs = [
  {
    q: "Czym jest WYROBY?",
    a: "WYROBY to premium marketplace polskiego rękodzieła. Łączymy zweryfikowanych rzemieślników z klientami szukającymi unikatowych, ręcznie robionych produktów.",
  },
  {
    q: "Jak mogę zamówić produkt?",
    a: "Wybierz produkt, dodaj go do koszyka, a następnie przejdź przez 3-krokowy proces zamówienia: podsumowanie, dane dostawy i płatność. Akceptujemy BLIK, karty płatnicze, Przelewy24 i PayPal.",
  },
  {
    q: "Czy produkty są naprawdę ręcznie robione?",
    a: "Tak. Każdy sprzedawca na platformie przechodzi proces weryfikacji. Osobiście sprawdzamy każdą pracownię, zanim pojawi się na WYROBY.",
  },
  {
    q: "Jak długo trwa dostawa?",
    a: "Czas realizacji zależy od rzemieślnika i rodzaju produktu. Standardowo 3-7 dni roboczych. Każdy wyrób jest tworzony lub przygotowywany specjalnie dla Ciebie.",
  },
  {
    q: "Czy mogę zwrócić produkt?",
    a: "Tak. Masz 14 dni na zwrot od momentu otrzymania przesyłki. Produkt musi być w stanie nienaruszonym. Szczegóły znajdziesz w naszym Regulaminie.",
  },
  {
    q: "Jak zostać sprzedawcą na WYROBY?",
    a: "Wypełnij formularz na stronie 'Zostań Sprzedawcą'. Proces składa się z 3 kroków: dane osobowe, opis pracowni i pierwszy produkt. Po weryfikacji Twoje wyroby pojawią się na platformie.",
  },
  {
    q: "Jaka jest prowizja platformy?",
    a: "Pobieramy prowizję 8-10% od każdej sprzedaży. Nie ma opłat stałych ani abonamentów — płacisz tylko, gdy sprzedajesz.",
  },
  {
    q: "Jak mogę się skontaktować?",
    a: "Napisz do nas na kontakt@wyroby.pl lub skorzystaj z formularza na stronie Kontakt. Odpowiadamy w ciągu 24 godzin.",
  },
];

export default function FAQPage() {
  return (
    <PageShell eyebrow="Pomoc" title="Najczęściej zadawane pytania">
      <div className="max-w-3xl space-y-0">
        {faqs.map(({ q, a }, i) => (
          <div key={i} className="border-b border-[#B8963E]/10 py-8 first:pt-0">
            <h3
              className="text-lg text-[#D4C5B0] mb-3"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              {q}
            </h3>
            <p className="text-sm text-[#D4C5B0]/50 font-light leading-relaxed">
              {a}
            </p>
          </div>
        ))}
      </div>
    </PageShell>
  );
}
