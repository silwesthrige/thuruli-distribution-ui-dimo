"use client";

import { useState } from "react";
import { Check, Plus, ShieldCheck } from "lucide-react";
import FlourBag from "./FlourBag";
import Reveal from "./Reveal";
import { filters, products, type Category, type Product } from "@/lib/products";
import { useOrder } from "./OrderProvider";

function AddButton({ product, size }: { product: Product; size: number }) {
  const { add } = useOrder();
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      onClick={() => {
        add(product.id, size);
        setDone(true);
        setTimeout(() => setDone(false), 1200);
      }}
      className={`inline-flex items-center gap-1.5 rounded-xl border-2 px-4 py-2.5 text-sm font-extrabold transition ${
        done
          ? "border-leaf bg-leaf text-white"
          : "border-gold bg-cream text-ink hover:-translate-y-0.5 hover:bg-gold hover:shadow-[0_8px_20px_-8px_rgba(219,163,58,0.9)]"
      }`}
      aria-label={`Add one ${size} kg bag of ${product.name} to your order`}
    >
      {done ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
      {done ? "Added" : `${size} kg bag`}
    </button>
  );
}

function ProductCard({ product, index }: { product: Product; index: number }) {
  const { lines } = useOrder();
  const inOrder = lines.filter((l) => l.productId === product.id).reduce((s, l) => s + l.qty, 0);

  return (
    <Reveal as="article" delay={(index % 3) * 80} className="h-full">
      <div className="group relative flex h-full flex-col rounded-[1.75rem] bg-sand p-5 transition duration-300 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(91,51,25,0.45)]">
        {inOrder > 0 && (
          <span className="absolute right-5 top-5 z-10 rounded-full bg-bark px-3 py-1 text-xs font-bold text-cream">
            {inOrder} in order
          </span>
        )}
        <div className="relative flex h-48 items-end justify-center gap-3 overflow-hidden rounded-2xl bg-cream px-4 pb-3 pt-6">
          <div
            className="absolute inset-x-10 bottom-0 h-24 rounded-full opacity-20 blur-2xl transition-opacity group-hover:opacity-40"
            style={{ background: product.color }}
          />
          {product.sizes.map((s, i) => (
            <FlourBag
              key={s}
              label={product.bagLabel}
              size={s}
              color={product.color}
              className={`relative h-40 w-auto transition-transform duration-500 group-hover:-translate-y-1.5 ${i === 1 ? "group-hover:rotate-2" : "group-hover:-rotate-2"}`}
            />
          ))}
        </div>

        <p className="mt-5 text-xs font-bold uppercase tracking-[0.14em] text-chili">{product.tag}</p>
        <h3 className="mt-1.5 text-2xl font-extrabold tracking-tight">{product.name}</h3>
        <p className="mt-2 leading-relaxed text-muted">{product.description}</p>

        <ul className="mt-4 space-y-1.5">
          {product.uses.map((u) => (
            <li key={u} className="flex items-start gap-2.5 text-[15px] text-ink">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: product.color }} />
              {u}
            </li>
          ))}
        </ul>
        {product.note && (
          <p className="mt-3 inline-flex items-center gap-1.5 text-sm text-muted">
            <ShieldCheck className="h-4 w-4 text-leaf" />
            {product.note}
          </p>
        )}

        <div className="mt-auto flex flex-wrap gap-2.5 pt-6">
          {product.sizes.map((s) => (
            <AddButton key={s} product={product} size={s} />
          ))}
        </div>
      </div>
    </Reveal>
  );
}

export default function Products() {
  const [filter, setFilter] = useState<"all" | Category>("all");
  const shown = filter === "all" ? products : products.filter((p) => p.categories.includes(filter));

  return (
    <section id="products" className="bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-gold-deep">The Prima range</p>
            <h2 className="mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl">Products</h2>
            <p className="mt-3 max-w-xl text-lg text-muted">Pick a size to add it to your order list. Seven flours, one dependable supplier.</p>
          </div>
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter products">
            {filters.map((f) => (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={filter === f.id}
                onClick={() => setFilter(f.id)}
                className={`rounded-full border-2 px-5 py-2.5 text-sm font-bold transition ${
                  filter === f.id ? "border-ink bg-ink text-cream" : "border-sand-line bg-cream text-ink hover:border-gold"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {shown.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
