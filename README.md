# KEON BUNDLE V3.6 — IMD318 academic website
## Run in VS Code
Extract the ZIP, open the keon-bundle-v3.6 folder, and open index.html with Live Server. Or run python -m http.server 8000 in that folder and visit http://localhost:8000. No npm installation, network assets or server-side code required.

## Implementation
16 XHTML-style pages, 32 sample listings including 17 unique garment photographs and 15 separate stock-reference product photos, one external CSS, products.js, script.js, local images and a silent MP4. Product cards and cart use illustrative one-of-one demo data, not actual inventory. Seventeen group-supplied garment photographs were cropped at their original 720 px width to remove price panels, without AI generation or upscaling. A separate defect close-up is excluded from the sample catalogue; confirm its garment association and actual condition directly with the seller. Additional category-cover, product, hero and shop-context photos are Pexels references at 1000–1200 px width. Every category cover differs from its product photos. No photo represents verified KEON inventory or premises. Photo origins and Pexels credits are linked in About and the site footer. Confirm permission for group-supplied photographs before public publishing. No orders, payments or messages are transmitted. Local storage keeps saved items, bag, theme and feedback on the same browser origin. If storage is disabled, current-page state still works but does not persist.

## Benchmark mapping
- Parality (https://parality.easy.co/): featured collections -> editorial homepage and category navigation.
- Kecik Garrage Vintage (https://kecikgarragevintage.easy.co/): condition/size info -> labelled sample details, quick view and clear current-stock caveat.
- UDOU (https://udou.com.my/shop): filters and sold-out labels -> search, separate category-dependent clothing/UK footwear/accessory fit controls, availability, price sorting and reset. Size selection is disabled until a category is selected; changing category resets the size.
- OKGO Store (https://okgostore.storehub.me/): categories/wishlist -> consistent navigation, saved products and browser-local persistence.
- Oja Vintage (https://ojavintage.easy.co/): brand story -> transparent About and contact with confirmed/unconfirmed details separated.
All were accessible for page-content review; some locations and ownership are still unverified. No competitor interface was copied; group-supplied photo permissions are not yet verified.

## Testing
16/16 files are XML well-formed; all literal local href/src paths and all 32 dynamic product-image paths resolve; Node syntax check and mock DOM JS harness tested 16/16 initializers, filters (including independent clothing, footwear and accessory sizes; disabled size on all categories; reset), details, saved products, bag, checkout preview, outfit, feedback, theme and menu. Actual Chromium could not launch in this workspace, so real browser rendering/interactions, mobile layout and W3C formal DTD validation remain pending. Test in Chrome/Firefox locally and at the published URL.

## Before presenting / submitting
1. Replace group.html placeholders for four members, photos, student IDs, class, faculty, date.
2. Confirm and obtain permission for shop name, imagery, contact, business location and original photos; verify actual inventory/measurements/prices before portraying any as real. The provided playable 24-second silent portrait MP4 was supplied by the user; shop location, provenance and permission for public use are not independently verified.
3. Confirm originality policy and permission for the earlier source project (https://github.com/haze11nutz/IMD-318-GROUP). V3.6 is a fresh static implementation retaining page names and clearly identified reference imagery, not a copy of any benchmark.
4. Browser smoke test: Home > Shop > Filter > Details > Save > Bag > Preview checkout; Style lab > Build look; Feedback; mobile Menu. Validate markup formally; dynamic DOM uses modern JS attributes.
5. Publish on GitHub Pages (repository root or docs folder, Settings > Pages > Deploy from a branch). Check all links, images, media and 16 pages at your own published URL. No repository deployment has been performed.
6. Complete and submit WDLC hardcopy report, including lecturer-approved evidence screenshots/APA references, and confirm group participation.

Source: https://www.tiktok.com/@keonbundle. Not the official website of KEON BUNDLE; developed for learning XHTML and CSS only.

## Photo credits
- assets/knits/knit-01.jpg through knit-17.jpg — project-group supplied photographs, cropped without changing garment appearance. Source, current inventory and permission are unverified.

### Pexels License
- hero.jpg — Neva Szpigel, Clothes on Wooden Hangers on a Rack: https://www.pexels.com/photo/clothes-on-wooden-hangers-on-a-rack-18880644/
- store.jpg — cottonbro studio, Assorted Clothes Hanged on a Clothes Rack: https://www.pexels.com/photo/assorted-clothes-hanged-on-a-clothes-rack-6068952/
- tees.jpg — saad alawi, T-shirts on Hangers: https://www.pexels.com/photo/t-shirts-on-hangers-26608189/
- band.jpg — Shazard R., A Woman in a White Shirt: https://www.pexels.com/photo/a-woman-in-a-white-shirt-13081792/
- footwear.jpg — Wayne Lee, A Pair of Sneakers: https://www.pexels.com/photo/a-pair-of-sneakers-12601007/
- caps.jpg — Chris F, Photo of a Brown Cap on a Bench: https://www.pexels.com/photo/photo-of-a-brown-cap-on-a-bench-7562957/
- sunglasses.jpg — ALOK DAS, Modern Black Sunglasses on White Surface: https://www.pexels.com/photo/modern-black-sunglasses-on-white-surface-31259697/

License: https://www.pexels.com/license/ . Images used as references; no endorsement, original KEON stock or actual KEON premises implied.

## V3.6 interface polish
The original Bag link is visually rendered as a minimalist theme-aware shopping bag icon with a live rust-red item-count badge. The link text remains available to assistive technologies and falls back to text if CSS masks are unsupported. No cart behavior changed.

## V3.6 catalogue and embedded multimedia
All six category tiles use separate cover photos, with 3 individual example listings per category except branded clothing (17 group-supplied photos). The homepage embeds the group-supplied 24-second 480×848 H.264 silent knitwear-rack film, manually playable with native controls and a full portrait frame. All images and video are bundled locally. Prices, sizes and availability are demo data, not verified KEON inventory. This catalogue version uses a fresh browser-local cart namespace to prevent stale demo selections after the sample listings changed. The native HTML video element works in modern browsers; formal XHTML 1.0 Strict DTD validation remains pending.

### Additional Pexels media credits
- covers/branded.jpg — onkar salvi, Green and White Striped Button Up Shirt: https://www.pexels.com/photo/green-and-white-striped-button-up-shirt-11485035/
- covers/caps.jpg — Jonathan Cooper, Close Up Photo of Caps on Shelves: https://www.pexels.com/photo/close-up-photo-of-caps-on-shelves-12284599/
- covers/footwear.jpg — Juliano Ferreira, Pair of White Converse All-star Low-top Sneakers: https://www.pexels.com/photo/pair-of-white-converse-all-star-low-top-sneakers-2282817/
- covers/sunglasses.jpg — Ron Lach, Sunglasses on Wooden Table: https://www.pexels.com/photo/sunglasses-on-wooden-table-10388460/
- catalogue/graphic-map.jpg — DISPLACED BY DESIGN CLOTHING, A Woman Wearing a Black Printed Shirt: https://www.pexels.com/photo/a-woman-wearing-a-black-printed-shirt-11931372/
- catalogue/graphic-panda.jpg — Kenneth Surillo, A Young Woman Wearing a Graphic T-shirt: https://www.pexels.com/photo/a-young-woman-wearing-a-graphic-t-shirt-22042330/
- catalogue/graphic-back.jpg — king caplis, Woman in Tshirt with Print: https://www.pexels.com/photo/woman-in-tshirt-with-print-26797713/
- catalogue/band-tiedye.jpg — Gene Samit, Colorful Tie-Dye Allman Brothers Band T-Shirt: https://www.pexels.com/photo/colorful-tie-dye-allman-brothers-band-t-shirt-33624546/
- catalogue/band-nirvana.jpg — Panos Sakalakis, Person Wearing White and Red Nirvana Top: https://www.pexels.com/photo/person-wearing-white-and-red-nirvana-top-1933589/
- catalogue/band-dark.jpg — Ralph Rabago, Man with Tattoo: https://www.pexels.com/photo/man-with-tattoo-3290888/
- catalogue/runner.jpg — Syn Gor, Close-Up Shot of a Pair of Rubber Shoes: https://www.pexels.com/photo/close-up-shot-of-a-pair-of-rubber-shoes-10531564/
- catalogue/high-top.jpg — ready made, White Converse All Star High Top Sneakers: https://www.pexels.com/photo/white-converse-all-star-high-top-sneakers-3987333/
- catalogue/cap-black.jpg — Midhun, Black Baseball Cap on Peeling Concrete: https://www.pexels.com/photo/black-baseball-cap-on-peeling-concrete-12005662/
- catalogue/cap-yellow.jpg — Mathias Reding, A Yellow Cap on a Wooden Table: https://www.pexels.com/photo/a-yellow-cap-on-a-wooden-table-12489838/
- catalogue/shades-black.jpg — Emre Vonal, Black Framed Sunglasses on Black Surface: https://www.pexels.com/photo/black-framed-sunglasses-on-black-surface-8104329/
- catalogue/shades-amber.jpg — Saliem Moeslan, Sunglasses on a White Surface: https://www.pexels.com/photo/sunglasses-on-a-white-surface-13430498/

## V3.6 FPX online banking simulation
Cart → bank selection → review → demo confirmation. Bank names are examples from the official PayNet FPX list (https://knowledgebase.paynet.my/hc/en-us/articles/49685463748121-Which-banks-participate-in-FPX). No actual bank connection, redirect, transaction, credential field, OTP, payment or order exists; the demo bag is preserved after completion. A real merchant must register with an acquiring bank or payment provider and integrate securely (https://fpxexchange.paynet.my/); the GitHub Pages prototype is static.

## Group-supplied video
assets/keon-preview.mp4 — user-supplied WhatsApp video, 23.9 seconds, original portrait frame and no audio. Confirm publication permission and provenance before uploading publicly.
