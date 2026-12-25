import type { Metadata } from "next";
import { LocationSection } from "@/components/sections/LocationSection";

export const metadata: Metadata = { title: "Visit us: address and contact number", description: "Find New Airport Restaurant at Noori Baugh, opposite Star Chemical, Andheri–Kurla Road, Marol Naka. Call +91 99871 64755.", alternates: { canonical: "/contact" } };

export default function ContactPage() {
  return <LocationSection page />;
}
