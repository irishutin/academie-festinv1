// tokens.ts — Académie Festin design tokens shared by all Framer components
// Drop this file into your Framer project alongside the components.

export const tokens = {
  // Brand palette (from design system)
  teal:       "#1D6B78",
  tealDark:   "#0F3C44",
  tealDeep:   "#0A2D33",
  tealTint:   "#E8F1F2",
  tealTint2:  "#C9DDE0",

  gold:       "#E8A825",
  goldLight:  "#F5C84A",
  goldPale:   "#FBF1D9",

  cream:      "#F7F3EC",
  offWhite:   "#FEFCF8",

  ink:        "#0D2B30",
  inkMid:     "#3D5E63",
  inkSoft:    "#7A9095",
  line:       "rgba(13,43,48,0.08)",

  // Type
  font: `"KoHo", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif`,

  // Motion
  ease: "cubic-bezier(0.22, 1, 0.36, 1)",

  // Shadows
  shSm:  "0 1px 2px rgba(13,43,48,0.06), 0 1px 1px rgba(13,43,48,0.04)",
  shMd:  "0 6px 16px rgba(13,43,48,0.08), 0 2px 4px rgba(13,43,48,0.04)",
  shLg:  "0 12px 32px rgba(13,43,48,0.10)",
  shXl:  "0 24px 64px rgba(13,43,48,0.18)",
  shCardHover: "0 12px 32px rgba(29,107,120,0.16)",
} as const;

export type Tokens = typeof tokens;

// Inject KoHo from Google Fonts once (idempotent). Components call this from useEffect.
export function ensureKoHo() {
  if (typeof document === "undefined") return;
  if (document.getElementById("koho-font")) return;
  const link = document.createElement("link");
  link.id = "koho-font";
  link.rel = "stylesheet";
  link.href = "https://fonts.googleapis.com/css2?family=KoHo:ital,wght@0,300;0,400;0,500;0,700;1,400;1,500;1,700&display=swap";
  document.head.appendChild(link);
}

// Reusable accent — italic gold pivot inside headlines
export const accentStyle: React.CSSProperties = {
  fontStyle: "italic",
  color: tokens.gold,
  fontWeight: "inherit",
};
