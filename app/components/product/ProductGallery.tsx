"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";

interface ProductGalleryProps {
  images: string[];
  name: string;
}

export function ProductGallery({ images, name }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const hasMultiple = images.length > 1;

  function next() {
    setActiveIndex((i) => (i + 1) % images.length);
  }

  function prev() {
    setActiveIndex((i) => (i - 1 + images.length) % images.length);
  }

  return (
    <>
      <div className="space-y-3">
        {/* Main image */}
        <div
          className="relative aspect-[4/5] overflow-hidden bg-[#141416] group cursor-zoom-in"
          onClick={() => setLightboxOpen(true)}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={images[activeIndex]}
            alt={name}
            className="object-cover w-full h-full transition-all duration-500"
          />
          {/* Zoom hint */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300 flex items-center justify-center">
            <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[#1C1C1E]/70 backdrop-blur-sm rounded-full p-3">
              <ZoomIn className="h-5 w-5 text-[#D4C5B0]" strokeWidth={1.5} />
            </div>
          </div>
          {/* Navigation arrows */}
          {hasMultiple && (
            <>
              <button
                onClick={(e) => { e.stopPropagation(); prev(); }}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-[#1C1C1E]/60 backdrop-blur-sm text-[#D4C5B0]/70 hover:text-[#D4C5B0] hover:bg-[#1C1C1E]/80 transition-all opacity-0 group-hover:opacity-100 cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" strokeWidth={1.5} />
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); next(); }}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-[#1C1C1E]/60 backdrop-blur-sm text-[#D4C5B0]/70 hover:text-[#D4C5B0] hover:bg-[#1C1C1E]/80 transition-all opacity-0 group-hover:opacity-100 cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </>
          )}
          {/* Counter */}
          {hasMultiple && (
            <div className="absolute bottom-3 right-3 px-2.5 py-1 bg-[#1C1C1E]/70 backdrop-blur-sm text-[9px] uppercase tracking-widest text-[#D4C5B0]/50">
              {activeIndex + 1} / {images.length}
            </div>
          )}
        </div>

        {/* Thumbnails */}
        {hasMultiple && (
          <div className="grid grid-cols-4 gap-2">
            {images.map((img, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                className={`aspect-square overflow-hidden bg-[#141416] transition-all duration-300 cursor-pointer ${
                  i === activeIndex
                    ? "ring-1 ring-[#B8963E] opacity-100"
                    : "opacity-40 hover:opacity-70"
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img} alt="" className="object-cover w-full h-full" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            onClick={() => setLightboxOpen(false)}
            className="absolute top-6 right-6 w-12 h-12 flex items-center justify-center text-[#D4C5B0]/60 hover:text-[#D4C5B0] transition-colors cursor-pointer z-10"
          >
            <X className="h-6 w-6" strokeWidth={1.5} />
          </button>

          {hasMultiple && (
            <>
              <button
                onClick={(e) => { e.stopPropagation(); prev(); }}
                className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center text-[#D4C5B0]/50 hover:text-[#D4C5B0] transition-colors cursor-pointer z-10"
              >
                <ChevronLeft className="h-8 w-8" strokeWidth={1} />
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); next(); }}
                className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center text-[#D4C5B0]/50 hover:text-[#D4C5B0] transition-colors cursor-pointer z-10"
              >
                <ChevronRight className="h-8 w-8" strokeWidth={1} />
              </button>
            </>
          )}

          <div className="max-w-4xl max-h-[85vh] mx-4" onClick={(e) => e.stopPropagation()}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={images[activeIndex]}
              alt={name}
              className="max-w-full max-h-[85vh] object-contain"
            />
          </div>

          {/* Bottom thumbnails in lightbox */}
          {hasMultiple && (
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
              {images.map((_, i) => (
                <button
                  key={i}
                  onClick={(e) => { e.stopPropagation(); setActiveIndex(i); }}
                  className={`w-2 h-2 rounded-full transition-all cursor-pointer ${
                    i === activeIndex
                      ? "bg-[#B8963E] w-6"
                      : "bg-[#D4C5B0]/30 hover:bg-[#D4C5B0]/50"
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </>
  );
}
