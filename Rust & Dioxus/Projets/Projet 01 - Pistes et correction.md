# Projet 01 — Pistes et correction

> [!warning] N'ouvrir qu'après une première implémentation du [[Projet 01 - Gestionnaire de contacts]].

## Architecture possible

```text
carnet_contacts/
├── Cargo.toml
└── src/
    └── main.rs
```

Pour le premier projet, un seul fichier Rust suffit ; les modules viendront au chapitre 11.

## Noyau métier de référence (extrait autonome compilable)

```rust
#[derive(Debug, Clone)]
struct Contact { id: u32, nom: String, email: Option<String>, telephone: Option<String> }
#[derive(Default)]
struct Carnet { contacts: Vec<Contact>, prochain_id: u32 }
impl Carnet {
    fn ajouter(&mut self, nom: &str) -> Option<u32> {
        let nom = nom.trim();
        if nom.is_empty() { return None; }
        self.prochain_id += 1;
        let id = self.prochain_id;
        self.contacts.push(Contact { id, nom: nom.into(), email: None, telephone: None });
        Some(id)
    }
    fn rechercher(&self, fragment: &str) -> Vec<&Contact> {
        let fragment = fragment.trim().to_lowercase();
        self.contacts.iter().filter(|c| c.nom.to_lowercase().contains(&fragment)).collect()
    }
    fn supprimer(&mut self, id: u32) -> bool {
        let longueur = self.contacts.len();
        self.contacts.retain(|c| c.id != id);
        longueur != self.contacts.len()
    }
    fn modifier_email(&mut self, id: u32, email: Option<String>) -> bool {
        match self.contacts.iter_mut().find(|c| c.id == id) {
            Some(c) => { c.email = email; true }
            None => false,
        }
    }
}
fn main() {
    let mut carnet = Carnet::default();
    let id = carnet.ajouter("Ada").unwrap();
    assert!(carnet.modifier_email(id, Some("ada@example.org".into())));
    assert_eq!(carnet.rechercher("AD").len(), 1);
    assert!(carnet.supprimer(id));
}
#[cfg(test)]
mod tests {
    use super::*;
    #[test] fn nom_vide() { assert!(Carnet::default().ajouter(" ").is_none()); }
    #[test] fn ajouter_et_rechercher() { let mut c = Carnet::default(); c.ajouter("Ada"); assert_eq!(c.rechercher("ad").len(), 1); }
    #[test] fn suppression_absente() { assert!(!Carnet::default().supprimer(99)); }
    #[test] fn ids_distincts() { let mut c = Carnet::default(); assert_ne!(c.ajouter("A"), c.ajouter("B")); }
}
```

Le noyau ci-dessus est volontairement **un extrait** : le menu interactif et la validation de ses entrées doivent être développés par l'apprenant. Il évite de substituer une solution complète au projet personnel.

## Questions d'analyse
- Pourquoi `modifier_email` retourne-t-elle un booléen ?
- Pourquoi une recherche renvoie-t-elle plusieurs contacts ?
- Quelles opérations seraient à modifier pour persister les données dans SQLite ?
