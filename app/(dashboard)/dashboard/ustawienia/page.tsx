"use client";

import { useState } from "react";
import {
  User,
  MapPin,
  Mail,
  Phone,
  Globe,
  Camera,
  Save,
  Shield,
  CreditCard,
  Bell,
  Link as LinkIcon,
} from "lucide-react";
import { toast } from "sonner";

const tabs = [
  { key: "profil", label: "Profil", icon: User },
  { key: "powiadomienia", label: "Powiadomienia", icon: Bell },
  { key: "platnosci", label: "Płatności", icon: CreditCard },
] as const;

type Tab = (typeof tabs)[number]["key"];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<Tab>("profil");
  const [saving, setSaving] = useState(false);

  // Profile form
  const [profile, setProfile] = useState({
    name: "Jan Kowalski",
    shopName: "Stolarstwo Kowalski",
    email: "jan@kowalski-stolarstwo.pl",
    phone: "+48 601 234 567",
    bio: "Tworzę meble i akcesoria z litego drewna dębowego i orzechowego. Każdy wyrób jest unikatowy, wykonany ręcznie w mojej pracowni w Krakowie. Specjalizuję się w połączeniu tradycyjnych technik stolarskich z nowoczesnym designem.",
    city: "Kraków",
    specialty: "Drewno",
    website: "https://kowalski-stolarstwo.pl",
    instagram: "@kowalski_stolarstwo",
    nip: "123-456-78-90",
  });

  // Notification prefs
  const [notifications, setNotifications] = useState({
    newOrder: true,
    orderStatus: true,
    newMessage: true,
    weeklyReport: false,
    marketing: false,
  });

  function updateProfile(field: string, value: string) {
    setProfile((prev) => ({ ...prev, [field]: value }));
  }

  function toggleNotification(field: keyof typeof notifications) {
    setNotifications((prev) => ({ ...prev, [field]: !prev[field] }));
  }

  async function handleSave() {
    setSaving(true);
    await new Promise((r) => setTimeout(r, 1000));
    setSaving(false);
    toast.success("Ustawienia zapisane");
  }

  return (
    <div className="max-w-3xl">
      {/* Header */}
      <div className="mb-8">
        <span
          className="block text-[10px] uppercase tracking-[0.3em] text-[#B8963E] mb-1"
          style={{ fontFamily: "'Cormorant SC', serif" }}
        >
          Konto
        </span>
        <h1
          className="text-2xl md:text-3xl font-light text-[#D4C5B0]"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          Ustawienia
        </h1>
      </div>

      {/* Tab navigation */}
      <div className="flex gap-1 mb-8 border-b border-[#D4C5B0]/8">
        {tabs.map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            onClick={() => setActiveTab(key)}
            className={`flex items-center gap-2 px-4 py-3 text-[10px] uppercase tracking-[0.15em] border-b-2 transition-colors cursor-pointer ${
              activeTab === key
                ? "border-[#B8963E] text-[#B8963E]"
                : "border-transparent text-[#D4C5B0]/40 hover:text-[#D4C5B0]/70"
            }`}
            style={{ fontFamily: "'Cormorant SC', serif" }}
          >
            <Icon className="h-3.5 w-3.5" strokeWidth={1.5} />
            {label}
          </button>
        ))}
      </div>

      {/* ── Profile tab ── */}
      {activeTab === "profil" && (
        <div className="space-y-6">
          {/* Avatar section */}
          <div className="bg-[#1C1C1E] border border-[#D4C5B0]/8 rounded-sm p-6">
            <div className="flex items-center gap-6">
              <div className="relative">
                <div className="w-20 h-20 rounded-full bg-[#B8963E]/20 flex items-center justify-center text-2xl font-bold text-[#B8963E]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                  JK
                </div>
                <button className="absolute -bottom-1 -right-1 w-7 h-7 bg-[#B8963E] rounded-full flex items-center justify-center cursor-pointer hover:bg-[#c9a84c] transition-colors">
                  <Camera className="h-3.5 w-3.5 text-[#1C1C1E]" strokeWidth={2} />
                </button>
              </div>
              <div>
                <p className="text-lg text-[#D4C5B0]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                  {profile.name}
                </p>
                <p className="text-[10px] uppercase tracking-wider text-[#B8963E]" style={{ fontFamily: "'Cormorant SC', serif" }}>
                  {profile.specialty} &middot; Zweryfikowany twórca
                </p>
                <div className="flex items-center gap-1 mt-1">
                  <Shield className="h-3 w-3 text-green-400" />
                  <span className="text-[10px] text-green-400/70">Konto aktywne</span>
                </div>
              </div>
            </div>
          </div>

          {/* Personal info */}
          <div className="bg-[#1C1C1E] border border-[#D4C5B0]/8 rounded-sm p-6">
            <h2
              className="text-[11px] uppercase tracking-[0.15em] text-[#D4C5B0] mb-6"
              style={{ fontFamily: "'Cormorant SC', serif" }}
            >
              Dane osobowe
            </h2>

            <div className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] uppercase tracking-[0.2em] text-[#D4C5B0]/40 mb-2 block" style={{ fontFamily: "'Cormorant SC', serif" }}>
                    <User className="h-3 w-3 inline mr-1" /> Imię i nazwisko
                  </label>
                  <input
                    type="text"
                    value={profile.name}
                    onChange={(e) => updateProfile("name", e.target.value)}
                    className="w-full bg-transparent border border-[#D4C5B0]/15 rounded-sm px-4 py-3 text-sm text-[#D4C5B0] focus:outline-none focus:border-[#B8963E]/40 transition-colors"
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase tracking-[0.2em] text-[#D4C5B0]/40 mb-2 block" style={{ fontFamily: "'Cormorant SC', serif" }}>
                    Nazwa pracowni
                  </label>
                  <input
                    type="text"
                    value={profile.shopName}
                    onChange={(e) => updateProfile("shopName", e.target.value)}
                    className="w-full bg-transparent border border-[#D4C5B0]/15 rounded-sm px-4 py-3 text-sm text-[#D4C5B0] focus:outline-none focus:border-[#B8963E]/40 transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] uppercase tracking-[0.2em] text-[#D4C5B0]/40 mb-2 block" style={{ fontFamily: "'Cormorant SC', serif" }}>
                    <Mail className="h-3 w-3 inline mr-1" /> Email
                  </label>
                  <input
                    type="email"
                    value={profile.email}
                    onChange={(e) => updateProfile("email", e.target.value)}
                    className="w-full bg-transparent border border-[#D4C5B0]/15 rounded-sm px-4 py-3 text-sm text-[#D4C5B0] focus:outline-none focus:border-[#B8963E]/40 transition-colors"
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase tracking-[0.2em] text-[#D4C5B0]/40 mb-2 block" style={{ fontFamily: "'Cormorant SC', serif" }}>
                    <Phone className="h-3 w-3 inline mr-1" /> Telefon
                  </label>
                  <input
                    type="tel"
                    value={profile.phone}
                    onChange={(e) => updateProfile("phone", e.target.value)}
                    className="w-full bg-transparent border border-[#D4C5B0]/15 rounded-sm px-4 py-3 text-sm text-[#D4C5B0] focus:outline-none focus:border-[#B8963E]/40 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] uppercase tracking-[0.2em] text-[#D4C5B0]/40 mb-2 block" style={{ fontFamily: "'Cormorant SC', serif" }}>
                  <MapPin className="h-3 w-3 inline mr-1" /> Miasto
                </label>
                <input
                  type="text"
                  value={profile.city}
                  onChange={(e) => updateProfile("city", e.target.value)}
                  className="w-full bg-transparent border border-[#D4C5B0]/15 rounded-sm px-4 py-3 text-sm text-[#D4C5B0] focus:outline-none focus:border-[#B8963E]/40 transition-colors"
                />
              </div>

              <div>
                <label className="text-[10px] uppercase tracking-[0.2em] text-[#D4C5B0]/40 mb-2 block" style={{ fontFamily: "'Cormorant SC', serif" }}>
                  Bio / Opis pracowni
                </label>
                <textarea
                  rows={4}
                  value={profile.bio}
                  onChange={(e) => updateProfile("bio", e.target.value)}
                  className="w-full bg-transparent border border-[#D4C5B0]/15 rounded-sm px-4 py-3 text-sm text-[#D4C5B0] focus:outline-none focus:border-[#B8963E]/40 transition-colors resize-none"
                />
              </div>

              <div>
                <label className="text-[10px] uppercase tracking-[0.2em] text-[#D4C5B0]/40 mb-2 block" style={{ fontFamily: "'Cormorant SC', serif" }}>
                  NIP
                </label>
                <input
                  type="text"
                  value={profile.nip}
                  onChange={(e) => updateProfile("nip", e.target.value)}
                  className="w-full bg-transparent border border-[#D4C5B0]/15 rounded-sm px-4 py-3 text-sm text-[#D4C5B0] focus:outline-none focus:border-[#B8963E]/40 transition-colors"
                />
              </div>
            </div>
          </div>

          {/* Social links */}
          <div className="bg-[#1C1C1E] border border-[#D4C5B0]/8 rounded-sm p-6">
            <h2
              className="text-[11px] uppercase tracking-[0.15em] text-[#D4C5B0] mb-6"
              style={{ fontFamily: "'Cormorant SC', serif" }}
            >
              Linki i social media
            </h2>
            <div className="space-y-4">
              <div>
                <label className="text-[10px] uppercase tracking-[0.2em] text-[#D4C5B0]/40 mb-2 block" style={{ fontFamily: "'Cormorant SC', serif" }}>
                  <Globe className="h-3 w-3 inline mr-1" /> Strona internetowa
                </label>
                <input
                  type="url"
                  value={profile.website}
                  onChange={(e) => updateProfile("website", e.target.value)}
                  className="w-full bg-transparent border border-[#D4C5B0]/15 rounded-sm px-4 py-3 text-sm text-[#D4C5B0] focus:outline-none focus:border-[#B8963E]/40 transition-colors"
                  placeholder="https://"
                />
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-[0.2em] text-[#D4C5B0]/40 mb-2 block" style={{ fontFamily: "'Cormorant SC', serif" }}>
                  <LinkIcon className="h-3 w-3 inline mr-1" /> Instagram
                </label>
                <input
                  type="text"
                  value={profile.instagram}
                  onChange={(e) => updateProfile("instagram", e.target.value)}
                  className="w-full bg-transparent border border-[#D4C5B0]/15 rounded-sm px-4 py-3 text-sm text-[#D4C5B0] focus:outline-none focus:border-[#B8963E]/40 transition-colors"
                  placeholder="@username"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── Notifications tab ── */}
      {activeTab === "powiadomienia" && (
        <div className="bg-[#1C1C1E] border border-[#D4C5B0]/8 rounded-sm p-6">
          <h2
            className="text-[11px] uppercase tracking-[0.15em] text-[#D4C5B0] mb-6"
            style={{ fontFamily: "'Cormorant SC', serif" }}
          >
            Preferencje powiadomień
          </h2>
          <div className="space-y-1">
            {(
              [
                { key: "newOrder", label: "Nowe zamówienie", desc: "Powiadomienie email o każdym nowym zamówieniu" },
                { key: "orderStatus", label: "Zmiana statusu", desc: "Powiadomienie o zmianie statusu zamówienia" },
                { key: "newMessage", label: "Nowa wiadomość", desc: "Powiadomienie o wiadomości od klienta" },
                { key: "weeklyReport", label: "Raport tygodniowy", desc: "Podsumowanie sprzedaży co poniedziałek" },
                { key: "marketing", label: "Nowości WYROBY", desc: "Informacje o nowych funkcjach platformy" },
              ] as const
            ).map(({ key, label, desc }) => (
              <div
                key={key}
                className="flex items-center justify-between py-4 border-b border-[#D4C5B0]/5 last:border-0"
              >
                <div>
                  <p className="text-sm text-[#D4C5B0]">{label}</p>
                  <p className="text-[11px] text-[#D4C5B0]/30 mt-0.5">{desc}</p>
                </div>
                <button
                  onClick={() => toggleNotification(key)}
                  className={`relative w-10 h-5 rounded-full transition-colors cursor-pointer ${
                    notifications[key] ? "bg-[#B8963E]" : "bg-[#D4C5B0]/15"
                  }`}
                >
                  <span
                    className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform ${
                      notifications[key] ? "translate-x-5" : "translate-x-0.5"
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── Payments tab ── */}
      {activeTab === "platnosci" && (
        <div className="space-y-6">
          <div className="bg-[#1C1C1E] border border-[#D4C5B0]/8 rounded-sm p-6">
            <h2
              className="text-[11px] uppercase tracking-[0.15em] text-[#D4C5B0] mb-6"
              style={{ fontFamily: "'Cormorant SC', serif" }}
            >
              Informacje o płatnościach
            </h2>

            <div className="space-y-6">
              {/* Commission info */}
              <div className="p-4 bg-[#B8963E]/5 border border-[#B8963E]/10 rounded-sm">
                <p className="text-[10px] uppercase tracking-wider text-[#B8963E] mb-2" style={{ fontFamily: "'Cormorant SC', serif" }}>
                  Twoja prowizja
                </p>
                <p className="text-3xl font-light text-[#D4C5B0]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                  8% <span className="text-sm text-[#D4C5B0]/30">od każdej transakcji</span>
                </p>
                <p className="text-[11px] text-[#D4C5B0]/30 mt-2">
                  Prowizja naliczana automatycznie. Wypłaty realizowane co tydzień na wskazane konto.
                </p>
              </div>

              {/* Payout summary */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 border border-[#D4C5B0]/8 rounded-sm">
                  <p className="text-[9px] uppercase tracking-wider text-[#D4C5B0]/30 mb-1" style={{ fontFamily: "'Cormorant SC', serif" }}>
                    Do wypłaty
                  </p>
                  <p className="text-xl text-[#B8963E]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                    3 240 PLN
                  </p>
                </div>
                <div className="p-4 border border-[#D4C5B0]/8 rounded-sm">
                  <p className="text-[9px] uppercase tracking-wider text-[#D4C5B0]/30 mb-1" style={{ fontFamily: "'Cormorant SC', serif" }}>
                    Wypłacone (miesiąc)
                  </p>
                  <p className="text-xl text-[#D4C5B0]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                    9 210 PLN
                  </p>
                </div>
                <div className="p-4 border border-[#D4C5B0]/8 rounded-sm">
                  <p className="text-[9px] uppercase tracking-wider text-[#D4C5B0]/30 mb-1" style={{ fontFamily: "'Cormorant SC', serif" }}>
                    Następna wypłata
                  </p>
                  <p className="text-xl text-[#D4C5B0]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                    3 mar
                  </p>
                </div>
              </div>

              {/* Bank account (masked) */}
              <div>
                <label className="text-[10px] uppercase tracking-[0.2em] text-[#D4C5B0]/40 mb-2 block" style={{ fontFamily: "'Cormorant SC', serif" }}>
                  <CreditCard className="h-3 w-3 inline mr-1" /> Konto bankowe
                </label>
                <div className="flex items-center gap-3 p-4 border border-[#D4C5B0]/15 rounded-sm">
                  <span className="text-sm text-[#D4C5B0]/50 font-mono">PL •••• •••• •••• •••• •••• 4521</span>
                  <button className="ml-auto text-[10px] uppercase tracking-wider text-[#B8963E] hover:text-[#c9a84c] transition-colors cursor-pointer" style={{ fontFamily: "'Cormorant SC', serif" }}>
                    Zmień
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Save button */}
      <div className="sticky bottom-0 py-4 mt-8 bg-[#141416]/95 backdrop-blur-sm border-t border-[#D4C5B0]/8 -mx-6 lg:-mx-10 px-6 lg:px-10">
        <button
          onClick={handleSave}
          disabled={saving}
          className="flex items-center gap-2 px-6 py-3 bg-[#B8963E] text-[#1C1C1E] text-[10px] font-bold uppercase tracking-[0.15em] transition-colors hover:bg-[#c9a84c] disabled:opacity-50 cursor-pointer"
          style={{ fontFamily: "'Cormorant SC', serif" }}
        >
          {saving ? (
            <span className="animate-pulse">Zapisywanie...</span>
          ) : (
            <>
              <Save className="h-3.5 w-3.5" strokeWidth={2} />
              Zapisz zmiany
            </>
          )}
        </button>
      </div>
    </div>
  );
}
