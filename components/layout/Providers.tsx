"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap, ScrollTrigger, MOTION } from "@/components/animations/gsap";
import { useCart } from "@/store/cartStore";

export function Providers() {
  const path = usePathname();

  useEffect(() => {
    Promise.resolve(useCart.persist.rehydrate()).then(() => useCart.setState({ hydrated: true }));
    // Keep two open tabs in step.
    const sync = (e: StorageEvent) => { if (e.key === "nar-cart") void useCart.persist.rehydrate(); };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  // Gentle smooth scrolling on desktop, never on the ordering pages.
  useEffect(() => {
    if (path === "/menu" || path === "/checkout") return;
    if (!window.matchMedia(`${MOTION} and (pointer: fine)`).matches) return;
    const lenis = new Lenis({ lerp: 0.14, anchors: { offset: -76 } });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    return () => { gsap.ticker.remove(tick); lenis.destroy(); };
  }, [path]);

  return null;
}
