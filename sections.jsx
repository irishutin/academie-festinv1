// Sections.jsx — Ticker, Académie, Publics, Témoignages, Contact, Footer
function Ticker() {
  const items = window.ACADEMIE_DATA.ticker;
  return (
    <section className="ticker" style={{padding:'28px 0'}}>
      <div className="container">
        <div className="ticker__inner">
          {items.map((it, i) => (
            <React.Fragment key={i}>
              <span>{it}</span>
              {i < items.length - 1 && <span className="ticker__dot">•</span>}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}

function Academie() {
  const pillars = window.ACADEMIE_DATA.pillars;
  return (
    <section className="academie" id="academie">
      <div className="container">
        <div className="academie__grid">
          <div className="academie__photo">
            <img src="../../assets/photo-groupe-portrait.jpg" alt="Promo Académie Festin" />
            <div className="academie__caption">« Promo 2023 — Des Étoiles et des Femmes ». Un collectif d'apprenantes formé à Marseille, en chemin vers le CAP.</div>
          </div>
          <div className="academie__text">
            <span className="eyebrow">L'Académie Festin</span>
            <h2 className="h2">Former, inclure, <em className="accent">transformer.</em></h2>
            <p className="lede">Né du terrain de l'association Festin, pionnière de l'insertion par la cuisine depuis 2015, l'Académie est un organisme de formation certifié Qualiopi spécialisé dans les métiers de la restauration.</p>
            <p className="body">Co-porté avec Estello Formation, nous concevons des parcours qui allient exigence pédagogique, impact social et expertise sectorielle — à condition de former autrement.</p>
            <div className="pillars">
              {pillars.map((p, i) => (
                <div className="pillar" key={i}>
                  <div className="pillar__icon"><i data-lucide={p.icon} style={{width:22,height:22}}/></div>
                  <div><h4>{p.title}</h4><p>{p.desc}</p></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Publics() {
  const pubs = window.ACADEMIE_DATA.publics;
  const large = pubs[0];
  const right = pubs.slice(1);
  return (
    <section className="publics">
      <div className="container">
        <div className="publics__head">
          <span className="eyebrow">Nos publics</span>
          <h2 className="h2">Deux publics, une même <em className="accent">exigence</em></h2>
          <p className="lede" style={{marginTop:14}}>L'Académie s'adresse autant aux professionnel·les en poste qu'aux personnes éloignées de l'emploi.</p>
        </div>
        <div className="publics__grid">
          <a className="public-card large" href="#/formations">
            <div className="public-card__bg" style={{background:`url(${large.img}) center/cover no-repeat`}}/>
            <span className="public-card__tag">{large.tag}</span>
            <h3>{large.title}</h3>
            <p>{large.desc}</p>
            <span className="public-card__lnk">Découvrir les formations →</span>
          </a>
          <div className="publics__right">
            {right.map((p, i) => (
              <a className="public-card" href="#/formations" key={i}>
                <div className="public-card__bg" style={{background:`url(${p.img}) center/cover no-repeat`}}/>
                <span className="public-card__tag">{p.tag}</span>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <span className="public-card__lnk">Découvrir →</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Temoignages() {
  const t = window.ACADEMIE_DATA.testimonials;
  return (
    <section className="temoignages">
      <div className="container">
        <div className="publics__head">
          <span className="eyebrow">Témoignages</span>
          <h2 className="h2">Ce que disent nos <em className="accent">apprenant·es &amp; partenaires</em></h2>
        </div>
        <div className="temoignages__top">
          <div className="quote">
            <div className="quote__mark">"</div>
            <p>{t[0].quote}</p>
            <div><div className="quote__author">— {t[0].author}</div><div className="quote__role">{t[0].role}</div></div>
          </div>
          <div className="quote">
            <div className="quote__mark">"</div>
            <p>{t[1].quote}</p>
            <div><div className="quote__author">— {t[1].author}</div><div className="quote__role">{t[1].role}</div></div>
          </div>
          <div className="quote-photo" style={{backgroundImage:'url(../../assets/photo-micro-temoignage.jpg)'}}/>
        </div>
        <div className="temoignages__bot">
          <div className="quote quote--dark">
            <div className="quote__mark">"</div>
            <p>{t[2].quote}</p>
            <div><div className="quote__author">— {t[2].author}</div><div className="quote__role">{t[2].role}</div></div>
          </div>
          <div className="quote quote--dark">
            <div className="quote__mark">"</div>
            <p>{t[3].quote}</p>
            <div><div className="quote__author">— {t[3].author}</div><div className="quote__role">{t[3].role}</div></div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const c = window.ACADEMIE_DATA.contact;
  const [sent, setSent] = React.useState(false);
  return (
    <section className="contact" id="contact">
      <div className="container">
        <div className="contact__grid">
          <div className="contact__info">
            <div>
              <span className="eyebrow">Contact</span>
              <h2 className="h2">Une question ? <em className="accent">Parlons-en.</em></h2>
              <p className="lede" style={{marginTop:12}}>Notre équipe pédagogique vous répond sous 48h ouvrées.</p>
            </div>
            <div className="contact-items">
              <div className="contact-item"><div className="contact-item__icon"><i data-lucide="mail" style={{width:18,height:18}}/></div><div><div className="contact-item__lbl">Email</div><div className="contact-item__v">{c.email}</div></div></div>
              <div className="contact-item"><div className="contact-item__icon"><i data-lucide="phone" style={{width:18,height:18}}/></div><div><div className="contact-item__lbl">Téléphone</div><div className="contact-item__v">{c.phone}</div></div></div>
              <div className="contact-item"><div className="contact-item__icon"><i data-lucide="map-pin" style={{width:18,height:18}}/></div><div><div className="contact-item__lbl">Adresse</div><div className="contact-item__v">{c.address}</div></div></div>
              <div className="contact-item"><div className="contact-item__icon"><i data-lucide="file-text" style={{width:18,height:18}}/></div><div><div className="contact-item__lbl">NDA / Siret</div><div className="contact-item__v">NDA {c.nda} · Siret {c.siret}</div></div></div>
            </div>
            <div className="refs">
              <div className="ref-card"><div className="ref-card__lbl">Référente pédagogique</div><div className="ref-card__name">{c.referent}</div><div className="ref-card__role">Coordination des formations</div></div>
              <div className="ref-card"><div className="ref-card__lbl">Référente handicap</div><div className="ref-card__name">{c.referent}</div><div className="ref-card__role">Accessibilité &amp; aménagements</div></div>
            </div>
          </div>
          <div className="contact__form">
            <h3 className="h3">Écrivez-nous</h3>
            <p className="body">Nous revenons vers vous rapidement avec une proposition adaptée à votre besoin.</p>
            {sent ? (
              <div className="form-success"><b>Merci, votre message a été envoyé.</b><br/>Nous vous répondrons sous 48h à l'adresse indiquée.</div>
            ) : (
              <form onSubmit={(e)=>{e.preventDefault();setSent(true);}}>
                <div className="field-row">
                  <div className="field"><label>Prénom</label><input required defaultValue=""/></div>
                  <div className="field"><label>Nom</label><input required/></div>
                </div>
                <div className="field"><label>Email</label><input type="email" required placeholder="vous@exemple.fr"/></div>
                <div className="field"><label>Organisation</label><input placeholder="Restaurant, OPCO, collectivité…"/></div>
                <div className="field"><label>Vous êtes</label><select defaultValue=""><option value="" disabled>Choisir un profil</option><option>Professionnel·le de la restauration</option><option>Apprenant·e potentiel·le</option><option>Partenaire / financeur</option><option>Autre</option></select></div>
                <div className="field"><label>Formation concernée</label><select defaultValue=""><option value="">Toutes formations / je ne sais pas encore</option><option>Prévention des VSS</option><option>Management juste &amp; inclusif</option><option>Étoiles &amp; Femmes — TFP</option><option>Étoiles &amp; Femmes — CAP</option><option>Tournesol — Réfugié·es</option></select></div>
                <div className="field"><label>Message</label><textarea placeholder="Votre besoin, votre contexte…"/></div>
                <button type="submit" className="btn btn--teal" style={{width:'100%',justifyContent:'center'}}>Envoyer le message</button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const data = window.ACADEMIE_DATA;
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <img src={data.brand.logo} alt="festin"/>
            <p>L'Académie Festin est l'organisme de formation de l'association Festin, dédié à la formation des professionnel·les de la restauration et à l'insertion par la cuisine depuis 2015.</p>
            <span className="footer__qpill"><i data-lucide="award" style={{width:14,height:14}}/> Certifié Qualiopi</span>
          </div>
          <div>
            <h5>Formations</h5>
            <ul>
              <li><a href="#/formations/vss">Prévention VSS</a></li>
              <li><a href="#/formations/management">Management juste</a></li>
              <li><a href="#/formations/tfp">Étoiles &amp; Femmes — TFP</a></li>
              <li><a href="#/formations/cap">Étoiles &amp; Femmes — CAP</a></li>
              <li><a href="#/formations/tournesol">Tournesol — Réfugié·es</a></li>
            </ul>
          </div>
          <div>
            <h5>L'Académie</h5>
            <ul>
              <li><a href="#/about">Qui sommes-nous</a></li>
              <li><a href="#/about">Notre pédagogie</a></li>
              <li><a href="#/about">Partenaires</a></li>
              <li><a href="#/contact">Contact</a></li>
            </ul>
          </div>
          <div>
            <h5>Documents</h5>
            <ul>
              <li><a>Certificat Qualiopi (PDF)</a></li>
              <li><a>Règlement intérieur</a></li>
              <li><a>CGV</a></li>
              <li><a>Mentions légales</a></li>
            </ul>
          </div>
        </div>
        <div className="footer__bottom">
          <span>© 2026 Académie Festin · Un dispositif de <a>l'association Festin</a> · co-porté avec Estello Formation</span>
          <span>NDA {data.contact.nda} · Siret {data.contact.siret}</span>
        </div>
      </div>
    </footer>
  );
}

window.Ticker = Ticker;
window.Academie = Academie;
window.Publics = Publics;
window.Temoignages = Temoignages;
window.Contact = Contact;
window.Footer = Footer;
