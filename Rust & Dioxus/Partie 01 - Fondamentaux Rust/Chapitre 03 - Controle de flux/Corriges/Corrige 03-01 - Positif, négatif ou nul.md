# Corrigé — TP 03-01 : Positif, négatif ou nul

> [!success] Solution de référence
> Cette solution n'est pas la seule possible. Comparez la logique, pas seulement les caractères.

## Code de référence

```rust
fn main() {
    let nombre = -3;
    if nombre > 0 { println!("positif"); }
    else if nombre < 0 { println!("négatif"); }
    else { println!("nul"); }
}
```

## Pourquoi cela fonctionne
Les trois cas sont couverts. La solution mobilise les notions du chapitre 03. Lisez le code instruction par instruction et identifiez les valeurs calculées ou les branches exécutées.

## Autocontrôle
- [ ] Je sais expliquer chaque instruction.
- [ ] Je peux réécrire la solution sans regarder.
- [ ] Je peux adapter le programme à un autre exemple.

**Recommencer :** [[TP 03-01 - Positif, négatif ou nul]].
