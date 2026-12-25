# Corrigé — TP 03-03 : Menu match

> [!success] Solution de référence
> Cette solution n'est pas la seule possible. Comparez la logique, pas seulement les caractères.

## Code de référence

```rust
fn main() {
    let choix = 2;
    let action = match choix {
        1 => "Créer", 2 => "Voir", 3 => "Quitter", _ => "Inconnu",
    };
    println!("{action}");
}
```

## Pourquoi cela fonctionne
Les quatre chemins fonctionnent. La solution mobilise les notions du chapitre 03. Lisez le code instruction par instruction et identifiez les valeurs calculées ou les branches exécutées.

## Autocontrôle
- [ ] Je sais expliquer chaque instruction.
- [ ] Je peux réécrire la solution sans regarder.
- [ ] Je peux adapter le programme à un autre exemple.

**Recommencer :** [[TP 03-03 - Menu match]].
