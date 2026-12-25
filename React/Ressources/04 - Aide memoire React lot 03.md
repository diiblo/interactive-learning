# Aide-mémoire React — Lot 03

| Besoin | Exemple | À éviter |
|---|---|---|
| Lancer une action au clic | `onClick={handleClick}` | `onClick={handleClick()}` |
| Compter | `const [n, setN] = useState(0)` | Modifier une variable `let` locale |
| Dépendre de l'ancien état | `setN(n => n + 1)` | Réutiliser une valeur périmée |
| Ajouter dans un tableau | `setListe(l => [...l, item])` | `liste.push(item)` |
| Modifier une ligne | `liste.map(p => p.id===id ? {...p, favori:true} : p)` | `p.favori = true` |
| Champ texte contrôlé | `value={texte}` et `onChange={e => setTexte(e.target.value)}` | `value` seul |
| Checkbox contrôlée | `checked={ok}` et `e.target.checked` | Lire `e.target.value` |
| Soumission de formulaire | `onSubmit={handleSubmit}` + `event.preventDefault()` | Ajouter au clic seulement |
| Partager un filtre | État dans le parent, valeur et callback en props | États séparés contradictoires |
| Total affiché | `visibles.length` | Un second `useState` inutile |

**Important :** les Hooks sont appelés au niveau supérieur des composants. Les props sont en lecture seule. Le navigateur ne constitue jamais une frontière de sécurité : les validations métier devront aussi être faites sur le serveur dans les projets connectés.
