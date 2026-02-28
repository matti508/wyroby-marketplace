import Link from "next/link";
import { Instagram, Facebook, Twitter } from "lucide-react";
import { NewsletterForm } from "../shared/NewsletterForm";

const kategorieLinks = [
  { label: "Meble", href: "/produkty?kategoria=meble" },
  { label: "Ceramika", href: "/produkty?kategoria=ceramika" },
  { label: "Biżuteria", href: "/produkty?kategoria=bizuteria" },
  { label: "Tekstylia", href: "/produkty?kategoria=tekstylia" },
  { label: "Dekoracje", href: "/produkty?kategoria=dekoracje" },
];

const infoLinks = [
  { label: "O nas", href: "/o-nas" },
  { label: "Twórcy", href: "/rzemieslnicy" },
  { label: "Zostań sprzedawcą", href: "/zostansprzedawca" },
  { label: "Kontakt", href: "/kontakt" },
];

const helpLinks = [
  { label: "FAQ", href: "/faq" },
  { label: "Regulamin", href: "/regulamin" },
  { label: "Polityka prywatności", href: "/polityka-prywatnosci" },
];

export function SiteFooter() {
  return (
    <footer className="bg-[#1C1C1E] border-t border-[#B8963E]/10">
      <div className="container mx-auto px-6 py-24">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">

          {/* Lewa — Marka + Newsletter */}
          <div className="lg:col-span-5">
            <h2
              className="text-2xl tracking-widest uppercase text-[#B8963E] mb-6"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Wyroby
            </h2>

            <p className="text-sm text-[#D4C5B0]/50 font-light mb-12 leading-relaxed max-w-sm">
              Najlepsze polskie rzemiosło w jednym miejscu. Odkryj unikatowe wyroby tworzone z pasją przez lokalnych artystów.
            </p>

            {/* Newsletter inline */}
            <div className="mb-12">
              <span
                className="text-[10px] uppercase tracking-[0.2em] text-[#D4C5B0]/70 mb-4 block"
                style={{ fontFamily: "'Cormorant SC', serif" }}
              >
                Nowe rzemiosło, co tydzień
              </span>
              <NewsletterForm />
            </div>

            {/* Social */}
            <div className="flex gap-6">
              {[
                { Icon: Instagram, href: "https://instagram.com/wyroby.pl", label: "Instagram" },
                { Icon: Facebook, href: "https://facebook.com/wyroby.pl", label: "Facebook" },
                { Icon: Twitter, href: "https://x.com/wyroby_pl", label: "X (Twitter)" },
              ].map(({ Icon, href, label }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="text-[#D4C5B0]/40 hover:text-[#B8963E] transition-colors duration-300">
                  <Icon className="h-5 w-5" strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>

          {/* Prawa — Linki */}
          <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-12 lg:pl-16">

            <div>
              <h4
                className="text-[11px] uppercase tracking-[0.2em] text-[#D4C5B0]/70 mb-8"
                style={{ fontFamily: "'Cormorant SC', serif" }}
              >
                Kategorie
              </h4>
              <ul className="space-y-4 text-sm text-[#D4C5B0]/40 font-light">
                {kategorieLinks.map(({ label, href }) => (
                  <li key={label}>
                    <Link href={href} className="hover:text-[#B8963E] transition-colors duration-300">{label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4
                className="text-[11px] uppercase tracking-[0.2em] text-[#D4C5B0]/70 mb-8"
                style={{ fontFamily: "'Cormorant SC', serif" }}
              >
                Informacje
              </h4>
              <ul className="space-y-4 text-sm text-[#D4C5B0]/40 font-light">
                {infoLinks.map(({ label, href }) => (
                  <li key={label}>
                    <Link href={href} className="hover:text-[#D4C5B0] transition-colors duration-300">{label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4
                className="text-[11px] uppercase tracking-[0.2em] text-[#D4C5B0]/70 mb-8"
                style={{ fontFamily: "'Cormorant SC', serif" }}
              >
                Pomoc
              </h4>
              <ul className="space-y-4 text-sm text-[#D4C5B0]/40 font-light">
                {helpLinks.map(({ label, href }) => (
                  <li key={label}>
                    <Link href={href} className="hover:text-[#D4C5B0] transition-colors duration-300">{label}</Link>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>

        {/* Copyright */}
        <div className="mt-24 pt-8 border-t border-[#B8963E]/10 flex flex-col md:flex-row justify-between items-center text-[10px] text-[#D4C5B0]/30 tracking-widest uppercase">
          <p style={{ fontFamily: "'Cormorant SC', serif" }}>&copy; 2026 WYROBY. Polskie Rzemiosło.</p>
          <p className="mt-2 md:mt-0" style={{ fontFamily: "'Cormorant SC', serif" }}>Wszelkie prawa zastrzeżone.</p>
        </div>

      </div>
    </footer>
  );
}
