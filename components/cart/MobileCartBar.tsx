"use client";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { usePathname } from "next/navigation";
import { inr } from "@/lib/currency";
import { totals, useCart } from "@/store/cartStore";

export function MobileCartBar() {
  const path = usePathname();
  const lines = useCart((s) => s.lines);
  const { count, subtotal } = totals(lines);
  const show = count > 0 && path !== "/checkout";
  return (
    <>
      {/* Reserves room so the bar never covers the end of a page. */}
      {show && <div aria-hidden className={`h-24 bg-forest ${path === "/menu" ? "xl:hidden" : "md:hidden"}`} />}
      <AnimatePresence>
        {show && (
          <motion.div initial={{ y: "120%" }} animate={{ y: 0 }} exit={{ y: "120%" }} transition={{ type: "tween", duration: 0.25 }}
            className={`fixed inset-x-0 bottom-0 z-30 px-3 pb-[calc(.75rem+env(safe-area-inset-bottom))] ${path === "/menu" ? "xl:hidden" : "md:hidden"}`}>
            <button type="button" data-testid="cart-bar" onClick={() => useCart.getState().setOpen(true)}
              className="mx-auto flex min-h-14 w-full max-w-xl items-center justify-between gap-3 rounded-[3px] bg-forest px-4 text-cream outline-1 outline-gold/60">
              <span className="text-sm font-semibold">{count} {count === 1 ? "item" : "items"}</span>
              <span className="text-lg font-extrabold tabular-nums">{inr(subtotal)}</span>
              <span className="flex items-center gap-1.5 text-sm font-extrabold text-gold">View cart <ArrowRight size={16} aria-hidden /></span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
