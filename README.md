# VIELINEA SIGNAL

An independent, attention-first frontend concept for VIELINEA.

## Direction

VIELINEA SIGNAL replaces the conventional luxury-editorial storefront with a fashion-broadcast interface:

- fixed desktop command rail and mobile action dock
- full-screen live product transmission
- oversized grotesk typography and technical mono labels
- ink, chalk, vermilion, and acid color system
- moving information ticker and direct state transitions
- numbered alternating product index instead of a card grid
- full-height product and bag stages

## Storefront behavior

- 12-piece searchable and filterable catalog
- live featured-product controls
- persistent saved pieces and shopping bag
- Quick View with size validation
- quantity controls and calculated subtotals
- responsive mobile navigation
- reduced-motion support
- newsletter preview feedback

## Run locally

```bash
python3 -m http.server 8895
```

Open `http://127.0.0.1:8895/`.

## Prototype boundaries

Checkout, payment, inventory synchronization, and newsletter delivery are intentionally not connected. Wishlist and cart state use browser local storage.
