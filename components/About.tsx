import { ChefHat, Croissant, Soup, Store } from "lucide-react";
import Reveal from "./Reveal";
import FlourBag from "./FlourBag";

const who = [
  { icon: Croissant, title: "Bakeries", text: "Bread, buns and cake flours in 25 and 50 kg bags." },
  { icon: ChefHat, title: "Hotels and caterers", text: "Roti, cake flour and semolina for kitchens." },
  { icon: Store, title: "Shops and wholesalers", text: "Household flour for resale and repacking." },
  { icon: Soup, title: "Roti and food stalls", text: "Roti flour in handy 10 kg bags." },
];

const values = [
  { k: "The right flour", v: "Matched to what you bake or cook" },
  { k: "The right bag", v: "10, 25 or 50 kg" },
  { k: "On time", v: "Fixed delivery days" },
  { k: "Fair price", v: "Confirmed before loading" },
];

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-bark py-20 text-cream sm:py-28">
      <div className="grain pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -left-32 top-20 h-96 w-96 rounded-full bg-gold/15 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-[1.2fr_1fr]">
          <Reveal>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-gold">Who we are</p>
            <h2 className="mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl">About Thuruli Distributors</h2>
            <p className="mt-6 text-lg leading-relaxed text-cream/80">
              We are a flour distribution business supplying Prima wheat flour to the customers who depend on it every day.
              Our job is simple: <span className="font-bold text-gold-soft">the right flour, in the right bag size, delivered when you need it, at a fair price.</span>
            </p>
            <p className="mt-4 text-lg leading-relaxed text-cream/80">
              Prima flour is milled in Sri Lanka by Prima Ceylon (Private) Limited, whose flour mill in Trincomalee has
              operated since the late 1970s. Prima produces flours for bread, biscuits, household use, roti and noodles,
              and sells its bulk packs through a network of distributors across the island.
            </p>
            <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-cream/10 sm:grid-cols-4">
              {values.map((x) => (
                <div key={x.k} className="bg-bark p-5">
                  <dt className="font-extrabold text-gold">{x.k}</dt>
                  <dd className="mt-1 text-sm text-cream/70">{x.v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={150} className="relative mx-auto h-80 w-full max-w-md">
            <div className="absolute inset-8 rounded-full bg-gold/20 blur-2xl" />
            <FlourBag label="Clover" size={50} color="#2F8A4A" className="absolute left-[8%] top-10 h-56 w-auto -rotate-6 drop-shadow-2xl" />
            <FlourBag label="Hammer" size={25} color="#3A76C0" className="absolute left-[34%] top-0 z-10 h-64 w-auto animate-float drop-shadow-2xl" />
            <FlourBag label="Red" size={25} color="#C8372A" className="absolute right-[6%] top-12 h-52 w-auto rotate-6 drop-shadow-2xl" />
          </Reveal>
        </div>

        <Reveal className="mt-20">
          <h3 className="text-2xl font-extrabold">Who we supply</h3>
        </Reveal>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {who.map((w, i) => (
            <Reveal key={w.title} delay={i * 90} className="group rounded-2xl bg-bark-soft/70 p-6 ring-1 ring-cream/10 transition hover:-translate-y-1 hover:bg-bark-soft">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-gold/15 text-gold transition group-hover:bg-gold group-hover:text-ink">
                <w.icon className="h-6 w-6" />
              </span>
              <h4 className="mt-5 text-lg font-extrabold text-gold">{w.title}</h4>
              <p className="mt-1.5 text-cream/75">{w.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
