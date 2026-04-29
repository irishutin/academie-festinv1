# Académie Festin — Framer Components

Self-contained Framer code components, ready to import into any Framer project. Each `.tsx` file is a single React component with **inline styles only**, **typed props**, and **`addPropertyControls`** so you can edit copy, links, images, and variants directly in the Framer canvas.

## How to import into Framer

1. Open your Framer project → **Assets** panel (left rail) → **Code** tab → click the `+` to create a new code file.
2. Name it exactly like the file in this folder (e.g. `FestinHero.tsx`).
3. Paste the contents of that file. Repeat for every component you want.
4. Create a `tokens.ts` file in the same Code folder and paste the contents of `framer/tokens.ts` — every component imports from it.
5. The component appears in the **Insert** menu under **Code Components**. Drag onto a frame; edit props in the right rail.

> **Required order:** import `tokens.ts` first, then any component file. Framer code files can import each other by relative path (`./tokens`).

## What's in here

| File | What it is | Editable in canvas |
|---|---|---|
| `tokens.ts` | Brand color/type/motion tokens + KoHo loader | — |
| `FestinNav.tsx` | Fixed top nav, scroll-aware shadow | logo, links, CTA |
| `FestinHero.tsx` | Deep-teal hero band with photo overlay, gold pill, italic-pivot headline, 2×2 stats | every text + photo + opacity + 4 stats |
| `FestinTicker.tsx` | Cream band, gold-dot separated items | items array |
| `FestinPillarCard.tsx` | 3-up Académie pillar card with hover translate | icon glyph, title, copy, bg variant |
| `FestinPublicCard.tsx` | Photo card with overlaid copy (large or regular) | image, tag, title, copy, CTA, link, size |
| `FestinFormationCard.tsx` | Formation tile with chips, hover lift | image, category, title, copy, chips, link, wide |
| `FestinTestimonial.tsx` | Quote card, light or dark | quote, author, role, variant |
| `FestinPageHeader.tsx` | Dark-teal banner for inner pages, breadcrumb + italic-pivot title | eyebrow, title, accent, subtitle, breadcrumb |
| `FestinFooter.tsx` | Deep-teal 4-column footer with Qualiopi pill | logo, blurb, columns, legal lines |

## Composing a page in Framer

Framer's drag-and-drop **Layout** stack works perfectly with these. Suggested page structure:

**Home page**
```
FestinNav
FestinHero
FestinTicker
( Académie section — your own frame containing 3× FestinPillarCard )
( Publics row — 1× large FestinPublicCard + 2× regular stacked )
( Formations grid — 4× FestinFormationCard + 1× wide FestinFormationCard )
( Témoignages — 2× FestinTestimonial light + 2× FestinTestimonial dark )
FestinFooter
```

**Formation detail page**
```
FestinNav
FestinPageHeader  ( breadcrumb: Accueil / Formations / [name] )
( your detail layout — programme list, sidebar, tariff block )
FestinFooter
```

## Notes on links & navigation

The components use hash routes (`#/formations`, `#/contact`) by default to mirror the original prototype. In Framer, replace these with **page links** from the property controls — Framer will handle navigation natively. Every link prop uses `ControlType.Link` so it picks up the project's pages automatically.

## Notes on fonts

`tokens.ts` injects **KoHo** from Google Fonts on first mount of any component (idempotent — runs only once). If you'd prefer to manage fonts inside Framer's font system, delete `ensureKoHo()` calls and add KoHo via Framer's **Project Settings → Fonts**.

## Notes on images

Photo props use `ControlType.Image`, so you can drop in any asset from your Framer library. The hero, public card, and formation card all default to empty images so the components don't 404 on first drop — fill them in once on canvas.

## Caveats

- Icons are **emoji glyphs** in this Framer port (✦ ⏱ 📍 €). Lucide isn't available as a Framer code-component dependency without extra setup. To use Lucide in Framer, install the `lucide-react` package via Framer's package manager and swap the glyph spans for `<ShieldCheck size={20}/>` etc.
- Inner-page **layout grids** (Académie 2-col, Publics 1-large + 2-stacked, Formations 2×2 + wide) are not packaged as a single component — compose them in Framer with **Stack / Grid** layouts using these atoms. This keeps the components flexible and matches the Framer way of working.
- The original site uses CSS hover lifts and transitions. Framer provides its own **Hover** variants — feel free to remove the inline transitions and let Framer handle motion.
