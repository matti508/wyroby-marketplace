import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Rejestracja — WYROBY",
  description: "Załóż konto na WYROBY i odkryj polskie rękodzieło.",
};

export default function RegisterPage() {
  return (
    <div className="bg-[#1C1C1E] min-h-[70vh] flex items-center justify-center px-6 py-24">
      <div className="w-full max-w-md">
        <div className="text-center mb-12">
          <span
            className="text-[10px] uppercase tracking-[0.3em] text-[#B8963E] mb-4 block"
            style={{ fontFamily: "'Cormorant SC', serif" }}
          >
            Dołącz do nas
          </span>
          <h1
            className="text-4xl font-light text-[#D4C5B0]"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Rejestracja
          </h1>
        </div>

        <form className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-[10px] uppercase tracking-[0.2em] text-[#D4C5B0]/40 mb-2 block" style={{ fontFamily: "'Cormorant SC', serif" }}>Imię</label>
              <input type="text" className="w-full bg-transparent border-b border-[#D4C5B0]/20 py-3 text-sm text-[#D4C5B0] placeholder-[#D4C5B0]/20 focus:outline-none focus:border-[#B8963E] transition-colors" placeholder="Jan" />
            </div>
            <div>
              <label className="text-[10px] uppercase tracking-[0.2em] text-[#D4C5B0]/40 mb-2 block" style={{ fontFamily: "'Cormorant SC', serif" }}>Nazwisko</label>
              <input type="text" className="w-full bg-transparent border-b border-[#D4C5B0]/20 py-3 text-sm text-[#D4C5B0] placeholder-[#D4C5B0]/20 focus:outline-none focus:border-[#B8963E] transition-colors" placeholder="Kowalski" />
            </div>
          </div>

          <div>
            <label className="text-[10px] uppercase tracking-[0.2em] text-[#D4C5B0]/40 mb-2 block" style={{ fontFamily: "'Cormorant SC', serif" }}>Email</label>
            <input type="email" className="w-full bg-transparent border-b border-[#D4C5B0]/20 py-3 text-sm text-[#D4C5B0] placeholder-[#D4C5B0]/20 focus:outline-none focus:border-[#B8963E] transition-colors" placeholder="jan@example.com" />
          </div>

          <div>
            <label className="text-[10px] uppercase tracking-[0.2em] text-[#D4C5B0]/40 mb-2 block" style={{ fontFamily: "'Cormorant SC', serif" }}>Hasło</label>
            <input type="password" className="w-full bg-transparent border-b border-[#D4C5B0]/20 py-3 text-sm text-[#D4C5B0] placeholder-[#D4C5B0]/20 focus:outline-none focus:border-[#B8963E] transition-colors" placeholder="Min. 8 znaków" />
          </div>

          <div className="flex items-start gap-3 pt-2">
            <input type="checkbox" className="mt-1 accent-[#B8963E]" />
            <p className="text-[11px] text-[#D4C5B0]/30 font-light leading-relaxed">
              Akceptuję <Link href="/regulamin" className="text-[#B8963E] hover:underline">Regulamin</Link> oraz{" "}
              <Link href="/polityka-prywatnosci" className="text-[#B8963E] hover:underline">Politykę Prywatności</Link>.
            </p>
          </div>

          <button
            type="submit"
            className="w-full py-4 bg-[#B8963E] text-[#1C1C1E] text-[11px] font-bold uppercase tracking-[0.2em] transition-colors hover:bg-[#c9a84c]"
            style={{ fontFamily: "'Cormorant SC', serif" }}
          >
            Zarejestruj się
          </button>
        </form>

        <p className="text-center mt-10 text-sm text-[#D4C5B0]/30 font-light">
          Masz już konto?{" "}
          <Link href="/logowanie" className="text-[#B8963E] hover:underline">
            Zaloguj się
          </Link>
        </p>
      </div>
    </div>
  );
}
