"use client";

import { CheckCircle2, ShoppingBag } from "lucide-react";
import { WhatsAppIcon } from "./Icons";
import { useOrder } from "./OrderProvider";
import { site } from "@/lib/site";

export default function FloatingUI() {
  const { toast, totalBags, totalKg } = useOrder();

  return (
    <>
      <div
        aria-live="polite"
        className={`fixed left-1/2 top-24 z-[60] -translate-x-1/2 transition-all duration-300 ${
          toast ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-4 opacity-0"
        }`}
      >
        {toast && (
          <div key={toast.id} className="flex items-center gap-3 rounded-full bg-ink py-2.5 pl-3 pr-2 text-sm font-semibold text-cream shadow-2xl">
            <CheckCircle2 className="h-5 w-5 text-gold" />
            <span>{toast.text}</span>
            <a href="#orders" className="rounded-full bg-gold px-3 py-1 text-xs font-extrabold text-ink">
              View
            </a>
          </div>
        )}
      </div>

      <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
        {totalBags > 0 && (
          <a
            href="#orders"
            className="flex items-center gap-2 rounded-full bg-bark py-3 pl-4 pr-5 text-sm font-bold text-cream shadow-2xl ring-4 ring-cream transition hover:bg-bark-deep md:hidden"
          >
            <ShoppingBag className="h-4 w-4 text-gold" />
            {totalBags} bags · {totalKg.toLocaleString()} kg
          </a>
        )}
        <a
          href={`https://wa.me/${site.whatsapp}`}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat with us on WhatsApp"
          className="group relative grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_15px_35px_-10px_rgba(37,211,102,0.8)] transition hover:scale-105"
        >
          <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-25" />
          <WhatsAppIcon className="relative h-7 w-7" />
        </a>
      </div>
    </>
  );
}
