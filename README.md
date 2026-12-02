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

## Frequency motion (the logo's waveform)
The 9-bar waveform from the logo is built in `script.js` (`WAVE_SHAPE`) and styled in the "FREQUENCY" block of `style.css`. Any `<span class="wave" data-wave></span>` becomes an animated waveform.
- Intro: the bars rise from the center, then the screen lifts away to show the hero. It plays once per visit and is skipped for visitors who turn motion off.
- Header mark: it breathes when idle and grows with scroll speed.
- Frequency nav (wide screens): one bar per section on the right edge. The current section glows amber, and hovering a bar shows its name.
- Signal dividers: a line with a waveform burst, drawn in as you scroll.
- Buttons: a small waveform tunes in on hover.
- Also used in the marquee, the "Coming soon" tags, the scroll cue and the mobile menu.
