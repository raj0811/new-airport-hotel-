import Link from "next/link";
import { categories } from "@/data/categories";
import { menu } from "@/data/menu";

/** The whole menu at a glance, set like the contents of a printed card. */
export function MenuIndex() {
  return (
    <section aria-labelledby="index-h" className="bg-pistachio py-16 lg:py-24">
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_2fr]">
        <div>
          <h2 id="index-h" className="text-5xl lg:text-6xl">What are you having?</h2>
          <p className="mt-4 max-w-[34ch] text-muted">{menu.length} dishes. Jump straight to a section and add what you like.</p>
          <Link href="/menu" className="btn btn-primary mt-6">View Full Menu</Link>
        </div>
        <ul className="columns-1 gap-12 sm:columns-2">
          {categories.filter((c) => c.id !== "recommended").map((c) => (
            <li key={c.id} className="break-inside-avoid">
              <Link href={`/menu#${c.id}`} className="group flex min-h-12 items-baseline gap-3 py-2">
                <span className="font-serif text-2xl text-forest group-hover:italic">{c.name}</span>
                <span aria-hidden className="flex-1 border-b border-dotted border-forest/40" />
                <span className="text-sm font-bold tabular-nums text-forest">{menu.filter((m) => m.category === c.id).length}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
