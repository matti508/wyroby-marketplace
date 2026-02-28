"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Upload,
  X,
  Image as ImageIcon,
  Save,
  Eye,
  Plus,
  GripVertical,
} from "lucide-react";
import { toast } from "sonner";

const categories = [
  "Ceramika",
  "Drewno",
  "Biżuteria",
  "Tekstylia",
  "Żywica epoksydowa",
  "Kamień",
  "Metal",
  "Meble",
  "Inne",
];

const materialSuggestions = [
  "Drewno dębowe",
  "Drewno orzechowe",
  "Glina",
  "Porcelana",
  "Srebro 925",
  "Złoto",
  "Bursztyn bałtycki",
  "Żywica epoksydowa",
  "Len",
  "Bawełna",
  "Kamień naturalny",
  "Stal nierdzewna",
];

export default function NewProductPage() {
  const [form, setForm] = useState({
    name: "",
    description: "",
    category: "",
    price: "",
    comparePrice: "",
    stock: "",
    sku: "",
    materials: [] as string[],
    weight: "",
    dimensions: "",
    productionTime: "",
    shippingNote: "",
  });
  const [images, setImages] = useState<string[]>([]);
  const [materialInput, setMaterialInput] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [saving, setSaving] = useState(false);

  function updateField(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function addMaterial(mat: string) {
    if (mat && !form.materials.includes(mat)) {
      setForm((prev) => ({ ...prev, materials: [...prev.materials, mat] }));
    }
    setMaterialInput("");
    setShowSuggestions(false);
  }

  function removeMaterial(mat: string) {
    setForm((prev) => ({ ...prev, materials: prev.materials.filter((m) => m !== mat) }));
  }

  function handleImageUpload() {
    // Simulate image upload
    const placeholder = `/images/placeholder-${images.length + 1}.webp`;
    setImages((prev) => [...prev, placeholder]);
    toast.success("Zdjęcie dodane");
  }

  function removeImage(idx: number) {
    setImages((prev) => prev.filter((_, i) => i !== idx));
  }

  async function handleSubmit(status: "active" | "draft") {
    if (!form.name || !form.category || !form.price) {
      toast.error("Wypełnij wymagane pola: nazwa, kategoria i cena");
      return;
    }
    setSaving(true);
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1200));
    setSaving(false);
    toast.success(status === "active" ? "Produkt opublikowany!" : "Szkic zapisany");
  }

  const filteredSuggestions = materialSuggestions.filter(
    (s) =>
      s.toLowerCase().includes(materialInput.toLowerCase()) &&
      !form.materials.includes(s)
  );

  return (
    <div className="max-w-4xl">
      {/* Back + title */}
      <div className="flex items-center gap-4 mb-8">
        <Link
          href="/dashboard/produkty"
          className="p-2 text-[#D4C5B0]/30 hover:text-[#D4C5B0] transition-colors"
        >
          <ArrowLeft className="h-5 w-5" strokeWidth={1.5} />
        </Link>
        <div>
          <span
            className="block text-[10px] uppercase tracking-[0.3em] text-[#B8963E] mb-1"
            style={{ fontFamily: "'Cormorant SC', serif" }}
          >
            Nowy produkt
          </span>
          <h1
            className="text-2xl font-light text-[#D4C5B0]"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Dodaj wyrób
          </h1>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main form — 2 cols */}
        <div className="lg:col-span-2 space-y-6">
          {/* Basic info card */}
          <div className="bg-[#1C1C1E] border border-[#D4C5B0]/8 rounded-sm p-6">
            <h2
              className="text-[11px] uppercase tracking-[0.15em] text-[#D4C5B0] mb-6"
              style={{ fontFamily: "'Cormorant SC', serif" }}
            >
              Informacje podstawowe
            </h2>

            <div className="space-y-5">
              {/* Name */}
              <div>
                <label className="text-[10px] uppercase tracking-[0.2em] text-[#D4C5B0]/40 mb-2 block" style={{ fontFamily: "'Cormorant SC', serif" }}>
                  Nazwa produktu *
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => updateField("name", e.target.value)}
                  className="w-full bg-transparent border border-[#D4C5B0]/15 rounded-sm px-4 py-3 text-sm text-[#D4C5B0] placeholder-[#D4C5B0]/20 focus:outline-none focus:border-[#B8963E]/40 transition-colors"
                  placeholder="np. Misa ceramiczna Wabi"
                />
              </div>

              {/* Description */}
              <div>
                <label className="text-[10px] uppercase tracking-[0.2em] text-[#D4C5B0]/40 mb-2 block" style={{ fontFamily: "'Cormorant SC', serif" }}>
                  Opis
                </label>
                <textarea
                  rows={5}
                  value={form.description}
                  onChange={(e) => updateField("description", e.target.value)}
                  className="w-full bg-transparent border border-[#D4C5B0]/15 rounded-sm px-4 py-3 text-sm text-[#D4C5B0] placeholder-[#D4C5B0]/20 focus:outline-none focus:border-[#B8963E]/40 transition-colors resize-none"
                  placeholder="Opowiedz o swoim wyrobie — materiały, inspiracja, zastosowanie..."
                />
              </div>

              {/* Category */}
              <div>
                <label className="text-[10px] uppercase tracking-[0.2em] text-[#D4C5B0]/40 mb-2 block" style={{ fontFamily: "'Cormorant SC', serif" }}>
                  Kategoria *
                </label>
                <select
                  value={form.category}
                  onChange={(e) => updateField("category", e.target.value)}
                  className="w-full bg-[#1C1C1E] border border-[#D4C5B0]/15 rounded-sm px-4 py-3 text-sm text-[#D4C5B0]/60 focus:outline-none focus:border-[#B8963E]/40 transition-colors"
                >
                  <option value="">Wybierz kategorię</option>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Images card */}
          <div className="bg-[#1C1C1E] border border-[#D4C5B0]/8 rounded-sm p-6">
            <h2
              className="text-[11px] uppercase tracking-[0.15em] text-[#D4C5B0] mb-6"
              style={{ fontFamily: "'Cormorant SC', serif" }}
            >
              Zdjęcia produktu
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {images.map((img, i) => (
                <div key={i} className="relative aspect-square bg-[#141416] rounded-sm overflow-hidden group">
                  <div className="w-full h-full flex items-center justify-center">
                    <ImageIcon className="h-8 w-8 text-[#D4C5B0]/10" strokeWidth={1} />
                  </div>
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    <button className="p-1.5 bg-white/10 rounded-sm cursor-pointer">
                      <GripVertical className="h-3.5 w-3.5 text-white" />
                    </button>
                    <button
                      onClick={() => removeImage(i)}
                      className="p-1.5 bg-red-500/20 rounded-sm cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5 text-red-400" />
                    </button>
                  </div>
                  {i === 0 && (
                    <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 bg-[#B8963E] text-[#1C1C1E] text-[8px] uppercase tracking-wider font-bold rounded-sm">
                      Główne
                    </span>
                  )}
                </div>
              ))}

              {/* Upload button */}
              <button
                onClick={handleImageUpload}
                className="aspect-square border-2 border-dashed border-[#D4C5B0]/10 rounded-sm flex flex-col items-center justify-center gap-2 hover:border-[#B8963E]/30 hover:bg-[#B8963E]/5 transition-colors cursor-pointer"
              >
                <Upload className="h-5 w-5 text-[#D4C5B0]/20" strokeWidth={1.5} />
                <span className="text-[9px] uppercase tracking-wider text-[#D4C5B0]/20" style={{ fontFamily: "'Cormorant SC', serif" }}>
                  Dodaj
                </span>
              </button>
            </div>
            <p className="text-[10px] text-[#D4C5B0]/20 mt-3">
              Zalecane: 1200&times;1500px, format WebP lub JPG. Maksymalnie 8 zdjęć.
            </p>
          </div>

          {/* Materials card */}
          <div className="bg-[#1C1C1E] border border-[#D4C5B0]/8 rounded-sm p-6">
            <h2
              className="text-[11px] uppercase tracking-[0.15em] text-[#D4C5B0] mb-6"
              style={{ fontFamily: "'Cormorant SC', serif" }}
            >
              Materiały i szczegóły
            </h2>

            <div className="space-y-5">
              {/* Materials tags */}
              <div>
                <label className="text-[10px] uppercase tracking-[0.2em] text-[#D4C5B0]/40 mb-2 block" style={{ fontFamily: "'Cormorant SC', serif" }}>
                  Materiały
                </label>
                <div className="flex flex-wrap gap-2 mb-2">
                  {form.materials.map((mat) => (
                    <span
                      key={mat}
                      className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#B8963E]/10 text-[#B8963E] text-[10px] uppercase tracking-wider rounded-sm"
                      style={{ fontFamily: "'Cormorant SC', serif" }}
                    >
                      {mat}
                      <button onClick={() => removeMaterial(mat)} className="cursor-pointer ml-1 hover:text-[#c9a84c]">
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  ))}
                </div>
                <div className="relative">
                  <input
                    type="text"
                    value={materialInput}
                    onChange={(e) => {
                      setMaterialInput(e.target.value);
                      setShowSuggestions(true);
                    }}
                    onFocus={() => setShowSuggestions(true)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addMaterial(materialInput.trim());
                      }
                    }}
                    className="w-full bg-transparent border border-[#D4C5B0]/15 rounded-sm px-4 py-3 text-sm text-[#D4C5B0] placeholder-[#D4C5B0]/20 focus:outline-none focus:border-[#B8963E]/40 transition-colors"
                    placeholder="Wpisz materiał i naciśnij Enter..."
                  />
                  {showSuggestions && materialInput && filteredSuggestions.length > 0 && (
                    <div className="absolute left-0 right-0 top-full mt-1 bg-[#242426] border border-[#D4C5B0]/10 rounded-sm shadow-lg z-10 max-h-40 overflow-y-auto py-1">
                      {filteredSuggestions.slice(0, 5).map((s) => (
                        <button
                          key={s}
                          onClick={() => addMaterial(s)}
                          className="w-full text-left px-3 py-2 text-sm text-[#D4C5B0]/60 hover:text-[#D4C5B0] hover:bg-[#D4C5B0]/5 transition-colors cursor-pointer"
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Dimensions row */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] uppercase tracking-[0.2em] text-[#D4C5B0]/40 mb-2 block" style={{ fontFamily: "'Cormorant SC', serif" }}>
                    Wymiary
                  </label>
                  <input
                    type="text"
                    value={form.dimensions}
                    onChange={(e) => updateField("dimensions", e.target.value)}
                    className="w-full bg-transparent border border-[#D4C5B0]/15 rounded-sm px-4 py-3 text-sm text-[#D4C5B0] placeholder-[#D4C5B0]/20 focus:outline-none focus:border-[#B8963E]/40 transition-colors"
                    placeholder="np. 30 × 20 × 10 cm"
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase tracking-[0.2em] text-[#D4C5B0]/40 mb-2 block" style={{ fontFamily: "'Cormorant SC', serif" }}>
                    Waga
                  </label>
                  <input
                    type="text"
                    value={form.weight}
                    onChange={(e) => updateField("weight", e.target.value)}
                    className="w-full bg-transparent border border-[#D4C5B0]/15 rounded-sm px-4 py-3 text-sm text-[#D4C5B0] placeholder-[#D4C5B0]/20 focus:outline-none focus:border-[#B8963E]/40 transition-colors"
                    placeholder="np. 1.2 kg"
                  />
                </div>
              </div>

              {/* Production time */}
              <div>
                <label className="text-[10px] uppercase tracking-[0.2em] text-[#D4C5B0]/40 mb-2 block" style={{ fontFamily: "'Cormorant SC', serif" }}>
                  Czas realizacji
                </label>
                <input
                  type="text"
                  value={form.productionTime}
                  onChange={(e) => updateField("productionTime", e.target.value)}
                  className="w-full bg-transparent border border-[#D4C5B0]/15 rounded-sm px-4 py-3 text-sm text-[#D4C5B0] placeholder-[#D4C5B0]/20 focus:outline-none focus:border-[#B8963E]/40 transition-colors"
                  placeholder="np. 3-5 dni roboczych"
                />
              </div>

              {/* Shipping note */}
              <div>
                <label className="text-[10px] uppercase tracking-[0.2em] text-[#D4C5B0]/40 mb-2 block" style={{ fontFamily: "'Cormorant SC', serif" }}>
                  Uwagi o wysyłce
                </label>
                <textarea
                  rows={2}
                  value={form.shippingNote}
                  onChange={(e) => updateField("shippingNote", e.target.value)}
                  className="w-full bg-transparent border border-[#D4C5B0]/15 rounded-sm px-4 py-3 text-sm text-[#D4C5B0] placeholder-[#D4C5B0]/20 focus:outline-none focus:border-[#B8963E]/40 transition-colors resize-none"
                  placeholder="np. Produkt pakowany w specjalne opakowanie ochronne..."
                />
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar — 1 col */}
        <div className="space-y-6">
          {/* Pricing card */}
          <div className="bg-[#1C1C1E] border border-[#D4C5B0]/8 rounded-sm p-6">
            <h2
              className="text-[11px] uppercase tracking-[0.15em] text-[#D4C5B0] mb-6"
              style={{ fontFamily: "'Cormorant SC', serif" }}
            >
              Cena i dostępność
            </h2>
            <div className="space-y-5">
              <div>
                <label className="text-[10px] uppercase tracking-[0.2em] text-[#D4C5B0]/40 mb-2 block" style={{ fontFamily: "'Cormorant SC', serif" }}>
                  Cena (PLN) *
                </label>
                <input
                  type="number"
                  value={form.price}
                  onChange={(e) => updateField("price", e.target.value)}
                  className="w-full bg-transparent border border-[#D4C5B0]/15 rounded-sm px-4 py-3 text-sm text-[#D4C5B0] placeholder-[#D4C5B0]/20 focus:outline-none focus:border-[#B8963E]/40 transition-colors"
                  placeholder="0.00"
                  min="0"
                  step="0.01"
                />
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-[0.2em] text-[#D4C5B0]/40 mb-2 block" style={{ fontFamily: "'Cormorant SC', serif" }}>
                  Cena przed rabatem
                </label>
                <input
                  type="number"
                  value={form.comparePrice}
                  onChange={(e) => updateField("comparePrice", e.target.value)}
                  className="w-full bg-transparent border border-[#D4C5B0]/15 rounded-sm px-4 py-3 text-sm text-[#D4C5B0] placeholder-[#D4C5B0]/20 focus:outline-none focus:border-[#B8963E]/40 transition-colors"
                  placeholder="Opcjonalne"
                  min="0"
                  step="0.01"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] uppercase tracking-[0.2em] text-[#D4C5B0]/40 mb-2 block" style={{ fontFamily: "'Cormorant SC', serif" }}>
                    Stan magazynowy
                  </label>
                  <input
                    type="number"
                    value={form.stock}
                    onChange={(e) => updateField("stock", e.target.value)}
                    className="w-full bg-transparent border border-[#D4C5B0]/15 rounded-sm px-4 py-3 text-sm text-[#D4C5B0] placeholder-[#D4C5B0]/20 focus:outline-none focus:border-[#B8963E]/40 transition-colors"
                    placeholder="0"
                    min="0"
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase tracking-[0.2em] text-[#D4C5B0]/40 mb-2 block" style={{ fontFamily: "'Cormorant SC', serif" }}>
                    SKU
                  </label>
                  <input
                    type="text"
                    value={form.sku}
                    onChange={(e) => updateField("sku", e.target.value)}
                    className="w-full bg-transparent border border-[#D4C5B0]/15 rounded-sm px-4 py-3 text-sm text-[#D4C5B0] placeholder-[#D4C5B0]/20 focus:outline-none focus:border-[#B8963E]/40 transition-colors"
                    placeholder="Opcjonalne"
                  />
                </div>
              </div>
              {form.price && (
                <div className="pt-3 border-t border-[#D4C5B0]/8">
                  <div className="flex justify-between text-[10px] text-[#D4C5B0]/30 mb-1">
                    <span>Prowizja platformy (8%)</span>
                    <span>{(Number(form.price) * 0.08).toFixed(2)} PLN</span>
                  </div>
                  <div className="flex justify-between text-sm text-[#D4C5B0]">
                    <span style={{ fontFamily: "'Cormorant SC', serif" }} className="text-[10px] uppercase tracking-wider">
                      Twój przychód
                    </span>
                    <span className="text-[#B8963E]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                      {(Number(form.price) * 0.92).toFixed(2)} PLN
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Action buttons */}
          <div className="bg-[#1C1C1E] border border-[#D4C5B0]/8 rounded-sm p-6 space-y-3">
            <button
              onClick={() => handleSubmit("active")}
              disabled={saving}
              className="w-full flex items-center justify-center gap-2 py-3.5 bg-[#B8963E] text-[#1C1C1E] text-[10px] font-bold uppercase tracking-[0.15em] transition-colors hover:bg-[#c9a84c] disabled:opacity-50 cursor-pointer"
              style={{ fontFamily: "'Cormorant SC', serif" }}
            >
              {saving ? (
                <span className="animate-pulse">Zapisywanie...</span>
              ) : (
                <>
                  <Eye className="h-3.5 w-3.5" strokeWidth={2} />
                  Opublikuj produkt
                </>
              )}
            </button>
            <button
              onClick={() => handleSubmit("draft")}
              disabled={saving}
              className="w-full flex items-center justify-center gap-2 py-3.5 border border-[#D4C5B0]/15 text-[#D4C5B0]/50 text-[10px] uppercase tracking-[0.15em] transition-colors hover:text-[#D4C5B0] hover:border-[#D4C5B0]/30 disabled:opacity-50 cursor-pointer"
              style={{ fontFamily: "'Cormorant SC', serif" }}
            >
              <Save className="h-3.5 w-3.5" strokeWidth={1.5} />
              Zapisz jako szkic
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
