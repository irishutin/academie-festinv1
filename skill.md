---
name: academie-festin-design
description: Use this skill to generate well-branded interfaces and assets for Académie Festin, either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the README.md file within this skill, and explore the other available files.

Académie Festin is a Marseille-based French training organization (organisme de formation) for the restaurant industry, Qualiopi-certified. The brand voice is sober editorial × human warmth — institutional without rigidity, engaged without militantism. All copy is French, uses inclusive writing (point-médian), and addresses the reader with "vous".

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out of `assets/`, link `colors_and_type.css` for tokens, and create static HTML files for the user to view. The website UI kit at `ui_kits/website/` is the canonical reference for components — copy `.jsx` components or lift styles from `ui_kits/website/styles.css`.

If working on production code, read `README.md` (visual foundations + content fundamentals + iconography sections) and `colors_and_type.css` to become an expert in designing with this brand. Use Lucide icons at 1.5px stroke. Use real photography from `assets/` — never illustration, never AI stock.

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions (audience, format, length, which formation/section, French or English copy), and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.
