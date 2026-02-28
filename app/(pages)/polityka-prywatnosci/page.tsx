import type { Metadata } from "next";
import { PageShell } from "../../components/shared/PageShell";

export const metadata: Metadata = {
  title: "Polityka Prywatności — WYROBY",
  description: "Polityka prywatności serwisu WYROBY — zasady przetwarzania danych osobowych.",
};

export default function PrivacyPage() {
  return (
    <PageShell eyebrow="Dokumenty prawne" title="Polityka Prywatności">
      <div className="max-w-3xl space-y-10 text-sm text-[#D4C5B0]/50 font-light leading-relaxed">

        <section>
          <h2 className="text-xl text-[#D4C5B0] mb-4" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            1. Administrator danych
          </h2>
          <p>
            Administratorem Twoich danych osobowych jest WYROBY sp. z o.o. z siedzibą
            w Krakowie (dalej: &ldquo;Administrator&rdquo;). Kontakt: kontakt@wyroby.pl.
          </p>
        </section>

        <section>
          <h2 className="text-xl text-[#D4C5B0] mb-4" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            2. Jakie dane zbieramy
          </h2>
          <ul className="space-y-2">
            <li><strong className="text-[#D4C5B0]/70">Dane konta:</strong> imię, nazwisko, adres e-mail, hasło (zaszyfrowane).</li>
            <li><strong className="text-[#D4C5B0]/70">Dane zamówienia:</strong> adres dostawy, numer telefonu, historia zamówień.</li>
            <li><strong className="text-[#D4C5B0]/70">Dane sprzedawcy:</strong> nazwa firmy, NIP, dane bankowe do rozliczeń, zdjęcia pracowni.</li>
            <li><strong className="text-[#D4C5B0]/70">Dane techniczne:</strong> adres IP, typ przeglądarki, pliki cookies (patrz sekcja 6).</li>
            <li><strong className="text-[#D4C5B0]/70">Newsletter:</strong> adres e-mail (za zgodą).</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl text-[#D4C5B0] mb-4" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            3. Cele przetwarzania
          </h2>
          <ul className="space-y-2">
            <li>Realizacja zamówień i umów sprzedaży (art. 6 ust. 1 lit. b RODO).</li>
            <li>Prowadzenie konta użytkownika (art. 6 ust. 1 lit. b RODO).</li>
            <li>Marketing bezpośredni — newsletter (art. 6 ust. 1 lit. a RODO — zgoda).</li>
            <li>Analityka i poprawa jakości usług (art. 6 ust. 1 lit. f RODO — prawnie uzasadniony interes).</li>
            <li>Obowiązki prawne i podatkowe (art. 6 ust. 1 lit. c RODO).</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl text-[#D4C5B0] mb-4" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            4. Udostępnianie danych
          </h2>
          <p className="mb-3">Twoje dane mogą być przekazywane:</p>
          <ul className="space-y-2">
            <li>Sprzedawcom — w zakresie niezbędnym do realizacji zamówienia.</li>
            <li>Firmom kurierskim — w celu dostarczenia przesyłki.</li>
            <li>Operatorom płatności (Stripe, Przelewy24) — w celu obsługi transakcji.</li>
            <li>Dostawcom usług IT (hosting, e-mail) — na podstawie umów powierzenia.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl text-[#D4C5B0] mb-4" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            5. Twoje prawa (RODO)
          </h2>
          <ul className="space-y-2">
            <li>Prawo dostępu do swoich danych.</li>
            <li>Prawo do sprostowania danych.</li>
            <li>Prawo do usunięcia danych (&ldquo;prawo do bycia zapomnianym&rdquo;).</li>
            <li>Prawo do ograniczenia przetwarzania.</li>
            <li>Prawo do przenoszenia danych.</li>
            <li>Prawo do cofnięcia zgody (np. newsletter) w dowolnym momencie.</li>
            <li>Prawo do złożenia skargi do Prezesa UODO.</li>
          </ul>
          <p className="mt-3">
            Aby skorzystać ze swoich praw, napisz na: kontakt@wyroby.pl.
          </p>
        </section>

        <section>
          <h2 className="text-xl text-[#D4C5B0] mb-4" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            6. Pliki cookies
          </h2>
          <p className="mb-3">Serwis wykorzystuje pliki cookies w celu:</p>
          <ul className="space-y-2">
            <li><strong className="text-[#D4C5B0]/70">Niezbędne:</strong> obsługa sesji, koszyk, logowanie.</li>
            <li><strong className="text-[#D4C5B0]/70">Analityczne:</strong> anonimowa analiza ruchu (Plausible/PostHog).</li>
            <li><strong className="text-[#D4C5B0]/70">Funkcjonalne:</strong> zapamiętanie preferencji użytkownika.</li>
          </ul>
          <p className="mt-3">
            Możesz zarządzać cookies w ustawieniach przeglądarki. Wyłączenie cookies
            niezbędnych może wpłynąć na działanie Serwisu.
          </p>
        </section>

        <section>
          <h2 className="text-xl text-[#D4C5B0] mb-4" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            7. Okres przechowywania
          </h2>
          <ul className="space-y-2">
            <li>Dane konta — do momentu usunięcia konta.</li>
            <li>Dane zamówień — 5 lat (obowiązek podatkowy).</li>
            <li>Newsletter — do momentu wypisania się.</li>
            <li>Cookies — zgodnie z okresem ważności (max 12 miesięcy).</li>
          </ul>
        </section>

        <p className="text-[#D4C5B0]/30 text-xs mt-16">
          Ostatnia aktualizacja: 24 lutego 2026 r.
        </p>
      </div>
    </PageShell>
  );
}
