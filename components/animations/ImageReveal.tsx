"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap, MOTION } from "./gsap";

type Props = { src: string; alt: string; sizes: string; className?: string; parallax?: boolean };

/** Curtain reveal on scroll, with optional slow movement inside the frame. */
export function ImageReveal({ src, alt, sizes, className = "", parallax }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION, () => {
      const el = ref.current!;
      gsap.fromTo(el, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 1, ease: "power3.inOut", scrollTrigger: { trigger: el, start: "top 88%", once: true } });
      if (parallax) gsap.fromTo(el.querySelector("img"), { yPercent: -6, scale: 1.14 }, { yPercent: 6, scale: 1.14, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
    });
    return () => mm.revert();
  }, [parallax]);
  return (
    <div ref={ref} className={`photo ${parallax ? "" : "zoom"} ${className}`}>
      <Image src={src} alt={alt} fill sizes={sizes} />
    </div>
  );
}
