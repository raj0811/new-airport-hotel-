"use client";
import Link from "next/link";
import { inr } from "@/lib/currency";
import { priceLines, totals, useCart } from "@/store/cartStore";

/** Compact order panel beside the menu on wide screens. */
export function CartSummary() {
  const lines = useCart((s) => s.lines);
  const { setOpen, setQty } = useCart.getState();
  const priced = priceLines(lines);
  const { subtotal } = totals(lines);
  return (
    <section aria-label="Order summary" className="border border-forest/30 bg-white/60 p-5">
      <h2 className="text-3xl">Your order</h2>
      <div className="rule mt-3" />
      {priced.length === 0 ? (
        <p className="py-6 text-sm leading-relaxed text-muted">Nothing added yet. Tap ADD on any dish and it will appear here.</p>
      ) : (
        <>
          <ul className="max-h-[42dvh] overflow-y-auto" data-lenis-prevent>
            {priced.map((l) => (
              <li key={l.key} className="flex justify-between gap-3 border-b border-[var(--line)] py-2.5 text-sm">
                <span className="min-w-0"><b className="tabular-nums">{l.qty} ×</b> {l.item.name}{(l.spice || l.note) && <span className="block text-muted">{[l.spice, l.note].filter(Boolean).join("; ")}</span>}
                  <button type="button" className="link block min-h-8 text-muted" onClick={() => setQty(l.key, 0)}>Remove<span className="sr-only"> {l.item.name}</span></button></span>
                <span className="shrink-0 font-bold tabular-nums">{inr(l.total)}</span>
              </li>
            ))}
          </ul>
          <p className="flex justify-between py-3 font-extrabold text-forest"><span>Subtotal</span><span className="tabular-nums" data-testid="summary-subtotal">{inr(subtotal)}</span></p>
          <Link href="/checkout" className="btn btn-primary w-full">Checkout</Link>
          <button type="button" onClick={() => setOpen(true)} className="link mt-2 min-h-11 w-full text-sm font-semibold">Edit order</button>
        </>
      )}
    </section>
  );
}
