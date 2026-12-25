"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { AnimatedLink } from "@/components/animations/AnimatedLink";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { TextReveal } from "@/components/animations/TextReveal";
import { Dialog } from "@/components/ui/Dialog";
import { gallery } from "@/data/gallery";

/* One pattern of six: wide, two portraits, square detail, landscape, full-width. */
const layout = [
  "col-span-2 md:col-span-8 aspect-[16/10]",
  "col-span-1 md:col-span-4 aspect-[3/4] md:aspect-auto",
  "col-span-1 md:col-span-4 aspect-[3/4]",
  "col-span-2 md:col-span-4 aspect-square md:aspect-[3/4]",
  "col-span-2 md:col-span-4 aspect-square md:aspect-[3/4]",
  "col-span-2 md:col-span-12 aspect-[4/3] md:aspect-[21/9]",
];

export function FoodGallery({ full = false }: { full?: boolean }) {
  const shots = full ? gallery : gallery.slice(0, 6);
  const [index, setIndex] = useState<number | null>(null);
  const touch = useRef(0);
  const go = (d: number) => setIndex((i) => (i === null ? i : (i + d + shots.length) % shots.length));
  const current = index === null ? null : shots[index];

  return (
    <section aria-labelledby="gallery-h" className={full ? "pb-24 pt-10" : "py-20 lg:py-28"}>
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-5">
          {full ? <h1 id="gallery-h" className="h-section"><span>Good food.</span> <span>Good company.</span></h1>
            : <TextReveal id="gallery-h" lines={["Good food.", "Good company."]} className="h-section" />}
          {!full && <AnimatedLink href="/gallery">View the gallery <ArrowUpRight size={17} aria-hidden /></AnimatedLink>}
        </div>
        <ul className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-12 md:gap-5">
          {shots.map((g, i) => (
            <li key={g.id} className={`relative ${layout[i % 6]}`}>
              <button type="button" onClick={() => setIndex(i)} className="group absolute inset-0 block" aria-label={`Enlarge: ${g.caption}`}>
                <ImageReveal src={g.src} alt={g.alt} sizes={i % 6 === 0 || i % 6 === 5 ? "(max-width: 768px) 100vw, 1200px" : "(max-width: 768px) 50vw, 420px"} className="absolute! inset-0" />
                <span className="absolute bottom-0 left-0 bg-cream px-3 py-1.5 font-serif text-lg italic text-forest">{g.caption}</span>
              </button>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-xs text-muted">Illustrative photographs under open licences.</p>
      </div>

      <Dialog open={current !== null} onClose={() => setIndex(null)} label="Photograph" className="sheet-fade inset-0 h-dvh w-screen bg-[#10201a]!">
        {current && (
          <div className="flex h-full flex-col text-cream"
            onKeyDown={(e) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); }}
            onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
            onTouchEnd={(e) => { const d = e.changedTouches[0].clientX - touch.current; if (Math.abs(d) > 45) go(d < 0 ? 1 : -1); }}>
            <div className="flex justify-end p-3"><button type="button" onClick={() => setIndex(null)} aria-label="Close photograph" className="grid size-12 place-items-center"><X aria-hidden /></button></div>
            <div className="relative min-h-0 flex-1"><Image src={current.src} alt={current.alt} fill sizes="100vw" className="object-contain" /></div>
            <div className="flex items-center justify-between gap-3 p-3 pb-[calc(.75rem+env(safe-area-inset-bottom))]">
              <button type="button" autoFocus onClick={() => go(-1)} aria-label="Previous photograph" className="grid size-12 place-items-center border border-cream/40"><ArrowLeft aria-hidden /></button>
              <p className="text-center font-serif text-xl italic" aria-live="polite">{current.caption}</p>
              <button type="button" onClick={() => go(1)} aria-label="Next photograph" className="grid size-12 place-items-center border border-cream/40"><ArrowRight aria-hidden /></button>
            </div>
          </div>
        )}
      </Dialog>
    </section>
  );
}
