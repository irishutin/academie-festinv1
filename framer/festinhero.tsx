// FestinHero.tsx — Académie Festin hero band
// Framer-compatible code component. Drop into a Framer project as a Code File,
// then drag onto the canvas. Editable props appear in the right rail.

import * as React from "react";
import { addPropertyControls, ControlType } from "framer";
import { tokens, accentStyle, ensureKoHo } from "./tokens";

interface Stat { value: string; unit: string; label: string; }
interface Props {
  pillText: string;
  headline: string;
  accent: string;
  headlineTail: string;
  lede: string;
  primaryCta: string;
  primaryHref: string;
  ghostCta: string;
  ghostHref: string;
  photoUrl: string;
  photoOpacity: number;
  qualioPiTitle: string;
  qualioPiSubtitle: string;
  stats: Stat[];
}

export default function FestinHero(props: Props) {
  React.useEffect(() => { ensureKoHo(); }, []);
  const {
    pillText, headline, accent, headlineTail, lede,
    primaryCta, primaryHref, ghostCta, ghostHref,
    photoUrl, photoOpacity,
    qualioPiTitle, qualioPiSubtitle,
    stats,
  } = props;

  return (
    <section style={{
      position: "relative",
      width: "100%",
      padding: "180px 32px 96px",
      background: tokens.tealDeep,
      color: "#fff",
      overflow: "hidden",
      fontFamily: tokens.font,
      boxSizing: "border-box",
    }}>
      {/* grid texture */}
      <div style={{
        position: "absolute", inset: 0, opacity: 0.6,
        backgroundImage: `linear-gradient(rgba(255,255,255,.04) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.04) 1px,transparent 1px)`,
        backgroundSize: "32px 32px",
        pointerEvents: "none",
      }}/>
      {/* photo */}
      {photoUrl ? (
        <div style={{
          position: "absolute", inset: 0,
          background: `url(${photoUrl}) center/cover no-repeat`,
          opacity: photoOpacity,
        }}>
          <div style={{
            position: "absolute", inset: 0,
            background: "linear-gradient(135deg,rgba(10,45,51,0.4) 0%,rgba(10,45,51,0.7) 100%)",
          }}/>
        </div>
      ) : null}

      <div style={{
        position: "relative",
        zIndex: 2,
        maxWidth: 1200, margin: "0 auto",
        display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 72, alignItems: "center",
      }}>
        <div>
          <span style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            background: "rgba(232,168,37,0.16)",
            border: "1px solid rgba(232,168,37,0.4)",
            color: tokens.goldLight,
            padding: "6px 14px", borderRadius: 999,
            fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase",
            marginBottom: 24,
          }}>{pillText}</span>
          <h1 style={{
            fontSize: 64, lineHeight: 1.08, letterSpacing: "-0.015em",
            fontWeight: 700, margin: "0 0 24px", maxWidth: 720,
          }}>
            {headline} <em style={accentStyle}>{accent}</em> {headlineTail}
          </h1>
          <p style={{
            fontSize: 18, lineHeight: 1.7,
            color: "rgba(255,255,255,0.82)",
            margin: "0 0 36px", maxWidth: 580,
          }}>{lede}</p>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            <a href={primaryHref} style={btnGold}>{primaryCta} →</a>
            <a href={ghostHref} style={btnGhostW}>{ghostCta}</a>
          </div>
        </div>

        <aside style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: 14, padding: 22,
            display: "flex", alignItems: "center", gap: 16,
          }}>
            <div style={{
              width: 56, height: 56, borderRadius: 12,
              background: tokens.gold, color: tokens.ink,
              display: "grid", placeItems: "center",
              fontWeight: 700, fontSize: 22, flexShrink: 0,
            }}>✦</div>
            <div>
              <h4 style={{ fontSize: 15, fontWeight: 700, color: "#fff", margin: "0 0 2px" }}>{qualioPiTitle}</h4>
              <p style={{ fontSize: 12, color: "rgba(255,255,255,0.65)", margin: 0 }}>{qualioPiSubtitle}</p>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            {stats.map((s, i) => (
              <div key={i} style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.10)",
                borderRadius: 14, padding: 18,
              }}>
                <div style={{ fontSize: 36, fontWeight: 700, color: tokens.gold, lineHeight: 1, letterSpacing: "-0.02em" }}>
                  {s.value}<small style={{ fontSize: 18 }}>{s.unit}</small>
                </div>
                <div style={{ fontSize: 12, color: "rgba(255,255,255,0.7)", marginTop: 6, lineHeight: 1.4 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}

const btnGold: React.CSSProperties = {
  display: "inline-flex", alignItems: "center", gap: 8,
  padding: "14px 26px", borderRadius: 6,
  fontSize: 15, fontWeight: 700,
  background: tokens.gold, color: tokens.ink,
  textDecoration: "none",
};
const btnGhostW: React.CSSProperties = {
  display: "inline-flex", alignItems: "center", gap: 8,
  padding: "12px 24px", borderRadius: 6,
  fontSize: 15, fontWeight: 700,
  background: "transparent", color: "#fff",
  border: "2px solid rgba(255,255,255,0.6)",
  textDecoration: "none",
};

FestinHero.defaultProps = {
  pillText: "Certifié Qualiopi",
  headline: "Se former, évoluer,",
  accent: "accéder à l'emploi",
  headlineTail: "dans la restauration",
  lede: "L'Académie Festin forme les professionnel·les de la restauration et accompagne les publics éloignés de l'emploi vers des parcours exigeants, humains et certifiants.",
  primaryCta: "Découvrir nos formations",
  primaryHref: "#/formations",
  ghostCta: "Nous contacter",
  ghostHref: "#/contact",
  photoUrl: "",
  photoOpacity: 0.18,
  qualioPiTitle: "Organisme certifié Qualiopi",
  qualioPiSubtitle: "au titre des actions de formation — depuis 2023",
  stats: [
    { value: "35", unit: "ans", label: "d'expérience terrain" },
    { value: "1000", unit: "+", label: "personnes formées" },
    { value: "96", unit: "%", label: "satisfaction stagiaires" },
    { value: "130", unit: "/an", label: "capacité actuelle" },
  ],
};

addPropertyControls(FestinHero, {
  pillText: { type: ControlType.String, title: "Pill" },
  headline: { type: ControlType.String, title: "Headline" },
  accent:   { type: ControlType.String, title: "Italic accent" },
  headlineTail: { type: ControlType.String, title: "Headline tail" },
  lede:     { type: ControlType.String, title: "Lede", displayTextArea: true },
  primaryCta:  { type: ControlType.String, title: "Primary CTA" },
  primaryHref: { type: ControlType.Link, title: "Primary link" },
  ghostCta:    { type: ControlType.String, title: "Ghost CTA" },
  ghostHref:   { type: ControlType.Link, title: "Ghost link" },
  photoUrl:    { type: ControlType.Image, title: "Background photo" },
  photoOpacity:{ type: ControlType.Number, title: "Photo opacity", min: 0, max: 1, step: 0.02 },
  qualioPiTitle:    { type: ControlType.String, title: "Qualiopi title" },
  qualioPiSubtitle: { type: ControlType.String, title: "Qualiopi subtitle" },
  stats: {
    type: ControlType.Array, title: "Stats",
    control: { type: ControlType.Object, controls: {
      value: { type: ControlType.String, title: "Value" },
      unit:  { type: ControlType.String, title: "Unit" },
      label: { type: ControlType.String, title: "Label" },
    }},
    maxCount: 4,
  },
});
