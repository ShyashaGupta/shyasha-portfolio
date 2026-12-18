# Shyasha Gupta — Portfolio

A static, dependency-free portfolio presented as an early-2000s click-wheel iPod in a dusty-pastel storybook world.

## Structure

```
index.html          page shell, SEO / social metadata
css/styles.css      all styling
js/app.js           iPod menus, click wheel, music player
assets/portrait.webp
og-image.png        social-sharing preview (1200x630)
vercel.json         security headers + caching
```

## Run locally

No build step. From this folder run `python3 -m http.server 8000` and open http://localhost:8000
(opening `index.html` directly also works).

## Music

The iPod plays these five selected tracks, in this order:

| No. | Song | Artist |
|---|---|---|
| 01 | Butterfly | Smile.dk |
| 02 | Feel Good Inc. | Gorillaz |
| 03 | Crazy | Gnarls Barkley |
| 04 | Around the World (La La La La La) | ATC |
| 05 | Walking on a Dream | Empire of the Sun |

### How previews work
Each time the page loads, the browser asks the same-origin `/api/previews` Vercel function for song metadata. That function contacts Apple's public iTunes Search API server-side, avoiding browser CORS restrictions. If the API returns the original recording by the correct artist (covers, karaoke, remixes, live and instrumental-cover versions are rejected), the player uses Apple's own ~30-second preview and the single/album artwork from Apple's servers. Previews are streamed from Apple, never copied into this repository.

- Butterfly also retries Apple's Denmark and UK storefronts if the default storefront has no exact Smile.dk preview. The player crossfades between available previews over about 2.2 seconds when moving to the next track.
- If a preview or artwork can't be found or loaded, the song **stays in the playlist** with its correct title, artist and number, a numbered placeholder instead of artwork, and an honest "preview unavailable" message. Nothing else is played in its place.
- Previews are chosen by Apple and are not edited, so **they may contain vocals**. Picking instrumental-only sections of a commercial recording would need audio you are licensed to edit.
- Nothing autoplays. Browsers require a tap or key press before audio.
- The Vercel function contacts Apple's catalogue on page load (five search requests). If you'd rather not, remove the `setTimeout(loadAll,250)` line in `js/app.js`; tracks will then show as unavailable until you add licensed files.

### Controls
Play/pause, previous/next, track selection, seek bar, elapsed time and duration, volume, shuffle, repeat (off / all / one), selected-track highlight, loading and error states. Keyboard: ↑ ↓ scroll, → / Enter open, ← / Esc back, Space play/pause. On iPhones the volume slider has no effect (iOS controls media volume with the hardware buttons).

### Using your own licensed audio
Add files under `assets/audio/` and set `t.url` (and `t.status='ready'`) for that track in `js/app.js`. Only use audio you have the right to use. The CSP in `vercel.json` allows same-origin API requests and Apple's preview/audio hosts.

## Deploy to Vercel

1. Push the **contents of this `shyasha-portfolio` folder** to the repository root (so `index.html`, `api/`, `css/` and `js/` are at the root).
2. In Vercel choose **Add New → Project** and import it. Set Root Directory to the folder containing `index.html` (usually `shyasha-portfolio` if you uploaded the outer ZIP folder).
3. Framework preset **Other**; leave Build Command and Output Directory empty.
4. Deploy.

Or run `vercel` from this folder with the Vercel CLI.

After you have your final domain, change the two `og-image.png` values in `index.html` (`og:image`, `twitter:image`) to the absolute URL, e.g. `https://your-domain.vercel.app/og-image.png`. Some social sites ignore relative image URLs.

`vercel.json` sets a strict Content-Security-Policy (own scripts only; Google Fonts and Apple's preview/artwork hosts allowed). If you add third-party scripts or embeds, update it.

## Before publishing

Check the email, LinkedIn and GitHub links, paper details, education and opportunity status in `js/app.js` and `index.html`. The site is static and collects no data.
