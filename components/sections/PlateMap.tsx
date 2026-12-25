"use client";
import { useEffect, useRef } from "react";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { gsap, ScrollTrigger, MOTION } from "@/components/animations/gsap";
import { buildings, door, drain, lanes, main, metro, roads, route, station, trees } from "./mapGeometry";

if (typeof window !== "undefined") gsap.registerPlugin(MotionPathPlugin);

const ink = "var(--color-forest)";
const clay = "var(--color-terracotta)";
const gold = "var(--color-gold)";
const paper = "var(--plate-paper)";
const beige = "var(--plate-beige)";
const serif = "var(--font-serif)";
const sans = "var(--font-sans)";
/* Where the scooter waits, just short of the door. */
const PARK = 0.76;

const round = { fill: "none", strokeLinecap: "round", strokeLinejoin: "round" } as const;

/**
 * The neighbourhood drawn on a dinner plate. Streets and building outlines are real
 * (OpenStreetMap); the storefront, scooter, trees and handi are illustration.
 * The finished picture is the default, so it reads fully without JavaScript or motion.
 */
export function PlateMap() {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = ref.current!;
    const mm = gsap.matchMedia();
    mm.add(MOTION, () => {
      const q = gsap.utils.selector(svg);
      const path = svg.querySelector<SVGPathElement>("#plate-route")!;
      gsap.set(q(".draw"), { strokeDasharray: 1, strokeDashoffset: 1 });
      gsap.set(q(".name"), { autoAlpha: 0, y: 14 });
      gsap.set(q(".scooter"), { autoAlpha: 0 });

      const trip = gsap.timeline({ paused: true });
      trip.to(q(".draw"), { strokeDashoffset: 0, duration: 1.5, ease: "power2.inOut" })
        .to(q(".scooter"), { autoAlpha: 1, duration: 0.25 }, 0.5)
        .fromTo(q(".scooter"), { x: 0, y: 0 }, { duration: 2.8, ease: "power1.inOut", immediateRender: true, motionPath: { path, start: 0, end: PARK } }, 0.5)
        .to(q(".name"), { autoAlpha: 1, y: 0, duration: 0.7, ease: "power3.out" }, ">-0.1");

      // Idle movement runs only while the plate is on screen.
      const idle = gsap.timeline({ paused: true });
      idle.fromTo(q(".pulse"), { scale: 0.5, opacity: 0.8, transformOrigin: "50% 50%" }, { scale: 2.1, opacity: 0, duration: 2.2, ease: "power1.out", repeat: -1 }, 0);
      q(".steam").forEach((el, i) => {
        idle.fromTo(el, { y: 6, opacity: 0 }, { keyframes: [{ y: -3, opacity: 0.85 }, { y: -14, opacity: 0 }], duration: 2.6, ease: "none", repeat: -1 }, i * 0.7);
      });

      ScrollTrigger.create({ trigger: svg, start: "top 72%", once: true, onEnter: () => trip.play() });
      ScrollTrigger.create({ trigger: svg, start: "top bottom", end: "bottom top", onToggle: (t) => (t.isActive ? idle.play() : idle.pause()) });
    });
    return () => mm.revert();
  }, []);

  return (
    <svg ref={ref} viewBox="0 0 800 800" aria-hidden="true" className="block h-auto w-full"
      style={{ "--plate-paper": "#fdfbf5", "--plate-beige": "#eae1cd", "--plate-shade": "#d9cdb0" } as React.CSSProperties}>
      <defs>
        <clipPath id="plate-well"><circle cx="400" cy="400" r="330" /></clipPath>
        <mask id="plate-reveal" maskUnits="userSpaceOnUse" x="0" y="0" width="800" height="800">
          <path className="draw" d={route} pathLength={1} {...round} stroke="#fff" strokeWidth="18" />
        </mask>
        <path id="plate-road-name" d="M498 450 L736 543" />
        <path id="plate-rim-name" d="M43 400 A357 357 0 0 0 757 400" />
      </defs>

      {/* The plate: rim, two hairline rings and the well */}
      <ellipse cx="400" cy="414" rx="386" ry="382" fill={ink} opacity=".07" />
      <circle cx="400" cy="400" r="392" fill={paper} stroke={ink} strokeWidth="1.5" />
      <circle cx="400" cy="400" r="378" fill="none" stroke={ink} strokeWidth="5" />
      <circle cx="400" cy="400" r="369" fill="none" stroke={gold} strokeWidth="1.5" />
      <circle cx="400" cy="400" r="362" fill="none" stroke={ink} strokeWidth="7" strokeDasharray="1 17.95" opacity=".22" />
      <circle cx="400" cy="400" r="330" fill={beige} stroke={ink} strokeWidth="1.5" />
      <circle cx="400" cy="400" r="337" fill="none" stroke={gold} strokeWidth="1" />

      <text className="max-sm:text-[25px]" fill={ink} fontFamily={sans} fontSize="18" fontWeight="700" letterSpacing="5">
        <textPath href="#plate-rim-name" startOffset="50%" textAnchor="middle">MAROL NAKA, ANDHERI EAST</textPath>
      </text>
      <g transform="translate(400 46)" fill={ink}>
        <rect x="-17" y="-18" width="34" height="34" fill={paper} />
        <text textAnchor="middle" y="9" fontFamily={serif} fontSize="28">N</text>
        <path d="M0 -26 L5 -15 L-5 -15 Z" />
      </g>

      {/* Streets and buildings */}
      <g clipPath="url(#plate-well)">
        <path d={buildings} fill="var(--plate-shade)" stroke={ink} strokeWidth="1" strokeOpacity=".28" />
        <path d={drain} {...round} stroke="var(--color-pistachio)" strokeWidth="9" />
        <path d={lanes} {...round} stroke={paper} strokeWidth="6" />
        <path d={roads} {...round} stroke={ink} strokeOpacity=".3" strokeWidth="17" />
        <path d={main} {...round} stroke={ink} strokeOpacity=".3" strokeWidth="27" />
        <path d={roads} {...round} stroke={paper} strokeWidth="14" />
        <path d={main} {...round} stroke={paper} strokeWidth="24" />
        <path d={metro} {...round} stroke={ink} strokeWidth="2" strokeDasharray="12 7" opacity=".55" />
        {trees.map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y}) scale(${i % 3 === 0 ? 1.2 : 0.95})`} stroke={ink} strokeWidth="1.3">
            <path d="M0 4 V15" fill="none" />
            <circle cy="-4" r="10" fill="var(--color-pistachio)" />
            <path d="M0 4 V-8 M0 -1 L5 -6" fill="none" opacity=".6" />
          </g>
        ))}
      </g>

      <text className="max-sm:hidden" fill={ink} fontFamily={sans} fontSize="15" fontWeight="700" letterSpacing="2" stroke={paper} strokeWidth="5" paintOrder="stroke">
        <textPath href="#plate-road-name" startOffset="50%" textAnchor="middle">ANDHERI–KURLA ROAD</textPath>
      </text>

      {/* Walking route from the metro */}
      <path id="plate-route" d={route} fill="none" stroke="none" />
      <path d={route} {...round} stroke={clay} strokeWidth="6" strokeDasharray="2 13" mask="url(#plate-reveal)" />

      {/* Airport Road station */}
      <g transform={`translate(${station.x} ${station.y})`}>
        <circle r="19" fill={ink} stroke={paper} strokeWidth="3" />
        <text y="8" textAnchor="middle" fill={paper} fontFamily={sans} fontSize="22" fontWeight="800">M</text>
        <g fill={ink} textAnchor="middle" stroke={beige} strokeWidth="6" paintOrder="stroke" strokeLinejoin="round">
          <text x="-20" y="-58" className="max-sm:text-[43px] max-sm:[translate:-4px_128px]" fontFamily={serif} fontSize="31">Airport Road</text>
          <text x="-20" y="-33" className="max-sm:text-[27px] max-sm:[translate:-4px_138px]" fontFamily={sans} fontSize="18" fontWeight="700">Metro station</text>
        </g>
      </g>

      <Storefront x={586} y={380} />
      <Handi x={678} y={384} />

      {/* Destination: pulse and a fork-and-spoon pin */}
      <g transform={`translate(${door.x} ${door.y})`}>
        <circle className="pulse" r="20" fill="none" stroke={clay} strokeWidth="2.5" opacity=".5" />
        <ellipse rx="11" ry="4" fill={ink} opacity=".25" />
        <path d="M0 0 C-8 -18 -28 -28 -28 -50 A28 28 0 1 1 28 -50 C28 -28 8 -18 0 0 Z" fill={clay} stroke={paper} strokeWidth="3" />
        <circle cy="-50" r="19" fill={paper} />
        <g {...round} stroke={ink} strokeWidth="2.6">
          <path d="M-11 -62 V-55 Q-11 -51 -7 -51 Q-3 -51 -3 -55 V-62 M-7 -62 V-38" />
          <ellipse cx="7" cy="-56" rx="5" ry="7" />
          <path d="M7 -49 V-38" />
        </g>
      </g>

      {/* Scooter: drawn around the point where its wheels meet the road */}
      <g className="scooter" transform="translate(440 408)"><Scooter /></g>

      <g className="name">
        <rect x="296" y="196" width="376" height="62" fill={paper} stroke={ink} strokeWidth="1.5" />
        <rect x="301" y="201" width="366" height="52" fill="none" stroke={gold} />
        <path d="M497 258 L506 270 L515 258" fill={paper} stroke={ink} strokeWidth="1.5" />
        <text className="max-sm:text-[39px]" x="484" y="238" textAnchor="middle" fill={ink} fontFamily={serif} fontSize="35">New Airport Restaurant</text>
      </g>
    </svg>
  );
}

function Storefront({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`} stroke={ink} strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx="6" cy="2" rx="68" ry="7" fill={ink} opacity=".12" stroke="none" />
      {/* side wall, front and parapet */}
      <path d="M48 0 L64 -12 V-92 L48 -82 Z" fill="var(--plate-shade)" />
      <path d="M-52 0 V-82 H48 V0 Z" fill={paper} />
      <path d="M-56 -82 H52 L68 -93 H-40 Z" fill={beige} />
      <path d="M-44 -76 H40 V-58 H-44 Z" fill={ink} />
      <text x="-2" y="-62" textAnchor="middle" fill="var(--color-cream)" stroke="none" fontFamily={serif} fontSize="15" fontStyle="italic">Restaurant</text>
      {/* scalloped awning */}
      <path d="M-52 -54 H48 L56 -38 H-60 Z" fill={clay} />
      <path d="M-35 -54 L-41 -38 M-17 -54 L-22 -38 M1 -54 L-2 -38 M19 -54 L18 -38 M34 -54 L37 -38" stroke={paper} strokeWidth="6" />
      <path d="M-60 -38 q7.25 9 14.5 0 q7.25 9 14.5 0 q7.25 9 14.5 0 q7.25 9 14.5 0 q7.25 9 14.5 0 q7.25 9 14.5 0 q7.25 9 14.5 0 q7.25 9 14.5 0" fill={paper} />
      {/* arched door and windows */}
      <path d="M-12 0 V-20 A10 10 0 0 1 8 -20 V0 Z" fill="var(--color-pistachio)" />
      <path d="M-44 -6 V-21 A10 8 0 0 1 -22 -21 V-6 Z M18 -6 V-21 A10 8 0 0 1 40 -21 V-6 Z" fill={beige} />
      <path d="M-33 -29 V-6 M29 -29 V-6" fill="none" strokeWidth="1" />
      <path d="M-58 0 H56" fill="none" />
    </g>
  );
}

function Handi({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`} stroke={ink} strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">
      <ellipse cy="2" rx="28" ry="4" fill={ink} opacity=".12" stroke="none" />
      <path d="M-20 -26 C-34 -12 -22 0 0 0 C22 0 34 -12 20 -26 Z" fill={clay} />
      <path d="M-23 -27 H23 V-32 H-23 Z" fill={gold} />
      <path d="M-18 -32 Q0 -46 18 -32 Z" fill={clay} />
      <circle cy="-42" r="3.5" fill={gold} />
      <path d="M-22 -13 Q0 -7 22 -13" fill="none" stroke={gold} />
      {[-12, 1, 13].map((sx, i) => (
        <path key={sx} className="steam" d={`M${sx} -52 c-6 -7 6 -11 0 -18 s5 -10 1 -15`} fill="none" strokeWidth="1.6" opacity={i === 1 ? 0.7 : 0.45} />
      ))}
    </g>
  );
}

function Scooter() {
  return (
    <g stroke={ink} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cy="1" rx="34" ry="3.5" fill={ink} opacity=".14" stroke="none" />
      {/* delivery box with a handi mark */}
      <path d="M-34 -46 H-8 V-24 H-34 Z" fill={clay} />
      <path d="M-27 -35 q6 9 12 0 Z M-28 -36 H-14" fill="none" stroke={paper} strokeWidth="1.6" />
      {/* body, seat, front shield and handlebar */}
      <path d="M-33 -10 C-33 -24 -22 -24 -8 -24 L-2 -24 L4 -11 H14 L20 -36 L26 -35 C28 -26 30 -18 32 -11 L24 -8 H-24 Z" fill="var(--color-pistachio)" />
      <path d="M-10 -27 H3" strokeWidth="5" fill="none" />
      <path d="M20 -36 L17 -45 H11" fill="none" />
      <circle cx="-21" cy="-8" r="8" fill={paper} />
      <circle cx="24" cy="-8" r="8" fill={paper} />
      <circle cx="-21" cy="-8" r="2" fill={ink} />
      <circle cx="24" cy="-8" r="2" fill={ink} />
    </g>
  );
}
