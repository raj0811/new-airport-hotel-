"use client";
import Image from "next/image";
import { memo } from "react";
import type { MenuItem as Item } from "@/data/menu";
import { inr } from "@/lib/currency";
import { useCart } from "@/store/cartStore";
import { DietMark } from "@/components/ui/Icons";
import { AddControl } from "./AddControl";

export const MenuItem = memo(function MenuItem({ item }: { item: Item }) {
  return (
    <li data-item={item.id} className="flex items-start gap-4 border-b border-[var(--line)] py-5">
      <div className="min-w-0 flex-1">
        <DietMark veg={item.veg} />
        <h3 className="mt-1.5 font-sans! text-[1.02rem] font-bold leading-snug text-charcoal!">{item.name}</h3>
        {item.description && <p className="mt-1 max-w-[46ch] text-sm leading-relaxed text-muted">{item.description}</p>}
        <p className="mt-1.5 font-extrabold tabular-nums text-forest">{inr(item.price)}</p>
        {item.available && (
          <button type="button" onClick={() => useCart.getState().customise({ itemId: item.id })} className="link -mb-2 mt-1 min-h-9 text-sm font-semibold text-muted">
            Add a request<span className="sr-only"> for {item.name}</span>
          </button>
        )}
      </div>
      <div className="flex shrink-0 flex-col items-center gap-2">
        {item.photo && (
          <div className="photo size-[106px] rounded-[3px] sm:size-32">
            <Image src={item.photo.src} alt={`${item.name} (illustrative photograph)`} fill sizes="128px" />
          </div>
        )}
        <AddControl item={item} />
      </div>
    </li>
  );
});
