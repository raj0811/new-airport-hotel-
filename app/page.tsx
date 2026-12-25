import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { SignatureDishes } from "@/components/sections/SignatureDishes";
import { MenuIndex } from "@/components/sections/MenuIndex";
import { RestaurantStory } from "@/components/sections/RestaurantStory";
import { FoodGallery } from "@/components/sections/FoodGallery";
import { LocationSection } from "@/components/sections/LocationSection";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <Hero />
      <SignatureDishes />
      <MenuIndex />
      <RestaurantStory />
      <FoodGallery />
      <LocationSection />
    </>
  );
}
