// FestinFooter.tsx — deep teal footer with 4 columns
import * as React from "react";
import { addPropertyControls, ControlType } from "framer";
import { tokens, ensureKoHo } from "./tokens";

interface Link { label: string; href: string; }
interface Column { title: string; links: Link[]; }
interface Props {
  logo: string;
  blurb: string;
  qualioPiText: string;
  columns: Column[];
  legal: string;
  legalRight: string;
}

export default function FestinFooter(props: Props) {
  React.useEffect(() => { ensureKoHo(); }, []);
  return (
    <footer style={{
      background: tokens.tealDeep, color: "rgba(255,255,255,0.7)",
      padding: "64px 32px 24px", fontFamily: tokens.font,
      boxSizing: "border-box",
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr 1fr 1fr", gap: 48 }}>
          <div>
            {props.logo
              ? <img src={props.logo} alt="festin" style={{ height: 36, filter: "brightness(0) invert(1)", marginBottom: 14 }}/>
              : <div style={{ fontSize: 22, fontWeight: 700, fontStyle: "italic", color: "#fff", marginBottom: 14, letterSpacing: "-0.02em" }}>festin</div>}
            <p style={{ fontSize: 13, lineHeight: 1.6, maxWidth: 320, margin: "0 0 16px" }}>{props.blurb}</p>
            <span style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              padding: "6px 12px",
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.12)",
              borderRadius: 999,
              fontSize: 12, fontWeight: 700, color: tokens.goldLight,
            }}>✦ {props.qualioPiText}</span>
          </div>
          {props.columns.map((col, i) => (
            <div key={i}>
              <h5 style={{
                color: "#fff", fontSize: 13, fontWeight: 700,
                letterSpacing: "0.04em", textTransform: "uppercase",
                margin: "0 0 14px",
              }}>{col.title}</h5>
              <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {col.links.map((l, j) => (
                  <li key={j} style={{ marginBottom: 8, fontSize: 13 }}>
                    <a href={l.href} style={{ color: "inherit", textDecoration: "none" }}>{l.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div style={{
          marginTop: 48, paddingTop: 20,
          borderTop: "1px solid rgba(255,255,255,0.1)",
          display: "flex", justifyContent: "space-between", flexWrap: "wrap",
          gap: 12, fontSize: 12, color: "rgba(255,255,255,0.5)",
        }}>
          <span>{props.legal}</span>
          <span>{props.legalRight}</span>
        </div>
      </div>
    </footer>
  );
}

FestinFooter.defaultProps = {
  logo: "",
  blurb: "L'Académie Festin est l'organisme de formation de l'association Festin, dédié à la formation des professionnel·les de la restauration et à l'insertion par la cuisine depuis 2015.",
  qualioPiText: "Certifié Qualiopi",
  columns: [
    { title: "Formations", links: [
      { label: "Prévention VSS",    href: "#/formations/vss" },
      { label: "Management juste",  href: "#/formations/management" },
      { label: "Étoiles & Femmes — TFP", href: "#/formations/tfp" },
      { label: "Étoiles & Femmes — CAP", href: "#/formations/cap" },
      { label: "Tournesol — Réfugié·es", href: "#/formations/tournesol" },
    ]},
    { title: "L'Académie", links: [
      { label: "Qui sommes-nous", href: "#/about" },
      { label: "Notre pédagogie", href: "#/about" },
      { label: "Partenaires",     href: "#/about" },
      { label: "Contact",         href: "#/contact" },
    ]},
    { title: "Documents", links: [
      { label: "Certificat Qualiopi (PDF)", href: "#" },
      { label: "Règlement intérieur",       href: "#" },
      { label: "CGV",                       href: "#" },
      { label: "Mentions légales",          href: "#" },
    ]},
  ],
  legal: "© 2026 Académie Festin · Un dispositif de l'association Festin · co-porté avec Estello Formation",
  legalRight: "NDA 93132168513 · Siret 924 202 831 00013",
};

addPropertyControls(FestinFooter, {
  logo:         { type: ControlType.Image,  title: "Logo" },
  blurb:        { type: ControlType.String, title: "Blurb", displayTextArea: true },
  qualioPiText: { type: ControlType.String, title: "Qualiopi pill" },
  columns: {
    type: ControlType.Array, title: "Columns",
    control: { type: ControlType.Object, controls: {
      title: { type: ControlType.String, title: "Column title" },
      links: {
        type: ControlType.Array, title: "Links",
        control: { type: ControlType.Object, controls: {
          label: { type: ControlType.String, title: "Label" },
          href:  { type: ControlType.Link,   title: "Link" },
        }},
      },
    }},
    maxCount: 4,
  },
  legal:      { type: ControlType.String, title: "Legal (left)" },
  legalRight: { type: ControlType.String, title: "Legal (right)" },
});
