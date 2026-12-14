"use client";

import { useMemo, useState } from "react";
import { Check, Copy, Mail, Minus, PackageOpen, Plus, Scale, Trash2 } from "lucide-react";
import Reveal from "./Reveal";
import { WhatsAppIcon } from "./Icons";
import { useOrder } from "./OrderProvider";
import { productById, products } from "@/lib/products";
import { site } from "@/lib/site";

type Details = { name: string; phone: string; address: string; date: string; notes: string };

function formatDate(d: string) {
  if (!d) return "Any";
  const [y, m, day] = d.split("-");
  return `${day}/${m}/${y}`;
}

export default function Orders() {
  const { lines, add, setQty, remove, clear, totalBags, totalKg } = useOrder();
  const [pick, setPick] = useState({ productId: products[0].id, size: products[0].sizes[0], qty: 10 });
  const [details, setDetails] = useState<Details>({ name: "", phone: "", address: "", date: "", notes: "" });
  const [copied, setCopied] = useState(false);

  const pickProduct = productById(pick.productId)!;

  const message = useMemo(() => {
    const items = lines.length
      ? lines.map((l) => `- ${productById(l.productId)?.name} ${l.size} kg x ${l.qty} bags`).join("\n")
      : "- (no items yet)";
    return [
      "Hello Thuruli Distributors, I would like to order:",
      "",
      items,
      "",
      `Total: ${totalBags} bags, ${totalKg.toLocaleString()} kg`,
      "",
      `Name: ${details.name}`,
      `Phone: ${details.phone}`,
      `Address: ${details.address}`,
      `Preferred date: ${formatDate(details.date)}`,
      details.notes ? `Notes: ${details.notes}` : "",
    ]
      .filter((l, i, arr) => !(l === "" && i === arr.length - 1))
      .join("\n");
  }, [lines, totalBags, totalKg, details]);

  const ready = lines.length > 0 && details.name.trim() && details.phone.trim();

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };

  const field = (k: keyof Details) => ({
    value: details[k],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setDetails((d) => ({ ...d, [k]: e.target.value })),
  });

  return (
    <section id="orders" className="relative bg-sand py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-gold-deep">Order in three steps</p>
          <h2 className="mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl">Orders</h2>
          <p className="mt-3 text-lg leading-relaxed text-muted">
            Build your order list, add your details and send it to us on WhatsApp or by email. We call back to confirm the
            current price, payment and delivery date before anything is loaded.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.25fr_1fr]">
          <div className="space-y-6">
            {/* Step 1 */}
            <Reveal className="rounded-[1.75rem] bg-cream p-6 shadow-[0_20px_50px_-35px_rgba(91,51,25,0.5)] sm:p-8">
              <StepTitle n={1} title="Your order list" />
              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-[1fr_120px_110px_auto] sm:items-end">
                <label className="col-span-2 sm:col-span-1">
                  <span className="mb-1.5 block text-sm font-bold">Product</span>
                  <select
                    className="field"
                    value={pick.productId}
                    onChange={(e) => {
                      const p = productById(e.target.value)!;
                      setPick((s) => ({ ...s, productId: p.id, size: p.sizes[0] }));
                    }}
                  >
                    {products.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  <span className="mb-1.5 block text-sm font-bold">Bag</span>
                  <select className="field" value={pick.size} onChange={(e) => setPick((s) => ({ ...s, size: Number(e.target.value) }))}>
                    {pickProduct.sizes.map((s) => (
                      <option key={s} value={s}>
                        {s} kg
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  <span className="mb-1.5 block text-sm font-bold">Bags</span>
                  <input
                    className="field"
                    type="number"
                    min={1}
                    value={pick.qty}
                    onChange={(e) => setPick((s) => ({ ...s, qty: Math.max(1, Number(e.target.value) || 1) }))}
                  />
                </label>
                <button
                  type="button"
                  onClick={() => add(pick.productId, pick.size, pick.qty)}
                  className="col-span-2 inline-flex h-[50px] items-center justify-center gap-2 rounded-full bg-gold px-6 font-extrabold text-ink transition hover:bg-gold-deep hover:text-cream sm:col-span-1"
                >
                  <Plus className="h-4 w-4" /> Add
                </button>
              </div>

              <div className="mt-6">
                {lines.length === 0 ? (
                  <div className="flex flex-col items-center rounded-2xl border-2 border-dashed border-sand-line px-6 py-10 text-center">
                    <PackageOpen className="h-10 w-10 text-gold" />
                    <p className="mt-3 font-bold">Your order list is empty</p>
                    <p className="mt-1 text-sm text-muted">
                      Add bags above or tap a size on any product in the{" "}
                      <a href="#products" className="font-semibold text-bark underline underline-offset-4">
                        product list
                      </a>
                      .
                    </p>
                  </div>
                ) : (
                  <ul className="divide-y divide-sand-line">
                    {lines.map((l) => {
                      const p = productById(l.productId)!;
                      return (
                        <li key={`${l.productId}-${l.size}`} className="flex items-center gap-4 py-4">
                          <span className="h-10 w-3 shrink-0 rounded-full" style={{ background: p.color }} />
                          <div className="min-w-0 flex-1">
                            <p className="font-extrabold">{p.name}</p>
                            <p className="text-sm text-muted">
                              {l.size} kg bag · {(l.size * l.qty).toLocaleString()} kg
                            </p>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <QtyBtn label="Remove one bag" onClick={() => setQty(l.productId, l.size, l.qty - 1)}>
                              <Minus className="h-4 w-4" />
                            </QtyBtn>
                            <input
                              aria-label={`${p.name} ${l.size} kg bags`}
                              className="w-14 rounded-lg bg-transparent text-center font-extrabold focus:outline-none focus:ring-2 focus:ring-gold"
                              type="number"
                              min={0}
                              value={l.qty}
                              onChange={(e) => setQty(l.productId, l.size, Number(e.target.value) || 0)}
                            />
                            <QtyBtn label="Add one bag" onClick={() => setQty(l.productId, l.size, l.qty + 1)}>
                              <Plus className="h-4 w-4" />
                            </QtyBtn>
                            <button
                              type="button"
                              onClick={() => remove(l.productId, l.size)}
                              className="ml-1 grid h-9 w-9 place-items-center rounded-lg text-muted transition hover:bg-chili/10 hover:text-chili"
                              aria-label={`Remove ${p.name} ${l.size} kg`}
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>

              <div className="mt-2 flex items-center justify-between rounded-2xl bg-sand px-5 py-4">
                <span className="inline-flex items-center gap-2 font-extrabold">
                  <Scale className="h-5 w-5 text-gold-deep" /> Total weight
                </span>
                <span className="text-right">
                  <span className="text-xl font-extrabold">{totalKg.toLocaleString()} kg</span>
                  <span className="block text-xs text-muted">{totalBags} bags</span>
                </span>
              </div>
              {lines.length > 0 && (
                <button type="button" onClick={clear} className="mt-3 text-sm font-semibold text-muted hover:text-chili">
                  Clear list
                </button>
              )}
            </Reveal>

            {/* Step 2 */}
            <Reveal className="rounded-[1.75rem] bg-cream p-6 shadow-[0_20px_50px_-35px_rgba(91,51,25,0.5)] sm:p-8">
              <StepTitle n={2} title="Your details" />
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <Field label="Name / business">
                  <input className="field" autoComplete="organization" {...field("name")} />
                </Field>
                <Field label="Phone">
                  <input className="field" type="tel" autoComplete="tel" {...field("phone")} />
                </Field>
                <Field label="Delivery address" className="sm:col-span-1">
                  <input className="field" autoComplete="street-address" {...field("address")} />
                </Field>
                <Field label="Preferred date">
                  <input className="field" type="date" {...field("date")} />
                </Field>
                <Field label="Notes (optional)" className="sm:col-span-2">
                  <textarea className="field min-h-20" placeholder="Unloading instructions, best time to call..." {...field("notes")} />
                </Field>
              </div>
            </Reveal>
          </div>

          {/* Step 3 */}
          <Reveal delay={120} className="lg:sticky lg:top-24 lg:self-start">
            <div className="overflow-hidden rounded-[1.75rem] bg-bark text-cream shadow-[0_30px_70px_-35px_rgba(63,34,15,0.8)]">
              <div className="p-6 sm:p-8">
                <StepTitle n={3} title="Send your order" light />
                <p className="mt-2 text-sm text-cream/70">This is the message we will receive.</p>
              </div>
              <div className="mx-4 rounded-2xl bg-[#efe3cf] p-4 sm:mx-6" style={{ backgroundImage: "radial-gradient(rgba(91,51,25,0.06) 1px, transparent 1px)", backgroundSize: "14px 14px" }}>
                <div className="ml-auto max-w-[95%] rounded-2xl rounded-tr-sm bg-[#dcf3c8] p-4 text-[13.5px] leading-relaxed text-ink shadow-sm">
                  <pre className="whitespace-pre-wrap font-sans">{message}</pre>
                  <p className="mt-2 text-right text-[11px] text-muted">now</p>
                </div>
              </div>
              <div className="space-y-3 p-6 sm:p-8">
                {!ready && (
                  <p className="rounded-xl bg-cream/10 px-4 py-3 text-sm text-gold-soft">
                    Add at least one product, your name and phone number to send.
                  </p>
                )}
                <a
                  href={ready ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}` : undefined}
                  target="_blank"
                  rel="noreferrer"
                  aria-disabled={!ready}
                  className={`flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 font-extrabold transition ${
                    ready ? "bg-gold text-ink hover:bg-gold-soft" : "pointer-events-none bg-gold/40 text-ink/60"
                  }`}
                >
                  <WhatsAppIcon /> Send on WhatsApp
                </a>
                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={
                      ready
                        ? `mailto:${site.email}?subject=${encodeURIComponent(`Flour order - ${details.name}`)}&body=${encodeURIComponent(message)}`
                        : undefined
                    }
                    aria-disabled={!ready}
                    className={`flex items-center justify-center gap-2 rounded-full border-2 border-cream/70 px-4 py-3 text-sm font-bold transition ${
                      ready ? "hover:bg-cream hover:text-bark" : "pointer-events-none opacity-50"
                    }`}
                  >
                    <Mail className="h-4 w-4" /> Send by email
                  </a>
                  <button
                    type="button"
                    onClick={copy}
                    className="flex items-center justify-center gap-2 rounded-full border-2 border-cream/70 px-4 py-3 text-sm font-bold transition hover:bg-cream hover:text-bark"
                  >
                    {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                    {copied ? "Copied" : "Copy"}
                  </button>
                </div>
                <p className="pt-1 text-xs leading-relaxed text-cream/60">
                  If a button does not open your app, copy the message and send it on WhatsApp to {site.whatsappDisplay}, call {site.mobile} or email {site.email}.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function StepTitle({ n, title, light = false }: { n: number; title: string; light?: boolean }) {
  return (
    <h3 className="flex items-center gap-3 text-xl font-extrabold">
      <span className={`grid h-9 w-9 place-items-center rounded-full text-sm ${light ? "bg-gold text-ink" : "bg-bark text-cream"}`}>{n}</span>
      {title}
    </h3>
  );
}

function Field({ label, children, className = "" }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <label className={className}>
      <span className="mb-1.5 block text-sm font-bold">{label}</span>
      {children}
    </label>
  );
}

function QtyBtn({ children, onClick, label }: { children: React.ReactNode; onClick: () => void; label: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="grid h-9 w-9 place-items-center rounded-lg border-2 border-sand-line bg-cream transition hover:border-gold hover:bg-gold/10"
    >
      {children}
    </button>
  );
}
