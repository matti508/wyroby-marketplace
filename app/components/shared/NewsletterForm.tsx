"use client";

import { useState } from "react";
import { toast } from "sonner";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;

    setLoading(true);
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();

      if (res.ok) {
        toast.success(data.message);
        setEmail("");
      } else {
        toast.error(data.error);
      }
    } catch {
      toast.error("Wystąpił błąd. Spróbuj ponownie.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex relative max-w-sm">
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Twój adres e-mail"
        required
        className="w-full bg-transparent border-b border-[#D4C5B0]/20 py-3 text-sm text-[#D4C5B0] placeholder-[#D4C5B0]/30 focus:outline-none focus:border-[#B8963E] transition-colors"
      />
      <button
        type="submit"
        disabled={loading}
        className="absolute right-0 top-1/2 -translate-y-1/2 text-[#D4C5B0]/50 hover:text-[#B8963E] transition-colors uppercase text-[10px] tracking-widest disabled:opacity-40"
        style={{ fontFamily: "'Cormorant SC', serif" }}
      >
        {loading ? "..." : "Zapisz"}
      </button>
    </form>
  );
}
