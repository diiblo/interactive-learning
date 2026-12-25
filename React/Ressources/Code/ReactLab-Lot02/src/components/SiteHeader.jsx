export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="#contenu" aria-label="ReactLab, aller au contenu">ReactLab</a>
        <nav aria-label="Navigation principale">
          <a href="#presentation">À propos</a>
          <a href="#projets">Projets</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  );
}
