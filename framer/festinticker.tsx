// FestinTicker.tsx — cream band, dot-separated label list
import * as React from "react";
import { addPropertyControls, ControlType } from "framer";
import { tokens, ensureKoHo } from "./tokens";

interface Props { items: string[]; }

export default function FestinTicker(props: Props) {
  React.useEffect(() => { ensureKoHo(); }, []);
  return (
    <section style={{
      background: tokens.cream, padding: "28px 0",
      borderTop: "1px solid rgba(13,43,48,0.04)",
      borderBottom: "1px solid rgba(13,43,48,0.04)",
      fontFamily: tokens.font,
    }}>
      <div style={{
        maxWidth: 1200, margin: "0 auto", padding: "0 32px",
        display: "flex", alignItems: "center", justifyContent: "center",
        gap: 14, flexWrap: "wrap",
        fontSize: 13, fontWeight: 600, color: tokens.inkMid,
        letterSpacing: "0.02em",
      }}>
        {props.items.map((it, i) => (
          <React.Fragment key={i}>
            <span>{it}</span>
            {i < props.items.length - 1 && <span style={{ color: tokens.gold, fontSize: 18, lineHeight: 1 }}>•</span>}
          </React.Fragment>
        ))}
      </div>
    </section>
  );
}

FestinTicker.defaultProps = {
  items: [
    "Formation professionnelle restauration",
    "Insertion sociale par la cuisine",
    "Pédagogie active & terrain",
    "Certifié Qualiopi",
    "Marseille PACA",
  ],
};

addPropertyControls(FestinTicker, {
  items: {
    type: ControlType.Array, title: "Items",
    control: { type: ControlType.String, title: "Item" },
  },
});
