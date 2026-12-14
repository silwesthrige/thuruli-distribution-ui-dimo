"use client";

import { useEffect, useState } from "react";
import { Menu, ShoppingBag, X } from "lucide-react";
import Logo from "./Logo";
import { navLinks } from "@/lib/site";
import { useOrder } from "./OrderProvider";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const { totalBags } = useOrder();
  const [bump, setBump] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = navLinks.map((l) => l.href.slice(1));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!totalBags) return;
    setBump(true);
    const t = setTimeout(() => setBump(false), 400);
    return () => clearTimeout(t);
  }, [totalBags]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-cream/90 shadow-[0_8px_30px_-12px_rgba(63,34,15,0.25)] backdrop-blur-md" : "bg-cream"
      }`}
    >
      <div className={`mx-auto flex max-w-7xl items-center justify-between px-5 transition-all sm:px-8 ${scrolled ? "h-16" : "h-20"}`}>
        <a href="#top" aria-label="Thuruli Distributors home">
          <Logo className={scrolled ? "scale-90 origin-left transition-transform" : "transition-transform"} />
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`relative rounded-full px-4 py-2 text-[15px] font-semibold transition-colors ${
                active === l.href ? "bg-sand text-bark" : "text-bark/80 hover:text-bark"
              }`}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#orders"
            className="group relative inline-flex items-center gap-2 rounded-full bg-bark px-4 py-2.5 text-sm font-bold text-cream transition hover:bg-bark-deep"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">My order</span>
            <span
              className={`grid h-5 min-w-5 place-items-center rounded-full bg-gold px-1.5 text-xs font-extrabold text-ink ${bump ? "pop" : ""}`}
            >
              {totalBags}
            </span>
          </a>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full bg-sand text-bark md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div
        className={`overflow-hidden border-t border-sand-line bg-cream transition-[max-height] duration-300 md:hidden ${
          open ? "max-h-96" : "max-h-0 border-transparent"
        }`}
      >
        <nav className="flex flex-col px-5 py-3" aria-label="Mobile">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="rounded-xl px-3 py-3 text-base font-semibold text-bark hover:bg-sand"
            >
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
