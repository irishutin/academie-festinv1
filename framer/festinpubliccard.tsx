// FestinPublicCard.tsx — large or small "publics" card with overlaid photo
import * as React from "react";
import { addPropertyControls, ControlType } from "framer";
import { tokens, ensureKoHo } from "./tokens";

interface Props {
  image: string;
  tag: string;
  title: string;
  description: string;
  ctaLabel: string;
  href: string;
  size: "large" | "regular";
}

export default function FestinPublicCard(props: Props) {
  React.useEffect(() => { ensureKoHo(); }, []);
  const [hover, setHover] = React.useState(false);
  const large = props.size === "large";

  return (
    <a
      href={props.href}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        position: "relative", display: "flex", flexDirection: "column",
        justifyContent: "flex-end",
        borderRadius: 14, overflow: "hidden",
        minHeight: large ? 580 : 280,
        padding: 28, color: "#fff", textDecoration: "none",
        transform: hover ? "translateY(-3px)" : "translateY(0)",
        transition: `transform 300ms ${tokens.ease}`,
        fontFamily: tokens.font,
        boxSizing: "border-box",
      }}
    >
      <div style={{
        position: "absolute", inset: 0, zIndex: 0,
        background: `url(${props.image}) center/cover no-repeat`,
        transform: hover ? "scale(1.04)" : "scale(1)",
        transition: `transform 600ms ${tokens.ease}`,
      }}>
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(180deg,rgba(10,45,51,0) 30%,rgba(10,45,51,0.85) 100%)",
        }}/>
      </div>
      <span style={{
        position: "relative", zIndex: 2,
        display: "inline-block", alignSelf: "flex-start",
        background: tokens.gold, color: tokens.ink,
        fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase",
        padding: "5px 12px", borderRadius: 999, marginBottom: 12,
      }}>{props.tag}</span>
      <h3 style={{
        position: "relative", zIndex: 2,
        fontSize: large ? 32 : 26, fontWeight: 700, margin: "0 0 8px", lineHeight: 1.2,
      }}>{props.title}</h3>
      <p style={{
        position: "relative", zIndex: 2,
        fontSize: 14, color: "rgba(255,255,255,0.85)", lineHeight: 1.55,
        margin: "0 0 14px", maxWidth: 460,
      }}>{props.description}</p>
      <span style={{
        position: "relative", zIndex: 2,
        color: tokens.goldLight, fontSize: 14, fontWeight: 700,
      }}>{props.ctaLabel} →</span>
    </a>
  );
}

FestinPublicCard.defaultProps = {
  image: "",
  tag: "Professionnel·les",
  title: "Restaurateurs, managers & équipes",
  description: "Prévention des VSS, management juste, accueil de la diversité. Formats courts, exigeants, opérationnels.",
  ctaLabel: "Découvrir les formations",
  href: "#/formations",
  size: "large",
};

addPropertyControls(FestinPublicCard, {
  image:       { type: ControlType.Image, title: "Image" },
  tag:         { type: ControlType.String, title: "Tag" },
  title:       { type: ControlType.String, title: "Title" },
  description: { type: ControlType.String, title: "Description", displayTextArea: true },
  ctaLabel:    { type: ControlType.String, title: "CTA label" },
  href:        { type: ControlType.Link,   title: "Link" },
  size:        {
    type: ControlType.Enum, title: "Size",
    options: ["large", "regular"], optionTitles: ["Large (hero)", "Regular"],
    defaultValue: "large",
  },
});
