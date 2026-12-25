"use client";
import { useState } from "react";
import { X } from "lucide-react";
import { Dialog } from "@/components/ui/Dialog";
import { menuById, type MenuItem } from "@/data/menu";
import { useCart } from "@/store/cartStore";

const noSpice = new Set(["beverages", "desserts", "breads", "salads", "accompaniments"]);
export const spiceOptions = ["As usual", "Less spicy", "Extra spicy"];

export function ItemCustomization() {
  const target = useCart((s) => s.customising);
  const close = () => useCart.getState().customise(null);
  const item = target ? menuById.get(target.itemId) : undefined;
  return (
    <Dialog open={!!item} onClose={close} label={item ? `Requests for ${item.name}` : "Requests"} className="sheet-fade inset-x-0 bottom-0 top-auto mx-auto w-full max-w-md md:inset-0 md:m-auto md:h-fit">
      {item && <Form key={target!.key ?? item.id} item={item} lineKey={target!.key} close={close} />}
    </Dialog>
  );
}

function Form({ item, lineKey, close }: { item: MenuItem; lineKey?: string; close: () => void }) {
  const line = useCart((s) => s.lines.find((l) => l.key === lineKey));
  const [spice, setSpice] = useState(line?.spice ?? spiceOptions[0]);
  const [note, setNote] = useState(line?.note ?? "");
  return (
    <form className="space-y-5 p-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))]" onSubmit={(e) => {
      e.preventDefault();
      const s = spice === spiceOptions[0] ? undefined : spice;
      const cart = useCart.getState();
      if (lineKey) cart.edit(lineKey, s, note); else cart.add(item.id, s, note);
      close();
    }}>
      <div className="flex items-start justify-between gap-4">
        <h2 className="text-3xl leading-tight">{item.name}</h2>
        <button type="button" onClick={close} className="grid size-11 shrink-0 place-items-center" aria-label="Close"><X size={20} aria-hidden /></button>
      </div>
      {!noSpice.has(item.category) && (
        <fieldset>
          <legend className="mb-2 text-sm font-bold">Spice level</legend>
          <div className="flex flex-wrap gap-2">
            {spiceOptions.map((o) => (
              <label key={o} className={`flex min-h-11 cursor-pointer items-center border px-4 text-sm font-semibold has-focus-visible:outline-2 has-focus-visible:outline-terracotta ${spice === o ? "border-forest bg-forest text-cream" : "border-forest/30"}`}>
                <input type="radio" name="spice" value={o} checked={spice === o} onChange={() => setSpice(o)} className="sr-only" />{o}
              </label>
            ))}
          </div>
        </fieldset>
      )}
      <label className="block text-sm font-bold">
        Note for the kitchen
        <textarea className="field mt-2 font-normal" rows={2} maxLength={140} value={note} onChange={(e) => setNote(e.target.value)} placeholder="e.g. no onion…" />
      </label>
      <p className="text-sm text-muted">Requests are subject to the kitchen’s confirmation.</p>
      <button type="submit" className="btn btn-primary w-full">{lineKey ? "Save request" : "Add to order"}</button>
    </form>
  );
}
