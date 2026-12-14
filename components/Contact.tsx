"use client";

import { useState } from "react";
import { Clock, ExternalLink, Globe, Mail, MapPin, Navigation, Phone, Send, Smartphone } from "lucide-react";
import Reveal from "./Reveal";
import { WhatsAppIcon } from "./Icons";
import { maps, site } from "@/lib/site";

const cards = [
  { icon: Phone, label: "Phone", value: site.phone, href: site.phoneHref },
  { icon: Smartphone, label: "Mobile - orders and price lists", value: site.mobile, href: site.mobileHref },
  { icon: WhatsAppIcon, label: "WhatsApp", value: site.whatsappDisplay, href: `https://wa.me/${site.whatsapp}` },
  { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
  { icon: Globe, label: "Website", value: site.website, href: site.websiteHref },
  { icon: Clock, label: "Office hours", value: site.hours },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", reply: "", message: "" });
  const canSend = form.name.trim() && form.message.trim();

  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(`Website enquiry - ${form.name}`)}&body=${encodeURIComponent(
    `${form.message}\n\nName: ${form.name}\nPhone or email: ${form.reply}`,
  )}`;

  return (
    <section id="contact" className="bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-gold-deep">Talk to us</p>
          <h2 className="mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl">Contact</h2>
          <p className="mt-3 text-lg text-muted">Questions about a product, a price or a delivery? Call, message, write to us or visit our store in Horana.</p>
        </Reveal>

        {/* Map */}
        <Reveal className="mt-12 overflow-hidden rounded-[2rem] bg-sand shadow-[0_30px_70px_-40px_rgba(63,34,15,0.6)]">
          <div className="grid lg:grid-cols-[1fr_380px]">
            <div className="relative h-[360px] sm:h-[440px]">
              <iframe
                title={`Map showing Thuruli Distributors at ${site.address}`}
                src={maps.embed}
                className="absolute inset-0 h-full w-full border-0 grayscale-[20%] sepia-[15%]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <div className="relative flex flex-col justify-between gap-8 bg-bark p-8 text-cream">
              <div className="grain pointer-events-none absolute inset-0" />
              <div className="relative">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gold text-ink">
                  <MapPin className="h-7 w-7" />
                </span>
                <p className="mt-6 text-sm font-bold uppercase tracking-[0.2em] text-gold">Find our store</p>
                <address className="mt-2 text-2xl font-extrabold not-italic leading-snug">
                  385 Thalgahawila Road,
                  <br />
                  Bellapitiya, Horana
                </address>
                <p className="mt-2 text-cream/70">{site.addressLine2}</p>
                <p className="mt-4 inline-flex items-center gap-2 text-sm text-cream/80">
                  <Clock className="h-4 w-4 text-gold" /> {site.hours}
                </p>
              </div>
              <div className="relative flex flex-col gap-3">
                <a
                  href={maps.directions}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-3.5 font-extrabold text-ink transition hover:bg-gold-soft"
                >
                  <Navigation className="h-4 w-4" /> Get directions
                </a>
                <a
                  href={maps.open}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-cream/70 px-6 py-3 font-bold transition hover:bg-cream hover:text-bark"
                >
                  <ExternalLink className="h-4 w-4" /> Open in Google Maps
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_1.3fr]">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {cards.map((c, i) => {
              const inner = (
                <>
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-cream text-gold-deep transition group-hover:bg-gold group-hover:text-ink">
                    <c.icon className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-sm text-muted">{c.label}</span>
                    <span className="block text-lg font-extrabold">{c.value}</span>
                  </span>
                </>
              );
              return (
                <Reveal key={c.label} delay={i * 70}>
                  {c.href ? (
                    <a
                      href={c.href}
                      target={c.href.startsWith("http") ? "_blank" : undefined}
                      rel="noreferrer"
                      className="group flex items-center gap-4 rounded-2xl bg-sand p-5 transition hover:-translate-y-0.5 hover:shadow-[0_15px_35px_-25px_rgba(91,51,25,0.6)]"
                    >
                      {inner}
                    </a>
                  ) : (
                    <div className="group flex items-center gap-4 rounded-2xl bg-sand p-5">{inner}</div>
                  )}
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={120} className="rounded-[1.75rem] bg-sand p-6 sm:p-8">
            <h3 className="text-xl font-extrabold">Send us a message</h3>
            <p className="mt-1 text-sm text-muted">We reply within one working day.</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <label>
                <span className="mb-1.5 block text-sm font-bold">Name</span>
                <input className="field" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </label>
              <label>
                <span className="mb-1.5 block text-sm font-bold">Phone or email</span>
                <input className="field" value={form.reply} onChange={(e) => setForm({ ...form, reply: e.target.value })} />
              </label>
              <label className="sm:col-span-2">
                <span className="mb-1.5 block text-sm font-bold">Message</span>
                <textarea
                  className="field min-h-40"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
              </label>
            </div>
            <a
              href={canSend ? mailto : undefined}
              aria-disabled={!canSend}
              className={`mt-6 inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-extrabold transition ${
                canSend ? "bg-gold text-ink hover:bg-gold-deep hover:text-cream" : "pointer-events-none bg-gold/40 text-ink/60"
              }`}
            >
              <Send className="h-4 w-4" /> Send message by email
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
