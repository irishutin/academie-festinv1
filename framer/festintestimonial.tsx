// FestinTestimonial.tsx — quote card, light or dark variant
import * as React from "react";
import { addPropertyControls, ControlType } from "framer";
import { tokens, ensureKoHo } from "./tokens";

interface Props {
  quote: string;
  author: string;
  role: string;
  variant: "light" | "dark";
}

export default function FestinTestimonial(props: Props) {
  React.useEffect(() => { ensureKoHo(); }, []);
  const dark = props.variant === "dark";
  return (
    <div style={{
      background: dark ? tokens.tealDeep : "#fff",
      color: dark ? "#fff" : tokens.ink,
      borderRadius: 14,
      padding: dark ? 36 : 28,
      display: "flex", flexDirection: "column", gap: 14,
      fontFamily: tokens.font,
      width: "100%", boxSizing: "border-box",
    }}>
      <div style={{
        fontSize: 48, lineHeight: 0.6, fontWeight: 700,
        color: dark ? tokens.goldLight : tokens.gold,
      }}>"</div>
      <p style={{
        fontStyle: "italic",
        fontSize: dark ? 18 : 16,
        lineHeight: 1.6,
        color: dark ? "rgba(255,255,255,0.92)" : tokens.ink,
        margin: 0,
      }}>{props.quote}</p>
      <div>
        <div style={{
          fontSize: 13, fontWeight: 700, letterSpacing: "0.04em",
          color: dark ? tokens.goldLight : tokens.teal,
        }}>— {props.author}</div>
        <div style={{
          fontSize: 12, fontWeight: 400, marginTop: 2,
          color: dark ? "rgba(255,255,255,0.6)" : tokens.inkSoft,
        }}>{props.role}</div>
      </div>
    </div>
  );
}

FestinTestimonial.defaultProps = {
  quote: "Cette formation a transformé notre manière de manager. Concrète, exigeante, humaine — et utile dès le lundi suivant.",
  author: "Claire M.",
  role: "Cheffe d'équipe, Les Bords de Mer",
  variant: "light",
};

addPropertyControls(FestinTestimonial, {
  quote:   { type: ControlType.String, title: "Quote", displayTextArea: true },
  author:  { type: ControlType.String, title: "Author" },
  role:    { type: ControlType.String, title: "Role" },
  variant: {
    type: ControlType.Enum, title: "Variant",
    options: ["light", "dark"], optionTitles: ["Light (cream bg)", "Dark (deep teal)"],
    defaultValue: "light",
  },
});
