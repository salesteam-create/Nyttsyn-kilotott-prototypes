# NyttSyn – storefront prototype

Static HTML/CSS/JS prototype for the new NyttSyn site: optician clinic + eyewear shop.
Layout and interactions follow the Shopify **Athora – Quantum** preset.

Open `index.html` through any static server, e.g. `python3 -m http.server`, then visit http://localhost:8000.

Pages
- `index.html` – homepage (hero slideshow, categories, scroll collage with circle video reveal, promo cards, bundle builder, countdown banners, hotspots, best sellers, scroll stack, featured product, comparison, marquee, shop the look, clinic section, feature cards, shoppable reels, FAQ, reviews, trust bar, social, footer)
- `collection.html` – filters (type, shape, material, colour, price, sale), sort, grid switch, load more. URL params: `type=optical|sun`, `shape=`, `sale=1`, `sort=new`, `wish=1`
- `product.html?id=…` – gallery with zoom, lens selection, prescription entry / upload / book an eye exam, tabs, related, recently viewed, sticky add to cart

Shared: mega menus (Shop + Clinic), cart drawer (free-shipping bar, notes, gift, coupon, upsell), quick view, search overlay, wishlist, promo popup, mobile menu.

Assets
- `assets/clinic/` – clinic photos from the earlier NyttSyn prototype
- `assets/media/` – Unsplash / Pexels photos and videos, see `assets/media/CREDITS.md`
- `assets/js/data.js` – demo catalogue (names, prices and service prices are placeholders)
