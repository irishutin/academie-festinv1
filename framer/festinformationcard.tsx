// FestinFormationCard.tsx — single formation card (used in grids)
import * as React from "react";
import { addPropertyControls, ControlType } from "framer";
import { tokens, ensureKoHo } from "./tokens";

interface Props {
  image: string;
  category: string;
  title: string;
  description: string;
  duration: string;
  format: string;
  price: string;
  publicLabel: string;
  href: string;
  wide: boolean;
}

export default function FestinFormationCard(props: Props) {
  React.useEffect(() => { ensureKoHo(); }, []);
  const [hover, setHover] = React.useState(false);
  const wide = props.wide;

  return (
    <a
      href={props.href}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: "flex", flexDirection: wide ? "row" : "column",
        background: "#fff",
        border: `1px solid ${hover ? tokens.tealTint2 : tokens.line}`,
        borderRadius: 14, overflow: "hidden",
        textDecoration: "none", color: tokens.ink,
        boxShadow: hover ? tokens.shCardHover : "none",
        transform: hover ? "translateY(-3px)" : "translateY(0)",
        transition: `all 300ms ${tokens.ease}`,
        fontFamily: tokens.font,
        cursor: "pointer",
      }}
    >
      <div style={{
        position: "relative", overflow: "hidden",
        width: wide ? 360 : "100%",
        flexShrink: 0,
        aspectRatio: wide ? undefined : "16/9",
      }}>
        <img src={props.image} alt={props.title} style={{
          width: "100%", height: "100%", objectFit: "cover",
          transform: hover ? "scale(1.04)" : "scale(1)",
          transition: `transform 600ms ${tokens.ease}`,
        }}/>
      </div>
      <div style={{ padding: 24, display: "flex", flexDirection: "column", flex: 1 }}>
        <span style={{
          fontSize: 12, fontWeight: 700, letterSpacing: "0.14em",
          textTransform: "uppercase", color: tokens.teal, marginBottom: 8,
        }}>{props.category}</span>
        <h3 style={{ fontSize: 20, fontWeight: 700, margin: "0 0 8px", lineHeight: 1.3 }}>{props.title}</h3>
        <p style={{ fontSize: 14, color: tokens.inkMid, lineHeight: 1.5, margin: "0 0 16px", flex: 1 }}>
          {props.description}
        </p>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 18 }}>
          <Chip>⏱ {props.duration}</Chip>
          <Chip>📍 {props.format}</Chip>
          <Chip>€ {props.price}</Chip>
        </div>
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          paddingTop: 16, borderTop: `1px solid ${tokens.line}`,
        }}>
          <span style={{
            color: tokens.gold, fontSize: 14, fontWeight: 700,
            display: "inline-flex", alignItems: "center",
            gap: hover ? 10 : 6, transition: "gap 200ms",
          }}>Voir le détail →</span>
          <span style={{ fontSize: 11, color: tokens.inkSoft, fontWeight: 600, textAlign: "right", maxWidth: 200 }}>
            {props.publicLabel}
          </span>
        </div>
      </div>
    </a>
  );
}

function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 5,
      fontSize: 11, fontWeight: 700, padding: "4px 10px", borderRadius: 999,
      background: tokens.tealTint, color: tokens.teal,
    }}>{children}</span>
  );
}

FestinFormationCard.defaultProps = {
  image: "",
  category: "Professionnels",
  title: "Prévention des VSS en restauration",
  description: "Identifier, prévenir et agir contre les violences sexistes et sexuelles en milieu professionnel.",
  duration: "1 jour",
  format: "Présentiel",
  price: "180 €/pers",
  publicLabel: "Tout·e professionnel·le de la restauration",
  href: "#/formations/vss",
  wide: false,
};

addPropertyControls(FestinFormationCard, {
  image:       { type: ControlType.Image, title: "Image" },
  category:    { type: ControlType.String, title: "Category" },
  title:       { type: ControlType.String, title: "Title" },
  description: { type: ControlType.String, title: "Description", displayTextArea: true },
  duration:    { type: ControlType.String, title: "Duration" },
  format:      { type: ControlType.String, title: "Format" },
  price:       { type: ControlType.String, title: "Price" },
  publicLabel: { type: ControlType.String, title: "Public label" },
  href:        { type: ControlType.Link,   title: "Link" },
  wide:        { type: ControlType.Boolean, title: "Wide layout", defaultValue: false },
});
