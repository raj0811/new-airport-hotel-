"use client";
import Link from "next/link";
import { useRef } from "react";
import { gsap, MOTION } from "./gsap";

/** Underlined text link that leans toward a mouse pointer. */
export function AnimatedLink({ href, children, className = "" }: { href: string; children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const move = (x: number, y: number) => {
    if (window.matchMedia(MOTION).matches) gsap.to(ref.current, { x, y, duration: 0.4, ease: "power3.out" });
  };
  return (
    <Link
      ref={ref}
      href={href}
      className={`link inline-flex min-h-11 items-center gap-2 font-bold text-forest ${className}`}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        move((e.clientX - r.left - r.width / 2) * 0.12, (e.clientY - r.top - r.height / 2) * 0.25);
      }}
      onPointerLeave={() => move(0, 0)}
    >
      {children}
    </Link>
  );
}
