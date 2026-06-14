# IrisWeb — AI Voice Agent marketing site

## Stack
- **Static HTML/CSS/JS** (vanilla, no frameworks, no build tools, no package.json)
- **Server**: `server.js` — bare Node.js HTTP server (port 8000), restart to pick up changes
- **Contact**: mailto / WhatsApp links hardcoded in HTML; update both `index.html` and `pricing.html`

## Dev server
```sh
node server.js
# → http://localhost:8000
```
No build step. No install needed. Kill with Ctrl+C.

## Site pages
- `index.html` — main marketing page (hero, use cases, testimonials, research posts, pricing section, ElevenLabs ConvAI widget)
- `pricing.html` — standalone pricing page

## Client JS
- `app.js` — simulated conversation demo only (runs on page load via DOMContentLoaded; no module system)
- ElevenLabs ConvAI widget loaded via `<script src="https://unpkg.com/@elevenlabs/convai-widget-embed">` in `index.html:329`

## Styles
- `styles.css` — all styles in one file (shadcn/ui-inspired black & white theme, no CSS preprocessor)
- Single responsive breakpoint at 900px and 480px

## Images
- `logo.png` — site logo / favicon
- `Image/` — 7 JPGs + 1 PNG used in testimonials and research posts

## Notable
- No tests, no linting, no CI, no typechecking
- Edit HTML/CSS/JS directly; refresh browser to see changes
- HTML has some broken markup (`<a">` without `href` in footers of `index.html:303-319`; missing `href="#"` on several foot links)
