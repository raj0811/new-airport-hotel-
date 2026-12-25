"use client";
import { useEffect, useRef } from "react";
import { gsap, MOTION } from "./gsap";

/** Heading whose lines rise out of a mask. */
export function TextReveal({ lines, className = "", id }: { lines: string[]; className?: string; id?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION, () => {
      gsap.from(ref.current!.querySelectorAll("span > span"), { yPercent: 105, duration: 0.9, ease: "power3.out", stagger: 0.08, scrollTrigger: { trigger: ref.current, start: "top 90%", once: true } });
    });
    return () => mm.revert();
  }, []);
  return (
    <h2 ref={ref} id={id} className={className} aria-label={lines.join(" ")}>
      {lines.map((line) => (
        <span key={line} aria-hidden="true" className="-mb-[.1em] block overflow-hidden pb-[.1em]">
          <span className="block">{line}</span>
        </span>
      ))}
    </h2>
  );
}
