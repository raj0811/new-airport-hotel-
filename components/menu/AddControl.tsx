"use client";
import { useCart } from "@/store/cartStore";
import type { MenuItem } from "@/data/menu";
import { QuantitySelector } from "./QuantitySelector";

export function AddControl({ item }: { item: MenuItem }) {
  const qty = useCart((s) => s.lines.reduce((n, l) => (l.itemId === item.id ? n + l.qty : n), 0));
  const add = useCart((s) => s.add);
  const decrementItem = useCart((s) => s.decrementItem);
  if (!item.available) return <span className="text-sm font-bold text-muted">Sold out</span>;
  if (qty > 0) return <QuantitySelector qty={qty} name={item.name} onMinus={() => decrementItem(item.id)} onPlus={() => add(item.id)} />;
  return (
    <button type="button" onClick={() => add(item.id)} aria-label={`Add ${item.name} to order`}
      className="h-11 min-w-[106px] rounded-[2px] border border-forest bg-cream text-sm font-extrabold tracking-wider text-forest transition-colors hover:bg-forest hover:text-cream">
      ADD
    </button>
  );
}
