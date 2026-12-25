"use client";
import { Minus, Plus } from "lucide-react";
import { motion } from "motion/react";

export function QuantitySelector({ qty, name, onMinus, onPlus }: { qty: number; name: string; onMinus: () => void; onPlus: () => void }) {
  return (
    <div className="inline-flex h-11 items-center rounded-[2px] border border-forest bg-forest text-cream">
      <button type="button" className="grid h-full w-10 place-items-center" onClick={onMinus} aria-label={`Remove one ${name}`}><Minus size={16} aria-hidden /></button>
      <motion.span key={qty} initial={{ scale: 1.35 }} animate={{ scale: 1 }} className="min-w-7 text-center text-sm font-bold tabular-nums" aria-live="polite">{qty}</motion.span>
      <button type="button" className="grid h-full w-10 place-items-center" onClick={onPlus} aria-label={`Add one more ${name}`}><Plus size={16} aria-hidden /></button>
    </div>
  );
}
