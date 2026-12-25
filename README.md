# New Airport Restaurant, Marol

Next.js 16 (App Router), TypeScript, Tailwind CSS 4, GSAP, Motion, Lenis, Zustand.

```bash
npm install
cp .env.example .env.local
npm run dev                # http://localhost:3000
npm run build && npm start
npm run typecheck && npm run lint
npm run test:e2e           # needs a build first; run `npx playwright install chromium` once
npm run screenshots        # needs the app running on http://localhost:3100
```

## Before going live

Ordering ships in **preview mode**: checkout builds the full message, but WhatsApp opens
*without a recipient*, so no order can reach the restaurant by accident.

Confirm with the restaurant, then update:

| To confirm | Where it lives now | What we found |
| --- | --- | --- |
| It takes orders on WhatsApp at +91 99871 64755 | env `NEXT_PUBLIC_WHATSAPP_NUMBER`, then `NEXT_PUBLIC_ORDERING_LIVE=true` | Number is publicly listed. WhatsApp support is unconfirmed. |
| Phone numbers | `data/restaurant.ts` | Listings also show +91 91520 94882, +91 91520 94881, +91 93877 49289, +91 81412 95065. |
| Every price and dish | `data/menu.ts` | One third-party listing (IndiaRestros, updated 11 Oct 2026). These may differ from counter or direct-order prices. |
| Opening hours | `restaurant.hours` | Conflicting: 9:30am–11pm, 11am–4am, 12 noon opening, till 1:30am. The site says to call. |
| Delivery area, charges, whether delivery is direct | `restaurant.services` | Not verified. No charges are shown. |
| Dine-in and takeaway | `restaurant.services` | Seating and takeaway are listed on directories. |
| "Shed No 2" in the address | `restaurant.address` | District and Swiggy include it; the brief does not. |
| Official logo | `Wordmark` in `components/layout/Navbar.tsx` | None obtained. A typographic wordmark is used. |
| Social profiles | `restaurant.social` | No official account could be verified. |
| Half/full portions, add-ons | `data/menu.ts` | None published, so none are offered. Spice level and notes are sent as requests. |

Also check these listed prices, which look unusual: Mutton Chilli Dry ₹1355, and
Chicken Biryani ₹255 against Chicken Tikka Biryani ₹545.

## Editing

- **Price or dish:** `data/menu.ts`. Each row is `Name price`; a trailing `*` means non-veg.
- **Sold out:** add the dish id to `soldOut` in `data/menu.ts`.
- **Recommended / home page dishes:** `recommendedIds`, `signatureIds` (signature dishes need a photo).
- **Photos:** put files in `public/restaurant/`, then update `data/photos.json` and `data/gallery.ts`.
- **Restaurant details:** `data/restaurant.ts`. The contact page description is in `app/contact/page.tsx`.
- **Share image:** `app/opengraph-image.jpg`.

## Deploying to Vercel

1. Push the folder to a Git repository and import it at vercel.com/new (framework: Next.js),
   or run `npx vercel` and then `npx vercel --prod` from this folder.
2. In Project Settings → Environment Variables set the three values from `.env.example`.
   `NEXT_PUBLIC_SITE_URL` must be the real domain. These are read at build time, so redeploy after changing them.
3. Add the custom domain, then submit `/sitemap.xml` in Google Search Console.

## Privacy

The cart and order note are kept in `localStorage`. Name, mobile and address are held in memory only.

See `ASSETS.md` for photo licences, data sources and design skills used.
