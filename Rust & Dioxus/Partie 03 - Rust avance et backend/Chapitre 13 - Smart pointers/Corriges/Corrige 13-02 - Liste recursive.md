# Corrigé — TP 13-02 : Liste recursive

**Énoncé :** [[TP 13-02 - Liste recursive]] · **Cours :** [[13 - Smart pointers Box Rc Arc RefCell Mutex]]

## Solution de référence
```rust
enum Liste { Vide, Noeud(i32, Box<Liste>) }
fn longueur(l: &Liste) -> usize {
    match l { Liste::Vide => 0, Liste::Noeud(_, suite) => 1 + longueur(suite) }
}
fn main() {
    let l = Liste::Noeud(1, Box::new(Liste::Noeud(2, Box::new(Liste::Noeud(3, Box::new(Liste::Vide))))));
    assert_eq!(longueur(&l), 3);
}
```

## Comprendre la démarche
Créer une énumération `Liste` composée de `Vide` et `Noeud(i32, Box<Liste>)`. Construire la liste 1 → 2 → 3 et écrire une fonction `longueur(&Liste) -> usize`. La solution choisit les primitives adaptées au chapitre, contrôle le résultat attendu et s'appuie sur les règles du compilateur plutôt que de contourner les contraintes de propriété. Observe chaque appel à `move`, `clone`, `borrow`, `lock` ou `.await` lorsqu'il apparaît : son emplacement détermine les garanties de la solution.

## Vérification
Le résultat attendu est 3.

**À faire ensuite :** remplace les valeurs d'exemple, trouve un cas limite et explique à voix haute pourquoi la solution reste correcte. Pour les exercices concurrents, ne déduis jamais la justesse de l'ordre d'affichage.
