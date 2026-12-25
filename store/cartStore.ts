"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { menuById, type MenuItem } from "@/data/menu";

export type CartLine = { key: string; itemId: string; qty: number; spice?: string; note?: string };
const MAX_QTY = 50;
const keyOf = (itemId: string, spice?: string, note?: string) => [itemId, spice ?? "", (note ?? "").trim().toLowerCase()].join("|");

type CartState = {
  lines: CartLine[];
  instructions: string;
  open: boolean;
  hydrated: boolean;
  customising: { itemId: string; key?: string } | null;
  add: (itemId: string, spice?: string, note?: string, qty?: number) => void;
  setQty: (key: string, qty: number) => void;
  /** Removes one unit of an item, taking from the most recently added line. */
  decrementItem: (itemId: string) => void;
  edit: (key: string, spice?: string, note?: string) => void;
  clear: () => void;
  setInstructions: (v: string) => void;
  setOpen: (v: boolean) => void;
  customise: (v: CartState["customising"]) => void;
};

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      instructions: "",
      open: false,
      hydrated: false,
      customising: null,
      add: (itemId, spice, note, qty = 1) =>
        set((s) => {
          if (!menuById.get(itemId)?.available) return s;
          const key = keyOf(itemId, spice, note);
          const found = s.lines.find((l) => l.key === key);
          return {
            lines: found
              ? s.lines.map((l) => (l.key === key ? { ...l, qty: Math.min(MAX_QTY, l.qty + qty) } : l))
              : [...s.lines, { key, itemId, qty, spice, note: note?.trim() || undefined }],
          };
        }),
      setQty: (key, qty) =>
        set((s) => ({
          lines: qty <= 0 ? s.lines.filter((l) => l.key !== key) : s.lines.map((l) => (l.key === key ? { ...l, qty: Math.min(MAX_QTY, qty) } : l)),
        })),
      decrementItem: (itemId) =>
        set((s) => {
          const last = [...s.lines].reverse().find((l) => l.itemId === itemId);
          if (!last) return s;
          return { lines: s.lines.flatMap((l) => (l !== last ? [l] : l.qty > 1 ? [{ ...l, qty: l.qty - 1 }] : [])) };
        }),
      edit: (key, spice, note) =>
        set((s) => {
          const old = s.lines.find((l) => l.key === key);
          if (!old) return s;
          const next = keyOf(old.itemId, spice, note);
          if (next === key) return s;
          const twin = s.lines.find((l) => l.key === next);
          if (twin) return { lines: s.lines.filter((l) => l !== old).map((l) => (l === twin ? { ...l, qty: Math.min(MAX_QTY, l.qty + old.qty) } : l)) };
          return { lines: s.lines.map((l) => (l === old ? { ...l, key: next, spice, note: note?.trim() || undefined } : l)) };
        }),
      clear: () => set({ lines: [], instructions: "" }),
      setInstructions: (instructions) => set({ instructions }),
      setOpen: (open) => set({ open }),
      customise: (customising) => set({ customising }),
    }),
    {
      name: "nar-cart",
      version: 1,
      skipHydration: true,
      partialize: (s) => ({ lines: s.lines, instructions: s.instructions }),
      // Drop anything that no longer matches the menu (or was tampered with).
      merge: (saved, current) => {
        const data = (saved ?? {}) as Partial<CartState>;
        const lines = Array.isArray(data.lines) ? data.lines.filter((l) => menuById.has(l?.itemId) && Number.isInteger(l.qty) && l.qty > 0) : [];
        return { ...current, lines, instructions: typeof data.instructions === "string" ? data.instructions : "" };
      },
    },
  ),
);

export type PricedLine = CartLine & { item: MenuItem; total: number };
export const priceLines = (lines: CartLine[]): PricedLine[] =>
  lines.flatMap((l) => {
    const item = menuById.get(l.itemId);
    return item ? [{ ...l, item, total: item.price * l.qty }] : [];
  });
export const totals = (lines: CartLine[]) =>
  priceLines(lines).reduce((t, l) => ({ count: t.count + l.qty, subtotal: t.subtotal + l.total }), { count: 0, subtotal: 0 });
