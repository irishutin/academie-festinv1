// FestinPageHeader.tsx — dark teal banner used on inner pages
import * as React from "react";
import { addPropertyControls, ControlType } from "framer";
import { tokens, accentStyle, ensureKoHo } from "./tokens";

interface Crumb { label: string; href: string; }
interface Props {
  eyebrow: string;
  title: string;
  accent: string;
  subtitle: string;
  breadcrumb: Crumb[];
}

export default function FestinPageHeader(props: Props) {
  React.useEffect(() => { ensureKoHo(); }, []);
  return (
    <section style={{
      position: "relative",
      background: tokens.tealDeep, color: "#fff",
      padding: "156px 32px 72px",
      overflow: "hidden",
      fontFamily: tokens.font,
      boxSizing: "border-box",
    }}>
      <div style={{
        position: "absolute", inset: 0, opacity: 0.6,
        backgroundImage: `linear-gradient(rgba(255,255,255,.04) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.04) 1px,transparent 1px)`,
        backgroundSize: "32px 32px",
      }}/>
      <div style={{
        position: "absolute", right: -120, top: -80, width: 420, height: 420,
        background: "radial-gradient(circle, rgba(232,168,37,0.16) 0%, transparent 70%)",
        pointerEvents: "none",
      }}/>
      <div style={{ position: "relative", zIndex: 2, maxWidth: 1200, margin: "0 auto" }}>
        {props.breadcrumb.length > 0 && (
          <nav style={{
            display: "flex", alignItems: "center", gap: 10,
            fontSize: 13, color: "rgba(255,255,255,0.6)",
            marginBottom: 32, flexWrap: "wrap",
          }}>
            {props.breadcrumb.map((b, i) => (
              <React.Fragment key={i}>
                {i > 0 && <span style={{ color: "rgba(255,255,255,0.3)" }}>/</span>}
                {b.href
                  ? <a href={b.href} style={{ color: "rgba(255,255,255,0.7)", textDecoration: "none" }}>{b.label}</a>
                  : <span style={{ color: "#fff", fontWeight: 600 }}>{b.label}</span>}
              </React.Fragment>
            ))}
          </nav>
        )}
        <span style={{
          display: "inline-block", fontSize: 12, fontWeight: 700,
          letterSpacing: "0.14em", textTransform: "uppercase",
          color: tokens.gold, marginBottom: 14,
        }}>{props.eyebrow}</span>
        <h1 style={{
          fontSize: 64, fontWeight: 700, lineHeight: 1.1, letterSpacing: "-0.01em",
          margin: "6px 0 0", maxWidth: 880,
        }}>
          {props.title} {props.accent && <em style={accentStyle}>{props.accent}</em>}
        </h1>
        {props.subtitle && (
          <p style={{
            fontSize: 18, lineHeight: 1.7,
            color: "rgba(255,255,255,0.78)",
            marginTop: 18, maxWidth: 680,
          }}>{props.subtitle}</p>
        )}
      </div>
    </section>
  );
}

FestinPageHeader.defaultProps = {
  eyebrow: "Catalogue",
  title: "Toutes nos",
  accent: "formations",
  subtitle: "Cinq parcours, deux publics, une même exigence pédagogique.",
  breadcrumb: [
    { label: "Accueil", href: "#/" },
    { label: "Formations", href: "" },
  ],
};

addPropertyControls(FestinPageHeader, {
  eyebrow:  { type: ControlType.String, title: "Eyebrow" },
  title:    { type: ControlType.String, title: "Title" },
  accent:   { type: ControlType.String, title: "Italic accent" },
  subtitle: { type: ControlType.String, title: "Subtitle", displayTextArea: true },
  breadcrumb: {
    type: ControlType.Array, title: "Breadcrumb",
    control: { type: ControlType.Object, controls: {
      label: { type: ControlType.String, title: "Label" },
      href:  { type: ControlType.Link,   title: "Link (empty = current)" },
    }},
  },
});
