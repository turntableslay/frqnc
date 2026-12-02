# FRQNC website

One-page site for FRQNC (cocktails · music · social), Dallas. Plain HTML, CSS and JS with no build step.

## Files
- `index.html`: all sections (hero video, concept, gallery, menu, happy hour, upcoming events, reservations, private events, hours & address, footer)
- `style.css`: styles
- `script.js`: links, menu popup, gallery, video sound toggle
- `assets/`: video, images and self-hosted fonts

## Adding links later (top of `script.js`)
Fill in the `CONFIG` values. A button with an empty value shows "Coming soon" when it's clicked.
- `resy`: Resy page. Used by every "Reserve" button
- `tripleseat`: Tripleseat event request form. Used by the "Event Request" button, which opens it in a new tab like on Seek
- `events`: where the flyers and "See all events" go
- `instagram`, `tiktok`: footer social buttons
- `menus.drinks` / `menus.food`: list menu image paths. The popup shows them, and you tap an image to zoom

## Swapping photos and flyers
Replace the files in `assets/img` and keep the same names, or update the `src` in `index.html`.
Flyers sit in the `#events` section. Copy an `<a class="flyer">` block to add another. Portrait 3:4 images work best.

## Hours & address
Edit the `#visit` section in `index.html`. Today's day is highlighted automatically (Dallas time).

## Deploy (GitHub + Cloudflare Pages)
Push these files to the repo root. In Cloudflare Pages, connect the repo with framework preset "None", no build command, and output directory `/`.
