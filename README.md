# VIELINEA — Object Study 01

An independent 3D artifact-inspired storefront concept based on the public VIELINEA website.

## Design direction

- Preserves the source ivory, aubergine, gold, Playfair Display, Inter, and quiet-luxury identity.
- Reframes the collection as three artifact studies: silhouette, object, and ornament.
- Adds an interaction-activated Three.js sculpture with immediate CSS, mobile, and reduced-motion fallbacks.
- Includes collection search/filtering, quick view, sizes, wishlist, persistent cart, and newsletter feedback.

## Source truth

Product names, prices, discounts, descriptions, sizes, shipping/return statements, and atelier copy were taken from the public VIELINEA site. Official public imagery was optimized locally for this redesign preview.

Unverified customer testimonials and dead social links from the source were intentionally omitted.

## Prototype boundaries

- Cart and wishlist are local-browser demonstrations using `localStorage`.
- Checkout and payment are not connected.
- Newsletter submission is simulated locally.
- Product inventory is not synchronized with a backend.

## Local preview

```bash
python3 -m http.server 8895 --bind 127.0.0.1
```

Open `http://127.0.0.1:8895/`.

## Technology

Static semantic HTML, CSS, JavaScript, Three.js 0.160.1, local WebP assets, and self-hosted fonts.
