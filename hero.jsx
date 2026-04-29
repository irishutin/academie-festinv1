// Hero.jsx — deep teal hero with photo at 18%, gold pill, italic gold accent
function Hero() {
  const data = window.ACADEMIE_DATA;
  return (
    <section className="hero">
      <div className="hero__photo" />
      <div className="container">
        <div className="hero__inner">
          <div>
            <span className="hero__pill"><i data-lucide="award" style={{width:14,height:14}}/> Certifié Qualiopi</span>
            <h1>Se former, évoluer, <em className="accent">accéder à l'emploi</em> dans la restauration</h1>
            <p className="lede">L'Académie Festin forme les professionnel·les de la restauration et accompagne les publics éloignés de l'emploi vers des parcours exigeants, humains et certifiants.</p>
            <div className="hero__btns">
              <a href="#/formations" className="btn btn--gold">Découvrir nos formations <i data-lucide="arrow-right" style={{width:16,height:16}}/></a>
              <a href="#/contact" className="btn btn--ghost-w">Nous contacter</a>
            </div>
          </div>
          <div className="hero__side">
            <div className="hero__qualiopi">
              <div className="hero__qualiopi-mark">✦</div>
              <div>
                <h4>Organisme certifié Qualiopi</h4>
                <p>au titre des actions de formation — depuis 2023</p>
              </div>
            </div>
            <div className="hero__stats">
              {data.stats.map((s, i) => (
                <div className="stat" key={i}>
                  <div className="stat__n">{s.value}<small>{s.unit}</small></div>
                  <div className="stat__l">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
window.Hero = Hero;
