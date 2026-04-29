# Website UI Kit — Académie Festin

High-fidelity recreation of the Académie Festin marketing site. Single page, 8 sections, click-to-open formation modals.

## Files
- `index.html` — the running site, click-through with modals
- `data.js` — all copy and the formations array (objectives, programme, tariffs)
- `styles.css` — imports `colors_and_type.css` from project root, layers component styles
- `Nav.jsx` — fixed top nav with Formations dropdown (2-category grouped)
- `Hero.jsx` — deep teal hero with Qualiopi pill, italic gold accent, stats grid
- `Sections.jsx` — Ticker, Académie (3 pillars), Publics (1 large + 2 stacked), Témoignages (2 light + photo + 2 dark), Contact (info + form), Footer
- `Formations.jsx` — 2×2 + wide grid + the formation modal (info + objectives + programme + tariff + handicap note)

## Interactions modeled
- Click any formation card or any nav-dropdown item → opens the matching modal
- Modal closes on Esc, on backdrop click, on the × button, or on the gold "Demander un devis" CTA
- Contact form submits to a success state inline (no backend)
- Nav gains a subtle shadow once the user scrolls past 4px
- Formations dropdown opens on hover; pillar cards translate +4px on hover (signature)

## Notes
- Photos live in `../../assets/`. The Qualiopi logo is a typographic stand-in (`✦`) until a licensed PNG is dropped at `assets/logo-qualiopi.png`.
- Lucide is used for all iconography at 1.5px stroke (CDN).
- KoHo italic comes from Google Fonts (no italic file in uploads).
