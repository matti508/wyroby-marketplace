import type { Metadata } from "next";
import { PageShell } from "../../components/shared/PageShell";

export const metadata: Metadata = {
  title: "Regulamin — WYROBY",
  description: "Regulamin serwisu WYROBY — warunki korzystania z platformy.",
};

export default function TermsPage() {
  return (
    <PageShell eyebrow="Dokumenty prawne" title="Regulamin">
      <div className="max-w-3xl space-y-10 text-sm text-[#D4C5B0]/50 font-light leading-relaxed">

        <section>
          <h2 className="text-xl text-[#D4C5B0] mb-4" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            &sect; 1. Postanowienia ogólne
          </h2>
          <ol className="list-decimal pl-5 space-y-2">
            <li>Niniejszy Regulamin określa zasady korzystania z platformy WYROBY dostępnej pod adresem wyroby.pl (dalej: &ldquo;Serwis&rdquo;).</li>
            <li>Operatorem Serwisu jest WYROBY sp. z o.o. z siedzibą w Krakowie, NIP: [do uzupełnienia], REGON: [do uzupełnienia].</li>
            <li>Korzystanie z Serwisu oznacza akceptację niniejszego Regulaminu.</li>
          </ol>
        </section>

        <section>
          <h2 className="text-xl text-[#D4C5B0] mb-4" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            &sect; 2. Definicje
          </h2>
          <ul className="space-y-2">
            <li><strong className="text-[#D4C5B0]/70">Kupujący</strong> — osoba fizyczna dokonująca zakupu w Serwisie.</li>
            <li><strong className="text-[#D4C5B0]/70">Sprzedawca</strong> — zweryfikowany rzemieślnik oferujący swoje wyroby na platformie.</li>
            <li><strong className="text-[#D4C5B0]/70">Wyrób</strong> — produkt ręcznie wykonany, oferowany do sprzedaży w Serwisie.</li>
            <li><strong className="text-[#D4C5B0]/70">Zamówienie</strong> — oświadczenie woli Kupującego, zmierzające do zawarcia umowy sprzedaży Wyrobu.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl text-[#D4C5B0] mb-4" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            &sect; 3. Warunki korzystania z Serwisu
          </h2>
          <ol className="list-decimal pl-5 space-y-2">
            <li>Rejestracja w Serwisie jest bezpłatna.</li>
            <li>Kupujący musi mieć ukończone 18 lat lub posiadać zgodę opiekuna prawnego.</li>
            <li>Sprzedawca zobowiązuje się do oferowania wyłącznie produktów wykonanych ręcznie, zgodnych z opisem.</li>
            <li>Zabrania się zamieszczania treści niezgodnych z prawem lub naruszających prawa osób trzecich.</li>
          </ol>
        </section>

        <section>
          <h2 className="text-xl text-[#D4C5B0] mb-4" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            &sect; 4. Składanie zamówień
          </h2>
          <ol className="list-decimal pl-5 space-y-2">
            <li>Zamówienie składa się poprzez dodanie Wyrobu do koszyka i przejście procesu płatności.</li>
            <li>Potwierdzenie zamówienia jest wysyłane na adres e-mail Kupującego.</li>
            <li>Umowa sprzedaży zostaje zawarta w momencie potwierdzenia płatności.</li>
          </ol>
        </section>

        <section>
          <h2 className="text-xl text-[#D4C5B0] mb-4" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            &sect; 5. Płatności i prowizje
          </h2>
          <ol className="list-decimal pl-5 space-y-2">
            <li>Ceny wyrobów podane są w złotych polskich (PLN) i zawierają podatek VAT.</li>
            <li>Dostępne metody płatności: BLIK, karty płatnicze, Przelewy24, PayPal.</li>
            <li>Platforma pobiera prowizję w wysokości 8-10% od każdej transakcji od Sprzedawcy.</li>
          </ol>
        </section>

        <section>
          <h2 className="text-xl text-[#D4C5B0] mb-4" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            &sect; 6. Dostawa
          </h2>
          <ol className="list-decimal pl-5 space-y-2">
            <li>Czas realizacji zamówienia zależy od Sprzedawcy i wynosi standardowo 3-7 dni roboczych.</li>
            <li>Przesyłki są ubezpieczone. Ryzyko utraty przechodzi na Kupującego w momencie dostarczenia.</li>
            <li>Dostępne metody: InPost Paczkomaty, kurier DPD/DHL, odbiór osobisty (jeśli dostępny).</li>
          </ol>
        </section>

        <section>
          <h2 className="text-xl text-[#D4C5B0] mb-4" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            &sect; 7. Zwroty i reklamacje
          </h2>
          <ol className="list-decimal pl-5 space-y-2">
            <li>Kupujący ma prawo do odstąpienia od umowy w terminie 14 dni od otrzymania przesyłki bez podania przyczyny.</li>
            <li>Zwracany Wyrób musi być w stanie nienaruszonym, w oryginalnym opakowaniu.</li>
            <li>Reklamacje należy zgłaszać na adres: kontakt@wyroby.pl. Termin rozpatrzenia: 14 dni.</li>
            <li>Wyroby wykonane na zamówienie indywidualne mogą być wyłączone z prawa zwrotu.</li>
          </ol>
        </section>

        <section>
          <h2 className="text-xl text-[#D4C5B0] mb-4" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            &sect; 8. Weryfikacja Sprzedawców
          </h2>
          <ol className="list-decimal pl-5 space-y-2">
            <li>Każdy Sprzedawca przechodzi proces weryfikacji przed dopuszczeniem do sprzedaży.</li>
            <li>Weryfikacja obejmuje: potwierdzenie tożsamości, sprawdzenie pracowni, ocenę jakości wyrobów.</li>
            <li>Platforma zastrzega sobie prawo do odmowy lub cofnięcia statusu Sprzedawcy.</li>
          </ol>
        </section>

        <section>
          <h2 className="text-xl text-[#D4C5B0] mb-4" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            &sect; 9. Postanowienia końcowe
          </h2>
          <ol className="list-decimal pl-5 space-y-2">
            <li>Regulamin obowiązuje od dnia [do uzupełnienia].</li>
            <li>Operator zastrzega sobie prawo do zmiany Regulaminu. O zmianach użytkownicy zostaną poinformowani drogą mailową.</li>
            <li>W sprawach nieuregulowanych niniejszym Regulaminem stosuje się przepisy prawa polskiego.</li>
            <li>Wszelkie spory rozstrzygane będą przez sąd właściwy dla siedziby Operatora.</li>
          </ol>
        </section>

        <p className="text-[#D4C5B0]/30 text-xs mt-16">
          Ostatnia aktualizacja: 24 lutego 2026 r.
        </p>
      </div>
    </PageShell>
  );
}
