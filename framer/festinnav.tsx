// FestinNav.tsx — Fixed top navigation
import * as React from "react";
import { addPropertyControls, ControlType } from "framer";
import { tokens, ensureKoHo } from "./tokens";

interface NavLink { label: string; href: string; }
interface Props {
  logo: string;
  links: NavLink[];
  ctaLabel: string;
  ctaHref: string;
}

export default function FestinNav(props: Props) {
  React.useEffect(() => { ensureKoHo(); }, []);
  const [scrolled, setScrolled] = React.useState(false);
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      height: 76,
      background: "rgba(255,255,255,0.97)",
      backdropFilter: "blur(12px)",
      WebkitBackdropFilter: "blur(12px)",
      borderBottom: `1px solid ${tokens.line}`,
      boxShadow: scrolled ? tokens.shSm : "none",
      transition: "box-shadow 250ms",
      fontFamily: tokens.font,
    }}>
      <div style={{
        maxWidth: 1200, margin: "0 auto", padding: "0 32px", height: "100%",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <a href="#/" style={{ display: "flex", alignItems: "center" }}>
          {props.logo
            ? <img src={props.logo} alt="festin" style={{ height: 38 }}/>
            : <span style={{ fontSize: 22, fontWeight: 700, fontStyle: "italic", color: tokens.teal, letterSpacing: "-0.02em" }}>festin</span>}
        </a>
        <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
          {props.links.map((l, i) => (
            <a key={i} href={l.href} style={{
              padding: "10px 16px", fontSize: 14, fontWeight: 600,
              color: tokens.ink, borderRadius: 6, textDecoration: "none",
            }}>{l.label}</a>
          ))}
          <a href={props.ctaHref} style={{
            background: tokens.teal, color: "#fff",
            padding: "10px 22px", borderRadius: 999,
            fontSize: 14, fontWeight: 700, textDecoration: "none",
            marginLeft: 8,
          }}>{props.ctaLabel}</a>
        </div>
      </div>
    </nav>
  );
}

FestinNav.defaultProps = {
  logo: "",
  links: [
    { label: "Qui sommes-nous", href: "#/about" },
    { label: "Formations", href: "#/formations" },
  ],
  ctaLabel: "Contactez-nous",
  ctaHref: "#/contact",
};

addPropertyControls(FestinNav, {
  logo: { type: ControlType.Image, title: "Logo" },
  links: {
    type: ControlType.Array, title: "Links",
    control: { type: ControlType.Object, controls: {
      label: { type: ControlType.String, title: "Label" },
      href:  { type: ControlType.Link, title: "Link" },
    }},
  },
  ctaLabel: { type: ControlType.String, title: "CTA label" },
  ctaHref:  { type: ControlType.Link,   title: "CTA link" },
});
