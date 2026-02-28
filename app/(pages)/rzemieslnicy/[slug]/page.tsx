import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, ArrowLeft, Award, Package, Mail, MessageCircle } from "lucide-react";
import { artisans, getArtisanBySlug, getProductsByArtisan } from "../../../lib/mock-data";

export async function generateStaticParams() {
  return artisans.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const artisan = getArtisanBySlug(slug);
  if (!artisan) return { title: "Nie znaleziono — WYROBY" };
  return {
    title: `${artisan.name} — ${artisan.specialty} — WYROBY`,
    description: artisan.longBio,
  };
}

export default async function ArtisanProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const artisan = getArtisanBySlug(slug);
  if (!artisan) notFound();

  const artisanProducts = getProductsByArtisan(artisan.slug);

  return (
    <div className="bg-[#1C1C1E] min-h-screen">
      {/* Hero banner */}
      <div className="relative h-[40vh] md:h-[50vh] overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={artisan.workshopImage}
          alt={`Warsztat ${artisan.name}`}
          className="object-cover w-full h-full opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C1E] via-[#1C1C1E]/50 to-transparent" />

        {/* Back link */}
        <div className="absolute top-6 left-6">
          <Link
            href="/rzemieslnicy"
            className="flex items-center gap-1 text-[10px] uppercase tracking-widest text-[#D4C5B0]/50 hover:text-[#B8963E] transition-colors"
            style={{ fontFamily: "'Cormorant SC', serif" }}
          >
            <ArrowLeft className="h-3 w-3" /> Rzemieślnicy
          </Link>
        </div>

        {/* Profile info overlay */}
        <div className="absolute bottom-0 left-0 right-0 container mx-auto px-6 pb-12">
          <div className="flex items-center gap-2 mb-3">
            <Award className="h-4 w-4 text-[#B8963E]" strokeWidth={1.5} />
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#B8963E]" style={{ fontFamily: "'Cormorant SC', serif" }}>
              {artisan.specialty}
            </span>
          </div>
          <h1
            className="text-4xl md:text-5xl font-light text-[#D4C5B0] mb-3"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            {artisan.name}
          </h1>
          <div className="flex items-center gap-6">
            <p className="flex items-center text-[10px] text-[#D4C5B0]/40 tracking-widest uppercase">
              <MapPin className="w-3 h-3 mr-1.5" strokeWidth={1.5} />
              {artisan.city}
            </p>
            <p className="flex items-center text-[10px] text-[#D4C5B0]/40 tracking-widest uppercase">
              <Package className="w-3 h-3 mr-1.5" strokeWidth={1.5} />
              {artisanProducts.length} {artisanProducts.length === 1 ? "wyrób" : "wyrobów"}
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 py-16 md:py-24">
        {/* Two column: bio + contact */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 mb-20">
          {/* Bio */}
          <div className="lg:col-span-2">
            <h2
              className="text-2xl text-[#D4C5B0] mb-6"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              O twórcy
            </h2>
            <p className="text-sm text-[#D4C5B0]/50 font-light leading-relaxed mb-6">
              {artisan.longBio}
            </p>
            <blockquote className="border-l-2 border-[#B8963E]/30 pl-6 py-2">
              <p
                className="text-lg text-[#D4C5B0]/40 italic"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                &ldquo;{artisan.bio}&rdquo;
              </p>
            </blockquote>
          </div>

          {/* Contact card */}
          <div className="lg:col-span-1">
            <div className="bg-[#141416] p-8 sticky top-8">
              <h3
                className="text-[11px] uppercase tracking-[0.2em] text-[#D4C5B0]/50 mb-6"
                style={{ fontFamily: "'Cormorant SC', serif" }}
              >
                Kontakt
              </h3>
              <div className="space-y-4">
                <button
                  className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-[#B8963E] text-[#1C1C1E] text-[10px] font-bold uppercase tracking-[0.2em] transition-colors hover:bg-[#c9a84c] cursor-pointer"
                  style={{ fontFamily: "'Cormorant SC', serif" }}
                >
                  <Mail className="h-3.5 w-3.5" strokeWidth={1.5} />
                  Napisz wiadomość
                </button>
                <button
                  className="w-full flex items-center justify-center gap-2 px-6 py-3.5 border border-[#D4C5B0]/20 text-[#D4C5B0]/60 text-[10px] uppercase tracking-[0.2em] transition-colors hover:border-[#B8963E]/40 hover:text-[#D4C5B0] cursor-pointer"
                  style={{ fontFamily: "'Cormorant SC', serif" }}
                >
                  <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.5} />
                  Zapytaj o produkt
                </button>
              </div>

              <div className="mt-8 pt-6 border-t border-[#D4C5B0]/10 space-y-3">
                <div className="flex justify-between text-[10px] uppercase tracking-wider">
                  <span className="text-[#D4C5B0]/30">Lokalizacja</span>
                  <span className="text-[#D4C5B0]/50">{artisan.city}</span>
                </div>
                <div className="flex justify-between text-[10px] uppercase tracking-wider">
                  <span className="text-[#D4C5B0]/30">Specjalizacja</span>
                  <span className="text-[#D4C5B0]/50">{artisan.specialty}</span>
                </div>
                <div className="flex justify-between text-[10px] uppercase tracking-wider">
                  <span className="text-[#D4C5B0]/30">Wyroby</span>
                  <span className="text-[#D4C5B0]/50">{artisanProducts.length}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Products */}
        {artisanProducts.length > 0 && (
          <div className="border-t border-[#B8963E]/10 pt-16">
            <div className="flex items-end justify-between mb-10">
              <h2
                className="text-2xl text-[#D4C5B0]"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                Wyroby
              </h2>
              <span
                className="text-[10px] uppercase tracking-widest text-[#D4C5B0]/30"
                style={{ fontFamily: "'Cormorant SC', serif" }}
              >
                {artisanProducts.length} {artisanProducts.length === 1 ? "wyrób" : "wyrobów"}
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {artisanProducts.map((p) => (
                <Link key={p.id} href={`/produkty/${p.slug}`} className="group">
                  <div className="overflow-hidden aspect-[4/5] mb-4 bg-[#141416]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={p.image}
                      alt={p.name}
                      className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                    />
                  </div>
                  <h3
                    className="text-base text-[#D4C5B0] group-hover:text-white transition-colors"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    {p.name}
                  </h3>
                  <p className="text-sm text-[#B8963E] mt-1">{p.price.toLocaleString("pl-PL")} PLN</p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
