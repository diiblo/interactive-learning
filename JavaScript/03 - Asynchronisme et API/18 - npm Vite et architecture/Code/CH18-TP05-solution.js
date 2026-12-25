export function filtrerLivres(livres,terme) {
  const q=terme.trim().toLocaleLowerCase('fr');
  return livres.filter(l=>l.titre.toLocaleLowerCase('fr').includes(q));
}
