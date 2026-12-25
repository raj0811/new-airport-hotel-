"use client";
export type Diet = "all" | "veg" | "nonveg";
const diets: [Diet, string][] = [["all", "All"], ["veg", "Veg"], ["nonveg", "Non-Veg"]];

export function MenuFilters({ diet, onDiet, availableOnly, onAvailable }: { diet: Diet; onDiet: (d: Diet) => void; availableOnly: boolean; onAvailable: (v: boolean) => void }) {
  const cls = (on: boolean) => `min-h-11 px-4 text-sm font-bold transition-colors ${on ? "bg-forest text-cream" : "text-forest hover:bg-pistachio"}`;
  return (
    <div className="flex flex-wrap gap-2">
      <div role="group" aria-label="Diet" className="flex divide-x divide-forest/30 border border-forest/30">
        {diets.map(([id, label]) => <button key={id} type="button" aria-pressed={diet === id} onClick={() => onDiet(id)} className={cls(diet === id)}>{label}</button>)}
      </div>
      <button type="button" aria-pressed={availableOnly} onClick={() => onAvailable(!availableOnly)} className={`border border-forest/30 ${cls(availableOnly)}`}>Available</button>
    </div>
  );
}
