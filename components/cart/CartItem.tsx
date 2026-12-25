"use client";
import { Trash2 } from "lucide-react";
import { QuantitySelector } from "@/components/menu/QuantitySelector";
import { DietMark } from "@/components/ui/Icons";
import { inr } from "@/lib/currency";
import { useCart, type PricedLine } from "@/store/cartStore";

export function CartItem({ line }: { line: PricedLine }) {
  const { setQty, customise } = useCart.getState();
  return (
    <li className="border-b border-[var(--line)] py-4">
      <div className="flex items-start gap-3">
        <span className="mt-1"><DietMark veg={line.item.veg} /></span>
        <div className="min-w-0 flex-1">
          <p className="font-bold leading-snug">{line.item.name}</p>
          {(line.spice || line.note) && <p className="mt-0.5 break-words text-sm text-terracotta">{[line.spice, line.note].filter(Boolean).join("; ")}</p>}
          <p className="mt-0.5 text-sm text-muted tabular-nums">{inr(line.item.price)} each</p>
        </div>
        <p className="font-extrabold tabular-nums text-forest">{inr(line.total)}</p>
      </div>
      <div className="mt-2 flex items-center justify-between gap-2 pl-[26px]">
        <QuantitySelector qty={line.qty} name={line.item.name} onMinus={() => setQty(line.key, line.qty - 1)} onPlus={() => setQty(line.key, line.qty + 1)} />
        <div className="flex items-center">
          <button type="button" className="link min-h-11 px-2 text-sm font-semibold" onClick={() => customise({ itemId: line.itemId, key: line.key })}>Edit request<span className="sr-only"> for {line.item.name}</span></button>
          <button type="button" className="grid size-11 place-items-center text-muted hover:text-terracotta" aria-label={`Remove ${line.item.name}`} onClick={() => setQty(line.key, 0)}><Trash2 size={17} aria-hidden /></button>
        </div>
      </div>
    </li>
  );
}
