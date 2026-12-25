const demo = document.querySelector('#demo');
function rendre(noms) {
  demo.replaceChildren();
  const h2 = document.createElement('h2');
  h2.textContent = 'Articles disponibles';
  demo.append(h2);
  if (!noms.length) { const p = document.createElement('p'); p.textContent = 'Aucun article'; demo.append(p); return; }
  const ul = document.createElement('ul');
  for (const nom of noms) { const li = document.createElement('li'); li.textContent = nom; ul.append(li); }
  demo.append(ul);
}
rendre(['Stylo', 'Cahier', 'Gomme']);
