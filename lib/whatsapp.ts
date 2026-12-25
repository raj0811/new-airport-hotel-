import { restaurant } from "@/data/restaurant";
import { inr } from "./currency";
import type { OrderDetails } from "./validation";

export type OrderLine = { name: string; qty: number; price: number; spice?: string; note?: string };

/** Beyond this, some phones and browsers truncate or refuse the link. */
export const MAX_URL_LENGTH = 4000;

export function buildOrderMessage(lines: OrderLine[], details: OrderDetails, instructions: string) {
  const subtotal = lines.reduce((s, l) => s + l.price * l.qty, 0);
  const items = lines.map((l, i) => {
    const extra = [l.spice, l.note].filter(Boolean).join("; ");
    return `${i + 1}. ${l.name} × ${l.qty} — ${inr(l.price * l.qty)}${extra ? `\n   (${extra})` : ""}`;
  });
  const delivery = details.type === "delivery";
  return [
    `Hello ${restaurant.name}!`,
    "",
    "I would like to place an order.",
    "",
    "ORDER DETAILS",
    "--------------------------",
    "",
    ...items,
    "",
    "--------------------------",
    "",
    `Subtotal: ${inr(subtotal)} (listed prices)`,
    "",
    `Order Type: ${delivery ? "Home Delivery" : "Self Pickup"}`,
    "",
    `Customer Name: ${details.name.trim()}`,
    `Mobile: ${details.phone.trim()}`,
    ...(delivery ? [`Address: ${details.address.trim()}`] : []),
    ...(delivery && details.landmark.trim() ? [`Landmark: ${details.landmark.trim()}`] : []),
    ...(!delivery && details.pickupTime ? [`Preferred pickup time: ${details.pickupTime}`] : []),
    ...(instructions.trim() ? ["", "Special Instructions:", instructions.trim()] : []),
    "",
    delivery
      ? "Please confirm the availability, final amount, delivery charges and estimated delivery time."
      : "Please confirm the availability, final amount and pickup time.",
    "",
    "Thank you!",
  ].join("\n");
}

/** With an empty number, WhatsApp asks the sender to choose a contact. */
export const whatsappUrl = (number: string, message: string) =>
  `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
