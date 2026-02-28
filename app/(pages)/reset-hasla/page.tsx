import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Resetuj hasło — WYROBY",
  description: "Zresetuj hasło do swojego konta na WYROBY.",
};

export default function ResetPasswordPage() {
  return (
    <div className="bg-[#1C1C1E] min-h-[70vh] flex items-center justify-center px-6 py-24">
      <div className="w-full max-w-md">
        <div className="text-center mb-12">
          <span
            className="text-[10px] uppercase tracking-[0.3em] text-[#B8963E] mb-4 block"
            style={{ fontFamily: "'Cormorant SC', serif" }}
          >
            Odzyskaj dostep
          </span>
          <h1
            className="text-4xl font-light text-[#D4C5B0]"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Resetuj haslo
          </h1>
          <p className="text-sm text-[#D4C5B0]/40 font-light mt-4">
            Podaj adres email powiazany z Twoim kontem, a wysliemy Ci link do zresetowania hasla.
          </p>
        </div>

        <form className="space-y-6">
          <div>
            <label
              className="text-[10px] uppercase tracking-[0.2em] text-[#D4C5B0]/40 mb-2 block"
              style={{ fontFamily: "'Cormorant SC', serif" }}
            >
              Email
            </label>
            <input
              type="email"
              className="w-full bg-transparent border-b border-[#D4C5B0]/20 py-3 text-sm text-[#D4C5B0] placeholder-[#D4C5B0]/20 focus:outline-none focus:border-[#B8963E] transition-colors"
              placeholder="jan@example.com"
            />
          </div>

          <button
            type="submit"
            className="w-full py-4 bg-[#B8963E] text-[#1C1C1E] text-[11px] font-bold uppercase tracking-[0.2em] transition-colors hover:bg-[#c9a84c]"
            style={{ fontFamily: "'Cormorant SC', serif" }}
          >
            Wyslij link
          </button>
        </form>

        <p className="text-center mt-10 text-sm text-[#D4C5B0]/30 font-light">
          Pamietasz haslo?{" "}
          <Link href="/logowanie" className="text-[#B8963E] hover:underline">
            Zaloguj sie
          </Link>
        </p>
      </div>
    </div>
  );
}
