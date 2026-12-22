# Willow & Wag — Good pets. Great stuff.

Original concept e-commerce storefront (portfolio), rebuilt 2026-12-22 as
**The Clubhouse Scrapbook**: a 3-tap pet quiz (species → size → chew style)
creates a persistent named pet profile, and every product card, the shop and
each product page restate fit for that animal ("Great for Milo · power
chewer", size fit, honest "Made for cats — not Milo"). Behaviour-first
shopping (Walk / Play / Nap / Eat bento + pill nav), a Build-a-Box routine
tray (one pick per part of the day, bundle add), collectible rotated cards
with starburst prices, a UGC-style club wall, and chew-strength / sizing /
materials guidance. Fredoka + Nunito Sans + Caveat on cream `#FFF6E9`;
bounce/wiggle/marquee motion, static under `prefers-reduced-motion`.

Full store: home, shop with filters/sort, collections, product pages with
variants, about, journal, contact, FAQ, search, wishlist, cart ("My Box"),
demo checkout.

## Run locally
```bash
npm install
npm run dev   # http://localhost:3000 -> /willow-wag
```

## Deploy (Vercel)
Import this repo in Vercel — framework preset **Next.js**, build command
`npm run build`, no environment variables needed. Demo checkout takes no
real payment.

Imagery: original generated pet photography in `public/img/` (`ww-*.webp`
product-first shots plus earlier scene photography). Brand, copy and design
are original.
