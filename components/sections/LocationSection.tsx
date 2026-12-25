"use client";
import { useEffect, useRef } from "react";
import { MapPin, Phone } from "lucide-react";
import { gsap, MOTION } from "@/components/animations/gsap";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { maps, orderingLive, restaurant, whatsappNumber } from "@/data/restaurant";
import { whatsappUrl } from "@/lib/whatsapp";
import { PlateMap } from "./PlateMap";

const row = "grid grid-cols-[7.5rem_1fr] items-center gap-3 border-b border-[var(--line)] py-3 sm:grid-cols-[9rem_1fr] sm:gap-4 sm:py-4";
const term = "font-serif text-xl italic text-forest";
const number = "link inline-block min-h-9 text-lg font-extrabold tabular-nums text-forest";

export function LocationSection({ page = false }: { page?: boolean }) {
  // In preview mode WhatsApp opens without a recipient, the same as checkout.
  const enquiry = whatsappUrl(orderingLive ? whatsappNumber : "", `Hello ${restaurant.name}! I have a question.`);
  const heading = useRef<HTMLHeadingElement>(null);
  const Heading = page ? "h1" : "h2";

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION, () => {
      gsap.from(heading.current!.querySelectorAll("[data-line]"), { yPercent: 105, duration: 0.9, ease: "power3.out", stagger: 0.09, scrollTrigger: { trigger: heading.current, start: "top 90%", once: true } });
    });
    return () => mm.revert();
  }, []);

  return (
    <section id="visit" aria-labelledby="visit-h" className={page ? "pb-24 pt-10" : "py-20 lg:py-28"}>
      <div className="wrap grid items-center gap-12 lg:grid-cols-[minmax(0,.85fr)_minmax(0,1.15fr)] lg:gap-14">
        <div>
          <Heading ref={heading} id="visit-h" aria-label="Come dine with us." className="text-[clamp(3.25rem,7vw,5.75rem)] leading-[.93] tracking-[-.012em]">
            <span aria-hidden="true" className="block overflow-hidden pb-[.06em]"><span data-line className="block">Come dine</span></span>
            <span aria-hidden="true" className="block overflow-hidden pb-[.12em]"><em data-line className="block pl-[.7em]">with us.</em></span>
          </Heading>

          <p className="label mt-8">New Airport Restaurant</p>
          <address className="mt-3 font-serif text-[clamp(1.6rem,2.6vw,2.05rem)] not-italic leading-[1.22] text-forest">
            {restaurant.address.lines.map((l) => <span key={l} className="block">{l}</span>)}
          </address>

          <dl className="mt-7 border-t border-[var(--line)]">
            <div className={row}><dt className={term}>Phone</dt><dd><a className={number} href={`tel:${restaurant.phone.tel}`}>{restaurant.phone.display}</a></dd></div>
            <div className={row}><dt className={term}>Also</dt><dd><a className={number} href={`tel:${restaurant.landline.tel}`}>{restaurant.landline.display}</a></dd></div>
            <div className={row}><dt className={term}>Opening hours</dt><dd className="font-bold">{restaurant.hours ?? "Call us for today’s opening hours."}</dd></div>
          </dl>

          <div className="mt-7 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
            <a href={`tel:${restaurant.phone.tel}`} className="btn btn-primary"><Phone size={17} aria-hidden /> Call</a>
            <a href={enquiry} target="_blank" rel="noopener noreferrer" className="btn btn-ghost"><WhatsAppIcon /> WhatsApp</a>
            <a href={maps.directions} target="_blank" rel="noopener noreferrer" className="btn btn-ghost col-span-2"><MapPin size={17} aria-hidden /> Get Directions</a>
          </div>
          {!orderingLive && <p className="mt-2 text-xs text-muted">WhatsApp is in preview and asks you to choose a chat. To reach us, please call.</p>}

          <ul className="mt-7 space-y-2 text-sm leading-relaxed text-muted">
            <li><b className="text-charcoal">Dine in.</b> {restaurant.services.dineIn}</li>
            <li><b className="text-charcoal">Takeaway.</b> {restaurant.services.takeaway}</li>
            <li><b className="text-charcoal">Delivery.</b> {restaurant.services.delivery}</li>
          </ul>
        </div>

        <figure className="mx-auto w-full max-w-[700px]">
          <div className="relative transition-transform duration-500 hover:-translate-y-1">
            <PlateMap />
            {/* A sibling overlay, so the lettering drawn on the plate is not read as the link's name. */}
            <a data-testid="plate-map" href={maps.directions} target="_blank" rel="noopener noreferrer" aria-label="Open directions to New Airport Restaurant in Google Maps" className="absolute inset-0 rounded-full" />
          </div>
          <figcaption className="mt-5 text-center text-sm leading-relaxed text-muted">
            A short walk east of Airport Road metro station. Tap the plate for directions.
            <span className="mt-1 block text-xs">
              Illustration, not to scale. Map data © <a className="underline" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap contributors</a>
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
