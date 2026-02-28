import type { Metadata } from "next";
import { PageShell } from "../../components/shared/PageShell";

export const metadata: Metadata = {
  title: "O nas — WYROBY",
  description: "Poznaj historię WYROBY — platformy łączącej polskich rzemieślników z miłośnikami unikatowych wyrobów.",
};

export default function AboutPage() {
  return (
    <PageShell eyebrow="Kim jesteśmy" title="O nas">
      <div className="max-w-3xl">
        <div className="prose-wyroby space-y-8">
          <p className="text-lg text-[#D4C5B0]/70 font-light leading-relaxed">
            WYROBY to premium marketplace łączący polskich rzemieślników z klientami
            szukającymi unikatowych, luksusowych produktów ręcznie robionych.
          </p>

          <h2
            className="text-2xl text-[#D4C5B0] mt-12"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Nasza misja
          </h2>
          <p className="text-sm text-[#D4C5B0]/50 font-light leading-relaxed">
            Wierzymy, że polskie rzemiosło zasługuje na swoją platformę — miejsce,
            gdzie tradycja spotyka się z nowoczesnym designem, a każdy wyrób opowiada
            historię swojego twórcy. Łączymy mistrzów rękodzieła z osobami, które cenią
            autentyczność i jakość ponad masową produkcję.
          </p>

          <h2
            className="text-2xl text-[#D4C5B0] mt-12"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Co nas wyróżnia
          </h2>
          <ul className="space-y-4 text-sm text-[#D4C5B0]/50 font-light leading-relaxed">
            <li className="flex gap-3">
              <span className="text-[#B8963E] shrink-0">—</span>
              <span><strong className="text-[#D4C5B0]/70">Weryfikowani twórcy.</strong> Każda pracownia jest sprawdzana osobiście, zanim pojawi się na platformie.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-[#B8963E] shrink-0">—</span>
              <span><strong className="text-[#D4C5B0]/70">100% ręczna robota.</strong> Żaden wyrób na WYROBY nie pochodzi z masowej produkcji.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-[#B8963E] shrink-0">—</span>
              <span><strong className="text-[#D4C5B0]/70">Bezpieczna dostawa.</strong> Ubezpieczona przesyłka od warsztatu prosto do Twoich drzwi.</span>
            </li>
          </ul>

          <h2
            className="text-2xl text-[#D4C5B0] mt-12"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Rynek
          </h2>
          <p className="text-sm text-[#D4C5B0]/50 font-light leading-relaxed">
            Wartość polskiego rynku rękodzieła to 890 mln PLN (prognoza 2027). 68%
            rzemieślników nie ma dostępu do profesjonalnej sprzedaży online. WYROBY
            wypełnia tę lukę.
          </p>
        </div>
      </div>
    </PageShell>
  );
}
