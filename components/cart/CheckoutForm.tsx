"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { orderingLive, restaurant } from "@/data/restaurant";
import { inr } from "@/lib/currency";
import { validateOrder, type OrderDetails, type OrderErrors } from "@/lib/validation";
import { buildOrderMessage } from "@/lib/whatsapp";
import { priceLines, totals, useCart } from "@/store/cartStore";
import { CartItem } from "./CartItem";
import { WhatsAppOrder } from "./WhatsAppOrder";

const empty: OrderDetails = { type: "delivery", name: "", phone: "", address: "", landmark: "", pickupTime: "" };

export function CheckoutForm() {
  const lines = useCart((s) => s.lines);
  const hydrated = useCart((s) => s.hydrated);
  const instructions = useCart((s) => s.instructions);
  const setInstructions = useCart((s) => s.setInstructions);
  // Personal details live only in memory: they are never written to storage.
  const [details, setDetails] = useState(empty);
  const [errors, setErrors] = useState<OrderErrors>({});
  const [review, setReview] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const priced = priceLines(lines);
  const { subtotal } = totals(lines);

  if (!hydrated) return <p className="py-20 text-muted">Loading your order…</p>;
  if (!priced.length) return (
    <div className="py-20">
      <h2 className="text-4xl">Your order is empty</h2>
      <p className="mt-2 text-muted">Add a few dishes, then come back to send the order.</p>
      <Link href="/menu" className="btn btn-primary mt-6">Explore the menu</Link>
    </div>
  );

  const set = (patch: Partial<OrderDetails>) => {
    setDetails((d) => ({ ...d, ...patch }));
    setReview(false);
    setErrors((e) => Object.fromEntries(Object.entries(e).filter(([k]) => !(k in patch))));
  };
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const found = validateOrder(details);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) return void form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
    setReview(true);
  };
  const message = buildOrderMessage(priced.map((l) => ({ name: l.item.name, qty: l.qty, price: l.item.price, spice: l.spice, note: l.note })), details, instructions);

  const field = (name: "name" | "phone" | "address", label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm font-bold">{label}</label>
      {name === "address"
        ? <textarea id={name} name={name} rows={3} autoComplete="street-address" className="field" value={details.address} aria-invalid={!!errors.address} aria-describedby={errors.address ? `${name}-err` : undefined} onChange={(e) => set({ address: e.target.value })} />
        : <input id={name} name={name} className="field" value={details[name]} aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `${name}-err` : undefined} onChange={(e) => set({ [name]: e.target.value })} {...props} />}
      {errors[name] && <p id={`${name}-err`} className="mt-1.5 text-sm font-semibold text-terracotta">{errors[name]}</p>}
    </div>
  );

  return (
    <div className="grid gap-12 pb-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
      <section aria-labelledby="step-1">
        <h2 id="step-1" className="border-b-2 border-forest pb-2 text-3xl">1. Check your dishes</h2>
        <ul>{priced.map((l) => <CartItem key={l.key} line={l} />)}</ul>
        <p className="flex justify-between pt-4 text-lg font-extrabold text-forest"><span>Subtotal</span><span className="tabular-nums" data-testid="checkout-subtotal">{inr(subtotal)}</span></p>
        <p className="flex justify-between text-sm text-muted"><span>Delivery charges</span><span>Confirmed by restaurant</span></p>
        <Link href="/menu" className="link mt-3 inline-flex min-h-11 items-center text-sm font-bold">Add more dishes</Link>
      </section>

      <div>
        <form ref={form} onSubmit={submit} noValidate className="space-y-5">
          <fieldset>
            <legend className="mb-4 w-full border-b-2 border-forest pb-2 font-serif text-3xl text-forest">2. Delivery or pickup</legend>
            <div className="grid grid-cols-2 gap-3">
              {([["delivery", "Home delivery"], ["pickup", "Self pickup"]] as const).map(([v, label]) => (
                <label key={v} className={`flex min-h-14 cursor-pointer items-center justify-center border text-center font-bold has-focus-visible:outline-2 has-focus-visible:outline-terracotta ${details.type === v ? "border-forest bg-forest text-cream" : "border-forest/35 text-forest"}`}>
                  <input type="radio" name="type" value={v} checked={details.type === v} onChange={() => set({ type: v })} className="sr-only" />{label}
                </label>
              ))}
            </div>
            <p className="mt-2 text-sm text-muted">{details.type === "delivery" ? restaurant.services.delivery : restaurant.services.takeaway}</p>
          </fieldset>
          <h2 className="border-b-2 border-forest pb-2 pt-4 text-3xl">3. Your details</h2>
          {field("name", "Your name", { autoComplete: "name" })}
          {field("phone", "Mobile number", { type: "tel", inputMode: "tel", autoComplete: "tel" })}
          {details.type === "delivery" ? (
            <>
              {field("address", "Delivery address")}
              <div>
                <label htmlFor="landmark" className="mb-1.5 block text-sm font-bold">Landmark (optional)</label>
                <input id="landmark" name="landmark" autoComplete="off" className="field" value={details.landmark} onChange={(e) => set({ landmark: e.target.value })} />
              </div>
            </>
          ) : (
            <div>
              <label htmlFor="pickupTime" className="mb-1.5 block text-sm font-bold">Preferred pickup time (optional)</label>
              <input id="pickupTime" name="pickupTime" type="time" className="field" value={details.pickupTime} onChange={(e) => set({ pickupTime: e.target.value })} />
            </div>
          )}
          <div>
            <label htmlFor="instructions" className="mb-1.5 block text-sm font-bold">Special instructions (optional)</label>
            <textarea id="instructions" rows={2} maxLength={300} className="field" value={instructions} onChange={(e) => { setInstructions(e.target.value); setReview(false); }} placeholder="Less spicy, extra onions, no coriander…" />
          </div>
          {!review && <button type="submit" className="btn btn-primary w-full">Review WhatsApp message</button>}
          {!orderingLive && <p className="text-sm text-muted">Ordering on WhatsApp is in preview. To order now, call <a className="font-bold underline" href={`tel:${restaurant.phone.tel}`}>{restaurant.phone.display}</a>.</p>}
        </form>
        {review && <WhatsAppOrder message={message} />}
      </div>
    </div>
  );
}
