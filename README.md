# JD Electrical — Demo header & parallax

A self-contained demo: dark **square navbar** with **pill outlined buttons** (Home icon · About · Services · Contact), a **scroll parallax** hero, and a simple CTA. Deep-vibrant-blue accent. Mobile-first.

## Run it
Just open `index.html` in a browser (or serve the folder, e.g. `npx serve`).

## The parallax
- **Background layer** (`images/background.jpg`) — the fence/grass shot, drifts slowly for depth.
- **Foreground layer** (`images/foreground.png`) — the van + diggers cut-out (transparent PNG). Starts slightly **high** and slides **down** off-screen as you scroll. Subtle by design.

Tuning lives at the top of [`js/parallax.js`](js/parallax.js): `BG_FACTOR`, `FG_FACTOR`, `FG_START`.

## Drop in the real images
The demo ships with SVG **placeholders** so it renders immediately. To use the real photos:

1. Save the **background** image (fence/grass, vehicles removed) as `images/background.jpg`.
2. Save the **foreground** cut-out (van + 2 diggers, transparent background) as `images/foreground.png`.

That's it — the page auto-detects the real files and uses them (no code change). The `.svg` placeholders are only used as a fallback when the real files are missing.
