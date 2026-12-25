"use client";
import { useDeferredValue, useEffect, useMemo, useState } from "react";
import { categories } from "@/data/categories";
import { menu, menuById, recommendedIds } from "@/data/menu";
import { restaurant } from "@/data/restaurant";
import { CartSummary } from "@/components/cart/CartSummary";
import { MenuCategories } from "./MenuCategories";
import { MenuFilters, type Diet } from "./MenuFilters";
import { MenuItem } from "./MenuItem";
import { MenuSearch } from "./MenuSearch";

export function MenuBrowser() {
  const [query, setQuery] = useState("");
  const [diet, setDiet] = useState<Diet>("all");
  const [availableOnly, setAvailableOnly] = useState(false);
  const [active, setActive] = useState<string>("recommended");
  const q = useDeferredValue(query).trim().toLowerCase();

  const sections = useMemo(() => {
    const words = q.split(/\s+/).filter(Boolean);
    return categories.map((c) => {
      // Recommended repeats dishes, so it is hidden while searching to avoid duplicate results.
      const pool = c.id === "recommended" ? (q ? [] : recommendedIds.map((id) => menuById.get(id)!)) : menu.filter((m) => m.category === c.id);
      const items = pool.filter((m) =>
        (diet === "all" || (diet === "veg") === m.veg) &&
        (!availableOnly || m.available) &&
        words.every((w) => `${m.name} ${c.name} ${m.description ?? ""}`.toLowerCase().includes(w)));
      return { ...c, items, count: items.length };
    }).filter((c) => c.count);
  }, [q, diet, availableOnly]);

  const found = sections.reduce((n, s) => (s.id === "recommended" ? n : n + s.count), 0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerWidth >= 1024 ? 160 : 300;
      let current = sections[0]?.id;
      for (const s of sections) if ((document.getElementById(s.id)?.getBoundingClientRect().top ?? Infinity) <= line) current = s.id;
      if (current) setActive(current);
    };
    const onScroll = () => { frame ||= requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(frame); };
  }, [sections]);

  const reset = () => { setQuery(""); setDiet("all"); setAvailableOnly(false); };

  return (
    <div className="wrap pb-24">
      <header className="pb-6 pt-8 lg:pt-14">
        <h1 className="display text-[clamp(3.5rem,11vw,7rem)]">Our menu</h1>
        <p className="mt-3 max-w-[62ch] text-sm leading-relaxed text-muted">{restaurant.priceNoteShort}</p>
        <div className="rule mt-6" />
      </header>

      <div className="sticky top-[var(--header)] z-20 -mx-[1.125rem] space-y-2 border-b border-[var(--line)] bg-cream px-[1.125rem] py-2 lg:static lg:mx-0 lg:flex lg:items-center lg:gap-4 lg:space-y-0 lg:border-0 lg:bg-transparent lg:px-0 lg:pt-0">
        <div className="lg:flex-1"><MenuSearch value={query} onChange={setQuery} /></div>
        <MenuFilters diet={diet} onDiet={setDiet} availableOnly={availableOnly} onAvailable={setAvailableOnly} />
        <div className="lg:hidden"><MenuCategories cats={sections} active={active} layout="row" /></div>
      </div>

      <p role="status" className="sr-only">{found} dishes shown</p>

      <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[220px_minmax(0,1fr)] xl:grid-cols-[220px_minmax(0,1fr)_300px]">
        <aside className="hidden lg:block"><div className="sticky top-[calc(var(--header)+1.5rem)] pt-6"><MenuCategories cats={sections} active={active} layout="column" /></div></aside>
        <div>
          {sections.length === 0 && (
            <div className="py-16 text-center">
              <h2 className="text-3xl">No dishes match {query ? `“${query}”` : "these filters"}</h2>
              <p className="mt-2 text-muted">Try a shorter word such as “biryani” or “paneer”.</p>
              <button type="button" onClick={reset} className="btn btn-primary mt-6">Clear search and filters</button>
            </div>
          )}
          {sections.map((s) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className="scroll-mt-[248px] pt-10 [content-visibility:auto] [contain-intrinsic-block-size:auto_900px] lg:scroll-mt-24">
              <h2 id={`${s.id}-h`} className="flex items-baseline justify-between gap-4 border-b-2 border-forest pb-2 text-4xl">
                {s.name}<span className="font-sans text-sm font-semibold text-muted">{s.count} {s.count === 1 ? "dish" : "dishes"}</span>
              </h2>
              <ul>{s.items.map((item) => <MenuItem key={item.id} item={item} />)}</ul>
            </section>
          ))}
        </div>
        <aside className="hidden xl:block"><div className="sticky top-[calc(var(--header)+1.5rem)] mt-6"><CartSummary /></div></aside>
      </div>
    </div>
  );
}
