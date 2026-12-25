import type { Metadata } from "next";
import { MenuBrowser } from "@/components/menu/MenuBrowser";

export const metadata: Metadata = {
  title: "Menu with prices",
  description: "The full New Airport Restaurant menu: biryani, Mughlai curries, tandoori kebabs, Chinese, breads, falooda and more. Search, filter veg or non-veg and order on WhatsApp.",
  alternates: { canonical: "/menu" },
};

export default function MenuPage() {
  return <MenuBrowser />;
}
