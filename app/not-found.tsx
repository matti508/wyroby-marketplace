import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#1C1C1E] flex flex-col items-center justify-center px-6 text-center">
      <p
        className="text-[10px] uppercase tracking-[0.3em] text-[#B8963E] mb-6"
        style={{ fontFamily: "'Cormorant SC', serif" }}
      >
        Błąd 404
      </p>

      <h1
        className="text-5xl md:text-7xl font-light text-[#D4C5B0] mb-4"
        style={{ fontFamily: "'Cormorant Garamond', serif" }}
      >
        Nie znaleziono
      </h1>

      <p className="text-sm text-[#D4C5B0]/50 font-light mb-12 max-w-md">
        Strona, której szukasz, nie istnieje lub została przeniesiona.
      </p>

      <Link
        href="/"
        className="px-8 py-3 border border-[#B8963E]/40 text-[#B8963E] text-[11px] uppercase tracking-[0.2em] hover:bg-[#B8963E] hover:text-[#1C1C1E] transition-all duration-300"
        style={{ fontFamily: "'Cormorant SC', serif" }}
      >
        Wróć na stronę główną
      </Link>
    </div>
  );
}
