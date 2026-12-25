import type { Metadata } from "next";
import { CheckoutForm } from "@/components/cart/CheckoutForm";

export const metadata: Metadata = { title: "Checkout", robots: { index: false } };

export default function CheckoutPage() {
  return (
    <div className="wrap">
      <h1 className="display pb-6 pt-10 text-[clamp(3.25rem,9vw,6rem)]">Your order</h1>
      <CheckoutForm />
    </div>
  );
}
