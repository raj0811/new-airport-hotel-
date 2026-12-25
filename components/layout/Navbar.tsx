"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Menu, ShoppingBag } from "lucide-react";
import { totals, useCart } from "@/store/cartStore";
import { MobileMenu, navLinks } from "./MobileMenu";

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span translate="no" className={`flex flex-col font-serif leading-none text-forest ${className}`}>
      <span className="text-[1.35rem] uppercase tracking-[.02em]">New Airport</span>
      <span className="text-[.95rem] italic text-terracotta">Restaurant</span>
    </span>
  );
}

export function Navbar() {
  const path = usePathname();
  const lines = useCart((s) => s.lines);
  const { count } = totals(lines);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 8);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <header className={`sticky top-0 z-30 border-b transition-colors ${scrolled ? "border-[var(--line)] bg-cream" : "border-transparent"}`}>
      <div className="wrap flex h-[var(--header)] items-center justify-between gap-3">
        <Link href="/"><Wordmark /></Link>
        <nav aria-label="Main" className="hidden gap-7 lg:flex">
          {navLinks.map(([href, label]) => <Link key={href} href={href} aria-current={path === href ? "page" : undefined} className="link text-sm font-semibold text-forest">{label}</Link>)}
        </nav>
        <div className="flex items-center gap-1 sm:gap-3">
          {path !== "/menu" && <Link href="/menu" className="btn btn-ghost min-h-11! px-3.5! lg:hidden">Menu</Link>}
          <button type="button" onClick={() => useCart.getState().setOpen(true)} className="relative grid size-11 place-items-center text-forest" aria-label={`Open order, ${count} items`}>
            <ShoppingBag size={22} aria-hidden />
            {count > 0 && <motion.span key={count} data-testid="cart-count" initial={{ scale: 1.6 }} animate={{ scale: 1 }} className="absolute right-0 top-0 grid h-5 min-w-5 place-items-center rounded-full bg-terracotta px-1 text-[.7rem] font-extrabold text-white">{count}</motion.span>}
          </button>
          <Link href={count ? "/checkout" : "/menu"} className="btn btn-primary hidden! min-h-11! sm:inline-flex!">Order on WhatsApp <ArrowUpRight size={16} aria-hidden /></Link>
          <button type="button" onClick={() => setOpen(true)} className="-mr-2 grid size-11 place-items-center text-forest lg:hidden" aria-label="Open menu" aria-expanded={open}><Menu size={24} aria-hidden /></button>
        </div>
      </div>
      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </header>
  );
}
