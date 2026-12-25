import type { Metadata } from "next";
import { FoodGallery } from "@/components/sections/FoodGallery";

export const metadata: Metadata = { title: "Food gallery", description: "Biryani, kebabs, curries, breads and desserts from the New Airport Restaurant menu.", alternates: { canonical: "/gallery" } };

export default function GalleryPage() {
  return <FoodGallery full />;
}
