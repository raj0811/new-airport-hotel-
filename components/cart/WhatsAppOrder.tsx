"use client";
import { useEffect, useRef, useState } from "react";
import { orderingLive, restaurant, whatsappNumber } from "@/data/restaurant";
import { MAX_URL_LENGTH, whatsappUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/ui/Icons";

export function WhatsAppOrder({ message }: { message: string }) {
  const [opened, setOpened] = useState(false);
  const [copy, setCopy] = useState<"" | "copied" | "failed">("");
  const ref = useRef<HTMLElement>(null);
  useEffect(() => ref.current?.scrollIntoView({ block: "start", behavior: "smooth" }), []);

  // Never address the restaurant until ordering has been confirmed with them.
  const number = orderingLive ? whatsappNumber : "";
  const full = whatsappUrl(number, message);
  const tooLong = full.length > MAX_URL_LENGTH;
  const url = tooLong ? whatsappUrl(number, `Hello ${restaurant.name}! My order is long, so I have copied it. I will paste it in the next message.`) : full;

  const copyOrder = async () => {
    try { await navigator.clipboard.writeText(message); setCopy("copied"); }
    catch { setCopy("failed"); }
  };

  return (
    <section ref={ref} aria-labelledby="step-4" className="mt-10 scroll-mt-24">
      <h2 id="step-4" className="border-b-2 border-forest pb-2 text-3xl">4. Send on WhatsApp</h2>
      <pre data-testid="order-preview" tabIndex={0} data-lenis-prevent className="mt-4 max-h-96 overflow-auto whitespace-pre-wrap break-words border border-forest/25 bg-white p-4 font-sans text-sm leading-relaxed">{message}</pre>
      {tooLong && <p className="mt-3 text-sm font-semibold text-terracotta">This order is too long for a WhatsApp link. Tap “Copy order” first, then open WhatsApp and paste it.</p>}
      {!orderingLive && <p className="mt-3 border-l-2 border-terracotta pl-3 text-sm">Preview mode: WhatsApp will ask you to choose a chat. The order is not addressed to the restaurant.</p>}
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <a data-testid="open-whatsapp" href={url} target="_blank" rel="noopener noreferrer" className="btn btn-wa" onClick={() => { if (tooLong) void copyOrder(); setOpened(true); }}>
          <WhatsAppIcon /> Open WhatsApp
        </a>
        <button type="button" className="btn btn-ghost" onClick={copyOrder}>Copy order</button>
      </div>
      <p role="status" className="mt-3 text-sm font-semibold">{copy === "copied" ? "Order copied." : copy === "failed" ? "Couldn’t copy. Select the text above and copy it." : ""}</p>
      {opened && (
        <p role="status" className="mt-2 bg-pistachio p-4 font-bold text-forest">
          Your order is ready to send on WhatsApp. Please wait for restaurant confirmation.
          <span className="mt-1 block text-sm font-medium">Press send inside WhatsApp. Your cart is kept here until you clear it.</span>
        </p>
      )}
    </section>
  );
}
