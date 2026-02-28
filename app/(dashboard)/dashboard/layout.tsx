"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Settings,
  ArrowLeft,
  BarChart3,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";
import { Toaster } from "sonner";

const sidebarNav = [
  { label: "Przegląd", href: "/dashboard", icon: LayoutDashboard },
  { label: "Produkty", href: "/dashboard/produkty", icon: Package },
  { label: "Zamówienia", href: "/dashboard/zamowienia", icon: ShoppingCart },
  { label: "Statystyki", href: "/dashboard/statystyki", icon: BarChart3 },
  { label: "Ustawienia", href: "/dashboard/ustawienia", icon: Settings },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#141416] flex">
      {/* Sidebar — desktop */}
      <aside className="hidden lg:flex lg:w-64 flex-col fixed inset-y-0 left-0 bg-[#1C1C1E] border-r border-[#D4C5B0]/10 z-40">
        {/* Logo */}
        <div className="h-20 flex items-center px-6 border-b border-[#D4C5B0]/10">
          <Link href="/" className="flex items-center gap-2">
            <div className="relative h-8 w-8 overflow-hidden rounded-full">
              <Image src="/wyroby-logo.png" alt="WYROBY" fill className="object-cover" sizes="32px" />
            </div>
            <span
              className="text-lg font-bold tracking-tight text-[#B8963E]"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              WYROBY
            </span>
          </Link>
          <span
            className="ml-auto text-[8px] uppercase tracking-wider text-[#D4C5B0]/30 px-2 py-0.5 border border-[#D4C5B0]/10 rounded"
            style={{ fontFamily: "'Cormorant SC', serif" }}
          >
            Seller
          </span>
        </div>

        {/* Nav links */}
        <nav className="flex-1 px-3 py-6 space-y-1">
          {sidebarNav.map(({ label, href, icon: Icon }) => {
            const isActive = pathname === href || (href !== "/dashboard" && pathname.startsWith(href));
            return (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-3 px-4 py-3 text-[11px] uppercase tracking-[0.15em] rounded transition-colors ${
                  isActive
                    ? "bg-[#B8963E]/10 text-[#B8963E]"
                    : "text-[#D4C5B0]/50 hover:text-[#D4C5B0] hover:bg-[#D4C5B0]/5"
                }`}
                style={{ fontFamily: "'Cormorant SC', serif" }}
              >
                <Icon className="h-4 w-4" strokeWidth={1.5} />
                {label}
              </Link>
            );
          })}
        </nav>

        {/* Bottom link */}
        <div className="px-3 py-4 border-t border-[#D4C5B0]/10">
          <Link
            href="/"
            className="flex items-center gap-3 px-4 py-3 text-[11px] uppercase tracking-[0.15em] text-[#D4C5B0]/30 hover:text-[#D4C5B0]/60 transition-colors"
            style={{ fontFamily: "'Cormorant SC', serif" }}
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
            Wróć do sklepu
          </Link>
        </div>
      </aside>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/60" onClick={() => setSidebarOpen(false)} />
          <aside className="relative w-64 h-full bg-[#1C1C1E] border-r border-[#D4C5B0]/10 flex flex-col">
            <div className="h-16 flex items-center justify-between px-6 border-b border-[#D4C5B0]/10">
              <span className="text-lg font-bold text-[#B8963E]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                WYROBY
              </span>
              <button onClick={() => setSidebarOpen(false)} className="text-[#D4C5B0]/50 cursor-pointer">
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex-1 px-3 py-6 space-y-1">
              {sidebarNav.map(({ label, href, icon: Icon }) => {
                const isActive = pathname === href || (href !== "/dashboard" && pathname.startsWith(href));
                return (
                  <Link
                    key={href}
                    href={href}
                    onClick={() => setSidebarOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 text-[11px] uppercase tracking-[0.15em] rounded transition-colors ${
                      isActive
                        ? "bg-[#B8963E]/10 text-[#B8963E]"
                        : "text-[#D4C5B0]/50 hover:text-[#D4C5B0] hover:bg-[#D4C5B0]/5"
                    }`}
                    style={{ fontFamily: "'Cormorant SC', serif" }}
                  >
                    <Icon className="h-4 w-4" strokeWidth={1.5} />
                    {label}
                  </Link>
                );
              })}
            </nav>
            <div className="px-3 py-4 border-t border-[#D4C5B0]/10">
              <Link href="/" className="flex items-center gap-3 px-4 py-3 text-[11px] uppercase tracking-[0.15em] text-[#D4C5B0]/30 hover:text-[#D4C5B0]/60 transition-colors" style={{ fontFamily: "'Cormorant SC', serif" }}>
                <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
                Wróć do sklepu
              </Link>
            </div>
          </aside>
        </div>
      )}

      {/* Main content */}
      <div className="flex-1 lg:ml-64">
        {/* Top bar */}
        <header className="sticky top-0 z-30 h-16 lg:h-20 bg-[#141416]/95 backdrop-blur-sm border-b border-[#D4C5B0]/10 flex items-center px-6">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden mr-4 text-[#D4C5B0]/50 hover:text-[#D4C5B0] cursor-pointer"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div className="flex items-center gap-3 ml-auto">
            <div className="text-right">
              <p className="text-[11px] text-[#D4C5B0]/70 font-medium">Jan Kowalski</p>
              <p className="text-[9px] uppercase tracking-wider text-[#B8963E]" style={{ fontFamily: "'Cormorant SC', serif" }}>
                Stolarstwo
              </p>
            </div>
            <div className="w-9 h-9 rounded-full bg-[#B8963E]/20 flex items-center justify-center text-[11px] font-bold text-[#B8963E]">
              JK
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="p-6 lg:p-10">
          {children}
        </main>
      </div>
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: "#1C1C1E",
            border: "1px solid rgba(184,150,62,0.2)",
            color: "#D4C5B0",
          },
        }}
      />
    </div>
  );
}
