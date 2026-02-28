import Link from "next/link";
import { MapPin, ArrowRight } from "lucide-react";

interface ArtisanCardProps {
  id: string;
  slug: string;
  name: string;
  city: string;
  specialty: string;
  bio: string;
  image: string;
  className?: string;
}

export function ArtisanCard({ slug, name, city, specialty, image, className }: ArtisanCardProps) {
  return (
    <Link href={`/rzemieslnicy/${slug}`} className={`group cursor-pointer block ${className ?? ""}`}>

      {/* Zdjęcie — aspect-[4/5], zoom na hover, lekko przyciemnione */}
      <div className="overflow-hidden aspect-[4/5] mb-6 relative">
        <img
          src={image}
          alt={name}
          className="object-cover object-center w-full h-full transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
        />
        {/* Subtelny złoty glow na dole przy hover */}
        <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-[#B8963E]/0 to-transparent transition-all duration-500 group-hover:via-[#B8963E]/40" />
      </div>

      {/* Tekst pod zdjęciem */}
      <p
        className="text-[10px] uppercase tracking-[0.2em] text-[#B8963E] mb-2"
        style={{ fontFamily: "'Cormorant SC', serif" }}
      >
        {specialty}
      </p>

      <h3
        className="text-xl font-light text-[#D4C5B0] mb-2 group-hover:text-white transition-colors duration-300"
        style={{ fontFamily: "'Cormorant Garamond', serif" }}
      >
        {name}
      </h3>

      <p className="flex items-center text-[10px] text-[#D4C5B0]/40 tracking-widest uppercase">
        <MapPin className="w-2.5 h-2.5 mr-1.5 shrink-0" strokeWidth={1.5} />
        {city}
      </p>

      {/* Link — pojawia się na hover */}
      <div className="overflow-hidden max-h-0 group-hover:max-h-10 transition-all duration-400 ease-in-out mt-0 group-hover:mt-4">
        <span
          className="inline-flex items-center gap-1.5 text-[9px] uppercase tracking-[0.25em] text-[#B8963E]/70 group-hover:text-[#B8963E] transition-colors duration-300"
          style={{ fontFamily: "'Cormorant SC', serif" }}
        >
          Zobacz wyroby <ArrowRight className="h-2.5 w-2.5" />
        </span>
      </div>

    </Link>
  );
}
