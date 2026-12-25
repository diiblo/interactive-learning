import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getProducts } from './api/shop';
import { ProductCard } from './components/ProductCard';
import { CheckoutForm } from './components/CheckoutForm';
import { useCart } from './state/cart';
import { money } from './utils/money';

export default function App() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Toutes');
  const [view, setView] = useState<'catalogue' | 'panier'>('catalogue');
  const [notice, setNotice] = useState('');
  const [receipt, setReceipt] = useState('');
  const query = useQuery({ queryKey: ['products'], queryFn: ({ signal }) => getProducts({ signal }), staleTime: 20_000, retry: 1 });
  const { cart, remove, clear } = useCart();
  const products = query.data ?? [];
  const count = Object.values(cart).reduce((sum, n) => sum + n, 0);
  const selected = products.filter(p => (cart[p.id] ?? 0) > 0);
  const total = selected.reduce((sum, p) => sum + p.priceCents * (cart[p.id] ?? 0), 0);
  const categories = [...new Set(products.map(p => p.category))].sort();
  const filtered = products.filter(p =>
    p.name.toLocaleLowerCase('fr').includes(search.toLocaleLowerCase('fr').trim()) &&
    (category === 'Toutes' || p.category === category));

  return <>
    <a className="skip-link" href="#contenu">Aller au contenu</a>
    <header className="site-header"><div className="header-inner">
      <div><strong className="brand">ShopFlow</strong><span className="subtitle"> Atelier React • commandes fictives</span></div>
      <nav aria-label="Navigation principale">
        <button type="button" aria-current={view === 'catalogue' ? 'page' : undefined}
          onClick={() => setView('catalogue')}>Catalogue</button>
        <button type="button" aria-current={view === 'panier' ? 'page' : undefined}
          onClick={() => setView('panier')}>Panier ({count})</button>
      </nav>
    </div></header>
    <main id="contenu" className="container">
      {view === 'catalogue' && <>
        <h1>Catalogue</h1>
        <p>Recherche et filtre sont des états locaux. Les produits proviennent de l’API.</p>
        <div className="filters">
          <div className="field"><label htmlFor="search">Rechercher par nom</label>
            <input id="search" type="search" value={search} onChange={e => setSearch(e.target.value)} /></div>
          <div className="field"><label htmlFor="category">Catégorie</label>
            <select id="category" value={category} onChange={e => setCategory(e.target.value)}>
              <option value="Toutes">Toutes</option>
              {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select></div>
        </div>
        {query.isPending ? <p role="status">Chargement des produits…</p> :
          query.isError ? <div role="alert" className="error panel">API indisponible. Démarre `npm run api` puis <button type="button" onClick={() => void query.refetch()}>Réessayer</button>.</div> :
          filtered.length === 0 ? <p>Aucun résultat pour ces filtres.</p> :
            <section className="products" aria-label="Liste des produits">
              {filtered.map(p => <ProductCard key={p.id} product={p} />)}
            </section>}
        {query.isFetching && !query.isPending && <p role="status">Actualisation du catalogue…</p>}
        <div className="panel"><button type="button" onClick={() => { setView('panier'); setNotice(''); }}>Voir le panier ({count})</button></div>
      </>}
      {view === 'panier' && <>
        <h1>Panier et commande</h1>
        <p role="status">{notice}</p>
        {receipt && <p role="status" className="panel">{receipt}</p>}
        {count === 0 ? <p>Ton panier est vide.</p> : <section className="panel" aria-label="Récapitulatif panier">
          {query.isPending && <p>Chargement des prix…</p>}
          {query.isError && <p className="error" role="alert">Prix indisponibles : relance l'API avant de commander.</p>}
          <ul className="cart-list">{selected.map(p => <li key={p.id}>
            <span>{p.name} × {cart[p.id]} — {money(p.priceCents * (cart[p.id] ?? 0))}</span>
            <button type="button" onClick={() => { remove(p.id); setNotice(`Un exemplaire de ${p.name} a été retiré.`); }}>Retirer un</button>
          </li>)}</ul>
          {query.isSuccess && <p><strong>Total indicatif : {money(total)}</strong></p>}
          <button type="button" className="secondary" onClick={() => { clear(); setNotice('Panier vidé.'); }}>Vider le panier</button>
        </section>}
        {count > 0 && query.isSuccess && <CheckoutForm onSuccess={setReceipt} />}
      </>}
    </main>
    <footer className="footer">Démonstration pédagogique — aucune transaction réelle.</footer>
  </>;
}
