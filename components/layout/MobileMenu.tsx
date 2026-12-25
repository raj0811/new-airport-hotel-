"use client";
import Link from "next/link";
import { X } from "lucide-react";
import { Dialog } from "@/components/ui/Dialog";
import { restaurant } from "@/data/restaurant";

export const navLinks = [
  ["/", "Home"], ["/menu", "Menu"], ["/#our-restaurant", "Our Restaurant"], ["/gallery", "Gallery"], ["/contact", "Visit Us"],
] as const;

export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <Dialog open={open} onClose={onClose} label="Site menu" className="sheet-fade inset-0 h-dvh w-screen">
      <div className="wrap flex h-full flex-col pb-[calc(1.5rem+env(safe-area-inset-bottom))]">
        <div className="flex h-[var(--header)] items-center justify-end">
          <button type="button" onClick={onClose} aria-label="Close menu" className="-mr-2 grid size-11 place-items-center"><X size={24} aria-hidden /></button>
        </div>
        <nav aria-label="Mobile">
          {navLinks.map(([href, label]) => (
            <Link key={href} href={href} onClick={onClose} className="block border-b border-[var(--line)] py-4 font-serif text-4xl text-forest">{label}</Link>
          ))}
        </nav>
        <div className="mt-auto grid gap-3">
          <Link href="/menu" onClick={onClose} className="btn btn-primary">Explore Menu</Link>
          <a href={`tel:${restaurant.phone.tel}`} className="btn btn-ghost">Call {restaurant.phone.display}</a>
        </div>
      </div>
    </Dialog>
  );
}
