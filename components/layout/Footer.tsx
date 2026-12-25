import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { TextReveal } from "@/components/animations/TextReveal";
import { maps, restaurant } from "@/data/restaurant";

export function Footer() {
  const link = "link inline-flex min-h-11 items-center";
  return (
    <footer className="bg-forest text-cream">
      <div className="wrap pb-10 pt-16 lg:pt-24">
        <TextReveal lines={["New Airport", "Restaurant"]} className="text-[clamp(3.25rem,13.5vw,11rem)] uppercase leading-[.88] text-cream!" />
        <div className="mt-10 h-1 border-y border-gold/40" />
        <div className="grid gap-10 py-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          <address className="not-italic leading-relaxed">
            {restaurant.address.lines.map((l) => <span key={l} className="block">{l}</span>)}
            <a href={maps.directions} target="_blank" rel="noopener noreferrer" className={`${link} mt-2 font-bold text-gold`}>Get directions</a>
          </address>
          <div className="flex flex-col items-start">
            <a className={`${link} text-lg font-bold`} href={`tel:${restaurant.phone.tel}`}>{restaurant.phone.display}</a>
            <a className={link} href={`tel:${restaurant.landline.tel}`}>{restaurant.landline.display}</a>
            <Link className={`${link} font-bold text-gold`} href="/checkout">Order on WhatsApp</Link>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 content-start gap-x-6">
            {[["/", "Home"], ["/menu", "Menu"], ["/gallery", "Gallery"], ["/contact", "Visit Us"], ["/privacy", "Privacy policy"], ["/privacy#photos", "Photo credits"]].map(([h, l]) => <span key={h}><Link href={h} className={link}>{l}</Link></span>)}
            {restaurant.social.map((s) => <span key={s.href}><a href={s.href} className={link} target="_blank" rel="noopener noreferrer">{s.label}</a></span>)}
          </nav>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-cream/20 pt-5 text-sm text-cream/80">
          <p>© {restaurant.copyrightYear} New Airport Restaurant</p>
          <a href="#top" className={link}>Back to top <ArrowUp size={15} aria-hidden className="ml-1.5" /></a>
        </div>
      </div>
    </footer>
  );
}
