# TNF RE-CYCLE / V3

Open `index.html` with VS Code Live Server.

## Updates
- Your uploaded image is bundled locally as `assets/hero-recycle.jpg`. No external image service is needed for the hero.
- Hero image reveal, scroll zoom, depth layers and subtle pointer spotlight.
- Archive photo wipes, section rule drawing, interactive filters, magnetic buttons and event motion.
- GSAP and ScrollTrigger are loaded from a CDN; internet is needed for the animations. Other images are still remote placeholders.

## Customize
- `style.css`: palette and image placement.
- `script.js`: animation timing and easing.
- `index.html`: editorial content and navigation.

This is an unofficial experimental design concept. The event and contact details are placeholders.

## PP Cirka typeface setup (required)
The serif portions of the design now use PP Cirka (hero RE-CYCLE, editorial italic/emphasis, event headline, footer wordmark). The sans-serif and mono typefaces remain unchanged.

Copy the three font files you uploaded into `assets/fonts/` with these exact names:
- `PPCirka-Variable.ttf`
- `PPCirka-Light.otf`
- `PPCirka-Bold.otf`

The files are not bundled or redistributed. If you do not copy them, the browser will show the Georgia fallback.

## V5 — design refinements
- Hero logo: TNF and RE-CYCLE share a consistent left edge, the lockup is centered as one unit, with comfortable line spacing and controlled kerning.
- Color pairings strictly follow: orange/green (hero, project, archive, footer); blue/white (process); brown/yellow (event, manifesto).
- Editorial typography uses safer letter spacing and line heights to prevent collisions.
- All prior GSAP animations and interactive features remain.
- Place your licensed PP Cirka font files in `assets/fonts/` as described above; they are not redistributed in this package.

## V7 fixes
- Reduced hero lockup size and normalized serif/sans proportions.
- Moved INTRODUCTION label into the same responsive grid as the introductory copy to prevent overlap.
- Added small-screen and short-viewport layouts.

V8: Reduced vertical spacing between TNF and RE-CYCLE in the central hero logo only. Sizes and all other layout elements remain unchanged.


V9: reduced visual distance between TNF and RE-CYCLE, enlarged ®. Other layout unchanged.


V10: nuova animazione di apertura sequenziale del logo, senza modificare proporzioni o spaziatura. Rispetta prefers-reduced-motion; richiede GSAP via CDN.

V11: interlinea ridotta per i titoli multilinea nelle sezioni editoriali, archivio, eventi e chiusura. Logo hero invariato.
