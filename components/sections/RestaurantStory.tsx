import { ParallaxImage } from "@/components/animations/ParallaxImage";
import { TextReveal } from "@/components/animations/TextReveal";
import { photo } from "@/data/menu";
import { restaurant } from "@/data/restaurant";

export function RestaurantStory() {
  const big = photo("tandoori-chicken");
  const small = photo("naan");
  return (
    <section id="our-restaurant" aria-labelledby="story-h" className="py-20 lg:py-32">
      <div className="wrap grid items-start gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ParallaxImage src={big.src} alt={big.alt} sizes="(max-width: 1024px) 100vw, 700px" className="aspect-[4/5] sm:aspect-[5/4]" />
          <div className="relative z-10 -mt-16 ml-auto w-3/5 sm:-mt-24 sm:w-2/5 lg:-mr-6">
            <ParallaxImage src={small.src} alt={small.alt} sizes="(max-width: 1024px) 60vw, 300px" className="aspect-square border-[8px] border-cream" />
          </div>
          <p className="mt-2 text-xs text-muted">Photographs are illustrative.</p>
        </div>
        <div className="lg:col-span-5 lg:pt-10">
          <TextReveal id="story-h" lines={["A familiar table", "in Marol."]} className="h-section text-[clamp(2.75rem,5.2vw,4.5rem)]!" />
          <p className="mt-6 max-w-[46ch] text-lg leading-relaxed">From aromatic biryanis and slow-cooked Mughlai curries to sizzling starters and Chinese favourites, New Airport Restaurant brings a wide selection of dishes to the neighbourhood of Marol.</p>
          <dl className="mt-8 border-t border-[var(--line)]">
            {([["Dine in", restaurant.services.dineIn], ["Takeaway", restaurant.services.takeaway], ["Delivery", restaurant.services.delivery]] as const).map(([k, v]) => (
              <div key={k} className="grid grid-cols-[6.5rem_1fr] gap-3 border-b border-[var(--line)] py-3.5">
                <dt className="font-serif text-xl text-forest">{k}</dt><dd className="text-sm leading-relaxed text-muted">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
