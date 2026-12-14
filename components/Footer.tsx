import { Globe, Mail, MapPin, Phone, Smartphone } from "lucide-react";
import { WhatsAppIcon } from "./Icons";
import Logo from "./Logo";
import { navLinks, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-bark-deep text-cream">
      <div className="grain pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1.2fr]">
          <div>
            <Logo light />
            <p className="mt-4 max-w-sm text-cream/70">
              Prima flour distributor serving bakeries, hotels, shops and homes across Sri Lanka.
            </p>
          </div>
          <div>
            <p className="font-extrabold text-gold">Explore</p>
            <ul className="mt-4 grid grid-cols-2 gap-2 text-cream/75">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="hover:text-gold">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-extrabold text-gold">Reach us</p>
            <ul className="mt-4 space-y-3 text-cream/75">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" /> {site.address}
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <a href={site.phoneHref} className="hover:text-gold">{site.phone}</a>
              </li>
              <li className="flex gap-3">
                <Smartphone className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <a href={site.mobileHref} className="hover:text-gold">{site.mobile}</a>
              </li>
              <li className="flex gap-3">
                <WhatsAppIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer" className="hover:text-gold">{site.whatsappDisplay}</a>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <a href={`mailto:${site.email}`} className="hover:text-gold">{site.email}</a>
              </li>
              <li className="flex gap-3">
                <Globe className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <a href={site.websiteHref} target="_blank" rel="noreferrer" className="hover:text-gold">{site.website}</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-cream/10 pt-6 text-sm text-cream/55 sm:flex-row">
          <p>© {new Date().getFullYear()} Thuruli Distributors. Prima flour distributor, Sri Lanka.</p>
          <p>
            Developed by{" "}
            <span className="font-bold text-gold">G Labs IT Solutions</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
