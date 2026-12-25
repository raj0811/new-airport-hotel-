"use client";
import Link from "next/link";
import { useState } from "react";
import { X } from "lucide-react";
import { Dialog } from "@/components/ui/Dialog";
import { inr } from "@/lib/currency";
import { priceLines, totals, useCart } from "@/store/cartStore";
import { CartItem } from "./CartItem";

export function CartDrawer() {
  const open = useCart((s) => s.open);
  const lines = useCart((s) => s.lines);
  const instructions = useCart((s) => s.instructions);
  const [confirmClear, setConfirmClear] = useState(false);
  const { setOpen, clear, setInstructions } = useCart.getState();
  const priced = priceLines(lines);
  const { subtotal, count } = totals(lines);
  const close = () => { setOpen(false); setConfirmClear(false); };

  return (
    <Dialog open={open} onClose={close} label="Your order" className="sheet-cart">
      <header className="flex items-center justify-between border-b border-[var(--line)] px-5 py-3">
        <h2 className="text-3xl">Your order</h2>
        <button type="button" onClick={close} aria-label="Close order" className="grid size-11 place-items-center"><X size={22} aria-hidden /></button>
      </header>
      {priced.length === 0 ? (
        <div className="grid flex-1 place-content-center gap-4 p-8 text-center">
          <p className="text-muted">Your order is empty.</p>
          <Link href="/menu" onClick={close} className="btn btn-primary">Explore the menu</Link>
        </div>
      ) : (
        <>
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5">
            <ul>{priced.map((l) => <CartItem key={l.key} line={l} />)}</ul>
            <label className="mt-5 block text-sm font-bold">
              Special instructions
              <textarea className="field mt-2 font-normal" rows={2} maxLength={300} value={instructions} onChange={(e) => setInstructions(e.target.value)} placeholder="Less spicy, extra onions, no coriander…" />
            </label>
            <div className="flex items-center justify-between py-3 text-sm">
              <button type="button" onClick={close} className="link min-h-11 font-semibold">Continue browsing</button>
              {confirmClear
                ? <button type="button" onClick={() => { clear(); setConfirmClear(false); }} className="min-h-11 font-extrabold text-terracotta">Yes, clear all {count}</button>
                : <button type="button" onClick={() => setConfirmClear(true)} className="link min-h-11 font-semibold text-muted">Clear order</button>}
            </div>
          </div>
          <footer className="border-t border-forest px-5 pb-[calc(1rem+env(safe-area-inset-bottom))] pt-4">
            <p className="flex justify-between text-lg font-extrabold text-forest"><span>Subtotal</span><span className="tabular-nums" data-testid="cart-subtotal">{inr(subtotal)}</span></p>
            <p className="mb-3 flex justify-between text-sm text-muted"><span>Delivery charges</span><span>Confirmed by restaurant</span></p>
            <Link href="/checkout" onClick={close} className="btn btn-wa w-full">Continue to WhatsApp</Link>
          </footer>
        </>
      )}
    </Dialog>
  );
}
