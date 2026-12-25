"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap, MOTION } from "@/components/animations/gsap";
import { photo } from "@/data/menu";
import { WhatsAppIcon } from "@/components/ui/Icons";

const delay = (s: number) => ({ animationDelay: `${s}s` });

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const spread = photo("spread");

  // Signature transition: the hero photograph opens to the full width as the page scrolls.
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(`${MOTION} and (min-width: 1024px)`, () => {
      const q = gsap.utils.selector(ref);
      const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: ref.current, start: "top 64px", end: "+=55%", scrub: true } });
      tl.fromTo(q(".hero-media"), { clipPath: "inset(24px 0% 56px 50%)" }, { clipPath: "inset(0px 0% 0px 0%)" }, 0)
        .fromTo(q(".hero-pan"), { xPercent: 25 }, { xPercent: 0 }, 0)
        .to(q(".hero-copy"), { autoAlpha: 0, y: -40, duration: 0.6 }, 0);
      gsap.set(q(".hero-pan"), { x: 0 });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={ref} className="hero" aria-label="Welcome">
      <div className="hero-copy wrap flex flex-col justify-center pb-8 pt-5 lg:h-full lg:pb-14 lg:pt-0">
        <div className="lg:w-[47%]">
          <p className="label hero-in">Marol • Mumbai</p>
          <h1 className="display mt-4 text-[clamp(3.9rem,17vw,6rem)] lg:text-[clamp(4.5rem,8.2vw,7.5rem)]">
            <span className="hero-line"><span>New Airport</span></span>
            <span className="hero-line pl-[.55em] italic"><span style={delay(0.08)}>Restaurant.</span></span>
          </h1>
          <div className="rule hero-in mt-6 max-w-sm" style={delay(0.2)} />
          <p className="hero-in mt-5 font-serif text-[clamp(1.6rem,3vw,2.2rem)] leading-tight text-forest" style={delay(0.24)}>Mumbai favourites, served fresh.</p>
          <p className="hero-in mt-3 max-w-[44ch] leading-relaxed text-muted" style={delay(0.3)}>Mughlai classics, fragrant biryanis, smoky kebabs and Chinese favourites in the heart of Marol.</p>
          <div className="hero-in mt-6 flex flex-wrap gap-3 max-sm:grid max-sm:grid-cols-[1fr_1.3fr] max-sm:gap-2 max-sm:[&>a]:px-2 max-sm:[&>a]:text-[.82rem]" style={delay(0.36)}>
            <Link href="/menu" className="btn btn-primary">Explore Menu <ArrowUpRight size={17} aria-hidden /></Link>
            <Link href="/checkout" className="btn btn-ghost"><WhatsAppIcon /> Order on WhatsApp</Link>
          </div>
        </div>
      </div>
      <figure className="hero-media">
        <div className="hero-pan">
          <div className="hero-reveal">
            <Image src={spread.src} alt={spread.alt} fill preload sizes="100vw" />
          </div>
        </div>
      </figure>
      <p className="hero-caption flex items-center justify-between gap-4 px-[clamp(1.125rem,4vw,3rem)] py-3 text-xs text-muted">
        <span className="label">01 / From the kitchen</span>
        <span className="text-right">A Mughlai spread, illustrative photograph</span>
      </p>
    </section>
  );
}
