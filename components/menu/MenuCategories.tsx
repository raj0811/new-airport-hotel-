"use client";
import { useEffect, useRef } from "react";

type Cat = { id: string; name: string; count: number };

export function MenuCategories({ cats, active, layout }: { cats: Cat[]; active: string; layout: "row" | "column" }) {
  const ref = useRef<HTMLUListElement>(null);
  useEffect(() => {
    // Keep the highlighted category visible without moving the page.
    const list = ref.current;
    const el = list?.querySelector<HTMLElement>(`[data-cat="${active}"]`);
    if (!list || !el) return;
    if (layout === "row") list.scrollTo({ left: el.offsetLeft - list.clientWidth / 2 + el.clientWidth / 2, behavior: "smooth" });
    else if (el.offsetTop < list.scrollTop || el.offsetTop + el.clientHeight > list.scrollTop + list.clientHeight) list.scrollTo({ top: el.offsetTop - list.clientHeight / 2, behavior: "smooth" });
  }, [active, layout]);
  const row = layout === "row";
  return (
    <nav aria-label="Menu categories">
      <ul ref={ref} className={row ? "chips relative -mx-[1.125rem] flex gap-2 overflow-x-auto px-[1.125rem]" : "relative max-h-[calc(100dvh-var(--header)-3rem)] overflow-y-auto pr-2"}>
        {cats.map((c) => {
          const on = c.id === active;
          return (
            <li key={c.id} data-cat={c.id} className="shrink-0">
              <a href={`#${c.id}`} aria-current={on ? "true" : undefined}
                className={row
                  ? `flex min-h-11 items-center whitespace-nowrap border px-4 text-sm font-bold ${on ? "border-forest bg-forest text-cream" : "border-forest/25 text-forest"}`
                  : `flex min-h-10 items-center justify-between gap-3 border-l-2 pl-3 text-sm ${on ? "border-terracotta font-extrabold text-forest" : "border-transparent font-medium text-muted hover:text-forest"}`}>
                <span>{c.name}</span>{!row && <span className="tabular-nums text-muted">{c.count}</span>}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
