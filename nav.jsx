// Nav.jsx — fixed top navigation; hash-based multi-page routing
const { useState, useEffect } = React;

function NavIcon({ name, size = 16 }) {
  return <i data-lucide={name} style={{ width: size, height: size }} />;
}

function useRoute() {
  const [hash, setHash] = useState(window.location.hash || '#/');
  useEffect(() => {
    const onHash = () => setHash(window.location.hash || '#/');
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  return hash;
}

function isActive(hash, target) {
  if (target === '#/') return hash === '#/' || hash === '' || hash === '#';
  return hash === target || hash.startsWith(target + '/');
}

function Nav() {
  const [open, setOpen] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const data = window.ACADEMIE_DATA;
  const hash = useRoute();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menus on route change + scroll to top
  useEffect(() => {
    setOpen(null);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [hash]);

  useEffect(() => { if (window.lucide) window.lucide.createIcons(); });

  return (
    <nav className={"nav" + (scrolled ? " scrolled" : "")}>
      <div className="nav__inner">
        <a href="#/" className="nav__logo">
          <img src={data.brand.logo} alt="festin" />
        </a>
        <div className="nav__menu">
          <a className={"nav__link" + (isActive(hash, '#/about') ? ' active' : '')} href="#/about">Qui sommes-nous</a>
          <div className={"nav__item" + (open === 'form' ? ' open' : '')}
               onMouseEnter={() => setOpen('form')}
               onMouseLeave={() => setOpen(null)}>
            <a className={"nav__link" + (isActive(hash, '#/formations') ? ' active' : '')} href="#/formations">
              Formations <NavIcon name="chevron-down" />
            </a>
            <div className="nav__dropdown">
              <div className="nav__dd-cat">Professionnel·les</div>
              <a className="nav__dd-item" href="#/formations/vss">
                <div className="nav__dd-icon"><NavIcon name="shield-check" size={20}/></div>
                <div className="nav__dd-text"><h4>Prévention des VSS</h4><p>Violences sexistes et sexuelles en restauration</p></div>
              </a>
              <a className="nav__dd-item" href="#/formations/management">
                <div className="nav__dd-icon"><NavIcon name="handshake" size={20}/></div>
                <div className="nav__dd-text"><h4>Management juste &amp; inclusif</h4><p>Recruter, fidéliser, manager autrement</p></div>
              </a>
              <div className="nav__dd-divider" />
              <div className="nav__dd-cat">Publics éloignés de l'emploi</div>
              <a className="nav__dd-item" href="#/formations/tfp">
                <div className="nav__dd-icon"><NavIcon name="sparkles" size={20}/></div>
                <div className="nav__dd-text"><h4>Étoiles &amp; Femmes — TFP</h4><p>Titre professionnel cuisine, 4 mois</p></div>
              </a>
              <a className="nav__dd-item" href="#/formations/cap">
                <div className="nav__dd-icon"><NavIcon name="sparkles" size={20}/></div>
                <div className="nav__dd-text"><h4>Étoiles &amp; Femmes — CAP</h4><p>CAP cuisine en 11 mois</p></div>
              </a>
              <a className="nav__dd-item" href="#/formations/tournesol">
                <div className="nav__dd-icon"><NavIcon name="globe" size={20}/></div>
                <div className="nav__dd-text"><h4>Tournesol — Réfugié·es</h4><p>Insertion par la cuisine, 5 mois</p></div>
              </a>
              <div className="nav__dd-divider" />
              <a className="nav__dd-all" href="#/formations">Voir toutes les formations <NavIcon name="arrow-right" size={14}/></a>
            </div>
          </div>
          <a className="nav__cta" href="#/contact">Contactez-nous</a>
        </div>
      </div>
    </nav>
  );
}

window.Nav = Nav;
window.NavIcon = NavIcon;
window.useRoute = useRoute;
