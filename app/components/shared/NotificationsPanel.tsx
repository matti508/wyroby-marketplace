"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  Bell,
  Package,
  Heart,
  Truck,
  MessageSquare,
  Star,
  X,
} from "lucide-react";

type Notification = {
  id: string;
  type: "order" | "wishlist" | "shipping" | "message" | "review";
  title: string;
  text: string;
  time: string;
  read: boolean;
  href?: string;
};

const mockNotifications: Notification[] = [
  {
    id: "n1",
    type: "order",
    title: "Zamówienie potwierdzone",
    text: "Twoje zamówienie WYR-2026-0047 zostało przyjęte",
    time: "2 godz. temu",
    read: false,
    href: "/koszyk",
  },
  {
    id: "n2",
    type: "shipping",
    title: "Przesyłka wysłana",
    text: "Misa Dębowa 'Słoje Czasu' jest w drodze",
    time: "5 godz. temu",
    read: false,
  },
  {
    id: "n3",
    type: "wishlist",
    title: "Obniżka ceny",
    text: "Wazon 'Północny Wiatr' jest teraz 15% taniej!",
    time: "1 dzień temu",
    read: false,
    href: "/produkty/wazon-polnocny-wiatr",
  },
  {
    id: "n4",
    type: "review",
    title: "Nowa odpowiedź",
    text: "Jan Kowalski odpowiedział na Twoją recenzję",
    time: "2 dni temu",
    read: true,
  },
  {
    id: "n5",
    type: "message",
    title: "Wiadomość od rzemieślnika",
    text: "Ewa Zielińska: 'Dziękuję za zamówienie!'",
    time: "3 dni temu",
    read: true,
  },
];

const typeIcons = {
  order: Package,
  wishlist: Heart,
  shipping: Truck,
  message: MessageSquare,
  review: Star,
};

const typeColors = {
  order: "text-[#B8963E] bg-[#B8963E]/10",
  wishlist: "text-red-400 bg-red-400/10",
  shipping: "text-blue-400 bg-blue-400/10",
  message: "text-purple-400 bg-purple-400/10",
  review: "text-yellow-400 bg-yellow-400/10",
};

export function NotificationsPanel() {
  const [open, setOpen] = useState(false);
  const [notifications, setNotifications] = useState(mockNotifications);
  const panelRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    if (open) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  function markAllRead() {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }

  function dismissNotification(id: string) {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  }

  return (
    <div className="relative" ref={panelRef}>
      <button
        onClick={() => setOpen(!open)}
        className="relative p-2 hover:text-[#B8963E] transition-colors cursor-pointer"
        aria-label="Powiadomienia"
      >
        <Bell className="h-5 w-5" strokeWidth={1.5} />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#C4714A] text-[10px] font-bold text-white">
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-2 w-80 sm:w-96 bg-[#1C1C1E] border border-[#D4C5B0]/10 rounded-sm shadow-2xl z-50">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-[#D4C5B0]/8">
            <h3
              className="text-[10px] uppercase tracking-[0.15em] text-[#D4C5B0]"
              style={{ fontFamily: "'Cormorant SC', serif" }}
            >
              Powiadomienia
            </h3>
            {unreadCount > 0 && (
              <button
                onClick={markAllRead}
                className="text-[10px] text-[#B8963E] hover:text-[#c9a84c] transition-colors cursor-pointer"
                style={{ fontFamily: "'Cormorant SC', serif" }}
              >
                Oznacz jako przeczytane
              </button>
            )}
          </div>

          {/* List */}
          <div className="max-h-80 overflow-y-auto">
            {notifications.length === 0 ? (
              <div className="px-4 py-8 text-center">
                <Bell className="h-6 w-6 text-[#D4C5B0]/10 mx-auto mb-2" strokeWidth={1} />
                <p className="text-[11px] text-[#D4C5B0]/30">Brak powiadomień</p>
              </div>
            ) : (
              notifications.map((notif) => {
                const Icon = typeIcons[notif.type];
                const colorClass = typeColors[notif.type];
                const content = (
                  <div
                    className={`flex items-start gap-3 px-4 py-3 transition-colors ${
                      notif.read ? "opacity-60" : ""
                    } ${notif.href ? "hover:bg-[#D4C5B0]/3" : ""}`}
                  >
                    <div className={`w-8 h-8 rounded-sm flex items-center justify-center shrink-0 ${colorClass}`}>
                      <Icon className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-[11px] text-[#D4C5B0] font-medium">
                          {notif.title}
                          {!notif.read && (
                            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#C4714A] ml-1.5 -translate-y-0.5" />
                          )}
                        </p>
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            dismissNotification(notif.id);
                          }}
                          className="text-[#D4C5B0]/15 hover:text-[#D4C5B0]/40 transition-colors cursor-pointer shrink-0"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                      <p className="text-[10px] text-[#D4C5B0]/40 mt-0.5 truncate">{notif.text}</p>
                      <p className="text-[9px] text-[#D4C5B0]/20 mt-1">{notif.time}</p>
                    </div>
                  </div>
                );

                return notif.href ? (
                  <Link key={notif.id} href={notif.href} onClick={() => setOpen(false)}>
                    {content}
                  </Link>
                ) : (
                  <div key={notif.id}>{content}</div>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}
