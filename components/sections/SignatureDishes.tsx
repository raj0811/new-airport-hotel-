"use client";
import Image from "next/image";
import { useRef } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { AnimatedLink } from "@/components/animations/AnimatedLink";
import { TextReveal } from "@/components/animations/TextReveal";
import { AddControl } from "@/components/menu/AddControl";
import { DietMark } from "@/components/ui/Icons";
import { menuById, signatureIds } from "@/data/menu";
import { restaurant } from "@/data/restaurant";
import { inr } from "@/lib/currency";

const shapes = [
  "w-[82vw] sm:w-[520px] aspect-[4/5] sm:aspect-square",
  "w-[68vw] sm:w-[340px] aspect-[3/4]",
  "w-[78vw] sm:w-[460px] aspect-[4/3]",
];

export function SignatureDishes() {
  const rail = useRef<HTMLUListElement>(null);
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);
  const step = (dir: number) => rail.current?.scrollBy({ left: dir * Math.min(520, rail.current.clientWidth * 0.8), behavior: "smooth" });
  const end = () => { drag.current = null; rail.current?.classList.add("snap-x"); };

  return (
    <section aria-labelledby="signature-h" className="py-20 lg:py-32">
      <div className="wrap flex flex-wrap items-end justify-between gap-6">
        <TextReveal id="signature-h" lines={["From our", "kitchen."]} className="h-section" />
        <div className="flex items-center gap-3">
          <AnimatedLink href="/menu" className="mr-4">View Full Menu <ArrowUpRight size={17} aria-hidden /></AnimatedLink>
          <button type="button" onClick={() => step(-1)} aria-label="Previous dishes" className="grid size-12 place-items-center border border-forest text-forest hover:bg-pistachio"><ArrowLeft size={18} aria-hidden /></button>
          <button type="button" onClick={() => step(1)} aria-label="Next dishes" className="grid size-12 place-items-center border border-forest text-forest hover:bg-pistachio"><ArrowRight size={18} aria-hidden /></button>
        </div>
      </div>

      <ul ref={rail} tabIndex={0} aria-label="Signature dishes, scrollable" data-lenis-prevent-horizontal
        className="chips mt-10 flex snap-x items-start gap-5 overflow-x-auto scroll-px-[max(1.125rem,calc((100vw-1280px)/2+3rem))] px-[max(1.125rem,calc((100vw-1280px)/2+3rem))] pb-2 lg:cursor-grab lg:gap-8"
        onPointerDown={(e) => { if (e.pointerType === "mouse" && !(e.target as Element).closest("button,a")) drag.current = { x: e.clientX, left: e.currentTarget.scrollLeft, moved: false }; }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (!d) return;
          if (Math.abs(e.clientX - d.x) > 4) { d.moved = true; e.currentTarget.classList.remove("snap-x"); }
          e.currentTarget.scrollLeft = d.left - (e.clientX - d.x);
        }}
        onPointerUp={end} onPointerLeave={end}>
        {signatureIds.map((id, i) => {
          const item = menuById.get(id)!;
          const p = item.photo!;
          return (
            <li key={id} className={`shrink-0 snap-start ${shapes[i % 3].split(" ").filter((c) => !c.includes("aspect")).join(" ")}`}>
              <figure>
                <div className={`photo zoom ${shapes[i % 3].split(" ").filter((c) => c.includes("aspect")).join(" ")}`}>
                  <Image src={p.src} alt={`${item.name} (illustrative photograph)`} fill sizes="(max-width: 640px) 82vw, 520px" draggable={false} />
                </div>
                <figcaption className="pt-4">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-[1.9rem] leading-tight">{item.name}</h3>
                    <p className="font-extrabold tabular-nums text-forest">{inr(item.price)}</p>
                  </div>
                  <p className="mt-1 min-h-10 text-sm text-muted">{item.description}</p>
                  <div className="mt-3 flex items-center justify-between gap-3"><DietMark veg={item.veg} /><AddControl item={item} /></div>
                </figcaption>
              </figure>
            </li>
          );
        })}
      </ul>
      <p className="wrap mt-6 text-xs leading-relaxed text-muted">{restaurant.priceNote} Photographs are illustrative.</p>
    </section>
  );
}
