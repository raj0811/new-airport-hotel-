"use client";
import { Search, X } from "lucide-react";

export function MenuSearch({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div className="relative">
      <Search size={18} aria-hidden className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
      <input type="search" name="q" autoComplete="off" enterKeyHint="search" aria-label="Search the menu" value={value} onChange={(e) => onChange(e.target.value)}
        placeholder="Search for biryani, kebabs, curries…" className="field pl-11! pr-12! [&::-webkit-search-cancel-button]:hidden" />
      {value && <button type="button" onClick={() => onChange("")} aria-label="Clear search" className="absolute right-0.5 top-0.5 grid size-11 place-items-center"><X size={18} aria-hidden /></button>}
    </div>
  );
}
