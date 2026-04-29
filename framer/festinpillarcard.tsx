// FestinPillarCard.tsx — used in the "Former, inclure, transformer." Académie section
import * as React from "react";
import { addPropertyControls, ControlType } from "framer";
import { tokens, ensureKoHo } from "./tokens";

interface Props {
  iconChar: string;
  title: string;
  description: string;
  background: "cream" | "white";
}

export default function FestinPillarCard(props: Props) {
  React.useEffect(() => { ensureKoHo(); }, []);
  const [hover, setHover] = React.useState(false);

  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: "flex", gap: 18, padding: 20,
        background: hover ? "#fff" : (props.background === "cream" ? tokens.cream : "#fff"),
        borderRadius: 12,
        borderLeft: `3px solid ${hover ? tokens.teal : "transparent"}`,
        transform: hover ? "translateX(4px)" : "translateX(0)",
        boxShadow: hover ? tokens.shSm : "none",
        transition: `all 250ms ${tokens.ease}`,
        cursor: "pointer",
        fontFamily: tokens.font,
      }}
    >
      <div style={{
        width: 44, height: 44, borderRadius: 10,
        background: "#fff", color: tokens.teal,
        display: "grid", placeItems: "center",
        flexShrink: 0,
        fontSize: 22, fontWeight: 700,
      }}>{props.iconChar}</div>
      <div>
        <h4 style={{ fontSize: 16, fontWeight: 700, margin: "0 0 4px", color: tokens.ink }}>{props.title}</h4>
        <p style={{ fontSize: 14, color: tokens.inkMid, lineHeight: 1.5, margin: 0 }}>{props.description}</p>
      </div>
    </div>
  );
}

FestinPillarCard.defaultProps = {
  iconChar: "✦",
  title: "Pédagogie active & terrain",
  description: "Mises en situation réelles, pratique intensive en cuisine, stages en restaurant. On apprend en faisant.",
  background: "cream",
};

addPropertyControls(FestinPillarCard, {
  iconChar:    { type: ControlType.String, title: "Icon glyph" },
  title:       { type: ControlType.String, title: "Title" },
  description: { type: ControlType.String, title: "Description", displayTextArea: true },
  background:  {
    type: ControlType.Enum, title: "Background",
    options: ["cream", "white"], optionTitles: ["Cream", "White"],
    defaultValue: "cream",
  },
});
