import { photo } from "./menu";

/** Replace these with the restaurant's own photographs (put files in public/restaurant). */
export const gallery = [
  { ...photo("seekh-kebab"), caption: "Seekh over charcoal" },
  { ...photo("butter-chicken-naan"), caption: "Butter chicken and naan" },
  { ...photo("falooda"), caption: "Falooda" },
  { ...photo("chicken-biryani"), caption: "Chicken biryani" },
  { ...photo("naan"), caption: "Tandoori naan" },
  { ...photo("spread"), caption: "A table for sharing" },
  { ...photo("chicken-tikka"), caption: "Chicken tikka" },
  { ...photo("mughlai-chicken"), caption: "Gravy and cream" },
  { ...photo("paneer-tikka"), caption: "Paneer tikka" },
  { ...photo("caramel-custard"), caption: "Caramel custard" },
  { ...photo("mutton-biryani"), caption: "Mutton biryani" },
  { ...photo("tandoori-chicken"), caption: "Tandoori chicken" },
];
