export default function ProjectToolbar({ recherche, onRechercheChange, categorie, onCategorieChange, favorisSeulement, onFavorisChange, categories }) {
  return (
    <div className="toolbar" role="group" aria-label="Filtres des projets">
      <label htmlFor="recherche-projets">Rechercher
        <input id="recherche-projets" type="search" value={recherche} onChange={e => onRechercheChange(e.target.value)} placeholder="Titre du projet" />
      </label>
      <label htmlFor="categorie-projets">Catégorie
        <select id="categorie-projets" value={categorie} onChange={e => onCategorieChange(e.target.value)}>
          <option value="toutes">Toutes</option>
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </label>
      <label className="check"><input type="checkbox" checked={favorisSeulement} onChange={e => onFavorisChange(e.target.checked)} /> Favoris seulement</label>
    </div>
  );
}
