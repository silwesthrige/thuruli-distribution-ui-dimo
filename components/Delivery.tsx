import { CalendarDays, Clock4, Droplets, MapPin, PackageCheck, PhoneCall, Send, Truck, Warehouse } from "lucide-react";
import Reveal from "./Reveal";

const steps = [
  { icon: Send, title: "You send the order", text: "On WhatsApp, by email, by phone or through the order form above." },
  { icon: PhoneCall, title: "We confirm", text: "We call back with the day's price, payment terms and a delivery date." },
  { icon: PackageCheck, title: "We load and dispatch", text: "Bags are checked for damage and batch date before loading." },
  { icon: Truck, title: "Unloaded at your door", text: "Count the bags on arrival and sign the delivery note." },
];

const areas = ["Horana", "Kalutara", "Colombo", "Gampaha", "Kandy", "Galle"];

const info = [
  { icon: CalendarDays, title: "Delivery days", text: "Monday to Saturday. Regular routes run on fixed days; we tell you yours when you first order." },
  { icon: Clock4, title: "Ordering cut-off", text: "Orders confirmed by 2.00 pm are usually delivered the next working day." },
  { icon: Warehouse, title: "Storage tip", text: "Stack bags on pallets off the floor and away from walls, in a cool, dry, ventilated store. Use older stock first." },
  { icon: Droplets, title: "Damaged or wet bags", text: "Point them out before the driver leaves and they will be noted on the delivery note." },
];

export default function Delivery() {
  return (
    <section id="delivery" className="bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-2">
          <div>
            <Reveal>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-gold-deep">Our own lorries</p>
              <h2 className="mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl">Delivery</h2>
              <p className="mt-3 max-w-xl text-lg leading-relaxed text-muted">
                Flour leaves our store in our own lorries and is unloaded at your door, so bakeries and shops can plan
                production around a fixed delivery day.
              </p>
            </Reveal>

            <ol className="relative mt-10 space-y-2">
              <span className="absolute bottom-8 left-[27px] top-8 w-0.5 bg-gradient-to-b from-gold via-gold/60 to-gold/10" aria-hidden />
              {steps.map((s, i) => (
                <Reveal as="li" key={s.title} delay={i * 90} className="relative flex gap-5 rounded-2xl p-2 transition hover:bg-sand">
                  <span className="relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gold text-ink shadow-[0_10px_25px_-10px_rgba(219,163,58,0.9)]">
                    <s.icon className="h-6 w-6" />
                  </span>
                  <div className="pt-1">
                    <p className="text-xs font-bold uppercase tracking-widest text-gold-deep">Step {i + 1}</p>
                    <h3 className="text-lg font-extrabold">{s.title}</h3>
                    <p className="mt-0.5 text-muted">{s.text}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>

          <div className="space-y-6">
            <Reveal className="relative overflow-hidden rounded-[1.75rem] bg-bark p-8 text-cream">
              <div className="grain pointer-events-none absolute inset-0" />
              <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-gold/25 blur-2xl" />
              <h3 className="relative flex items-center gap-2 text-xl font-extrabold">
                <MapPin className="h-5 w-5 text-gold" /> Areas we deliver to
              </h3>
              <div className="relative mt-5 flex flex-wrap gap-2.5">
                {areas.map((a, i) => (
                  <span
                    key={a}
                    className={`rounded-full px-5 py-2.5 font-bold transition hover:-translate-y-0.5 ${
                      i === 0 ? "bg-gold text-ink" : "bg-cream/10 text-cream ring-1 ring-cream/15 hover:bg-cream/20"
                    }`}
                  >
                    {a}
                  </span>
                ))}
              </div>
              <p className="relative mt-5 text-sm text-cream/70">
                Outside these areas? Ask us. Larger orders can be arranged further afield.
              </p>
            </Reveal>

            <div className="grid gap-4 sm:grid-cols-2">
              {info.map((x, i) => (
                <Reveal key={x.title} delay={i * 80} className="rounded-2xl bg-sand p-6 transition hover:-translate-y-1 hover:shadow-[0_20px_40px_-25px_rgba(91,51,25,0.5)]">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-cream text-gold-deep">
                    <x.icon className="h-5 w-5" />
                  </span>
                  <h4 className="mt-4 font-extrabold">{x.title}</h4>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{x.text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
