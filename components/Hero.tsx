import { ArrowRight, MapPin, Truck } from "lucide-react";
import LorryScene from "./LorryScene";
import { WheatSprig } from "./Icons";
import { site } from "@/lib/site";
import { products } from "@/lib/products";

const stats = [
  { value: "7", label: "flour products" },
  { value: "10-50 kg", label: "bag sizes" },
  { value: "Prima", label: "milled in Sri Lanka" },
];

const ticker = products.map((p) => ({
  name: p.name,
  sizes: p.sizes.map((s) => `${s} kg`).join(" / "),
  color: p.color,
}));

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-bark pt-20 text-cream">
      <div className="grain pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-gold/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 h-[420px] w-[420px] rounded-full bg-chili/20 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-14 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:pb-24 lg:pt-20">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cream/15 bg-cream/5 px-4 py-1.5 text-sm font-medium text-gold-soft">
            <WheatSprig className="h-4 w-3 text-gold" />
            Authorised Prima flour distributor
          </div>
          <h1 className="text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-[4rem]">
            Prima flour, <span className="relative whitespace-nowrap text-gold">delivered
              <svg viewBox="0 0 220 14" className="absolute -bottom-2 left-0 w-full" aria-hidden>
                <path d="M3 10 Q110 0 217 8" stroke="#dba33a" strokeWidth="4" fill="none" strokeLinecap="round" />
              </svg>
            </span>{" "}
            to your bakery, shop or kitchen
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-cream/80">
            Thuruli Distributors supplies the Prima wheat flour range in 10, 25 and 50 kg bags: household flour, roti flour,
            cake flour, semolina and premium bread flours for bakeries, hotels, retailers and homes.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#orders"
              className="group inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 font-bold text-ink shadow-[0_10px_30px_-10px_rgba(219,163,58,0.8)] transition hover:-translate-y-0.5 hover:bg-gold-soft"
            >
              Place an order
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#products"
              className="inline-flex items-center gap-2 rounded-full border-2 border-cream/80 px-7 py-3 font-bold text-cream transition hover:bg-cream hover:text-bark"
            >
              See products
            </a>
          </div>

          <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-cream/10 pt-8">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="text-2xl font-extrabold text-gold sm:text-3xl">{s.value}</dd>
                <dd className="mt-1 text-sm text-cream/70">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative">
          <div className="relative aspect-[800/460] overflow-hidden rounded-[2rem] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)] ring-1 ring-cream/10">
            <LorryScene />
          </div>
          <div className="absolute -bottom-6 left-4 flex items-center gap-3 rounded-2xl bg-cream px-4 py-3 text-ink shadow-xl sm:left-8 animate-float">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-gold/20 text-gold-deep">
              <Truck className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-extrabold">Next-day delivery</p>
              <p className="text-xs text-muted">Orders confirmed by 2.00 pm</p>
            </div>
          </div>
          <div className="absolute -top-5 right-4 hidden items-center gap-2 rounded-full bg-cream px-4 py-2 text-sm font-bold text-bark shadow-xl sm:flex">
            <MapPin className="h-4 w-4 text-chili" />
            {site.address.split(",").slice(-1)[0].trim()} store
          </div>
        </div>
      </div>

      <div className="relative border-y border-cream/10 bg-bark-deep/60 py-4">
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
          {[...ticker, ...ticker, ...ticker, ...ticker].map((t, i) => (
            <a
              key={i}
              href="#products"
              className="group flex items-center gap-10 text-sm font-semibold uppercase tracking-[0.2em] text-cream/70"
            >
              <span className="flex items-center gap-3">
                <span className="h-3 w-3 rounded-sm ring-2 ring-cream/20" style={{ background: t.color }} />
                <span className="font-extrabold text-cream transition-colors group-hover:text-gold">{t.name}</span>
                <span className="text-xs text-gold-soft/80">{t.sizes}</span>
              </span>
              <WheatSprig className="h-4 w-3 text-gold" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
