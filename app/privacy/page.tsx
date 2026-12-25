import type { Metadata } from "next";
import photos from "@/data/photos.json";
import { restaurant } from "@/data/restaurant";

export const metadata: Metadata = { title: "Privacy policy and photo credits", alternates: { canonical: "/privacy" } };

export default function PrivacyPage() {
  return (
    <div className="wrap max-w-3xl! py-12 leading-relaxed [&_h2]:mb-3 [&_h2]:mt-10 [&_h2]:text-3xl [&_p]:mb-3">
      <h1 className="display text-6xl">Privacy policy</h1>
      <h2>What stays on your device</h2>
      <p>Your cart and order instructions are saved in your browser’s local storage so they survive a refresh. “Clear order” removes them.</p>
      <h2>Your name, number and address</h2>
      <p>The checkout uses them only to write your WhatsApp message. This website does not store them or send them to a server. They reach the restaurant only if you press send in WhatsApp, which is run by Meta under its own privacy terms.</p>
      <h2>Third parties</h2>
      <p>The map is embedded from Google Maps, which may set cookies and record your visit. This website runs no analytics or advertising trackers.</p>
      <p>Questions: call {restaurant.phone.display}.</p>
      <h2 id="photos">Photo credits</h2>
      <p>These photographs illustrate the dishes and were not taken at New Airport Restaurant. Each has been resized and converted, and may be cropped on screen.</p>
      <ul className="text-sm">
        {photos.map((p) => (
          <li key={p.id} className="break-words border-b border-[var(--line)] py-2">
            {p.alt}: <a className="underline" href={p.source} rel="noopener noreferrer">“{p.title}”</a> by {p.author}, <a className="underline" href={p.licenceUrl} rel="noopener noreferrer">{p.licence}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}
