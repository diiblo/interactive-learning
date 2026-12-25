---
title: "SSIS — Tableau de bord"
type: suivi
parcours: ssis-lbd
tags: [ssis, dataview, progression]
---

# Tableau de bord de progression — SSIS

[[00 - Accueil|Accueil]] · [[00 - Sommaire des fondamentaux|Sommaire]]

> [!info] Fonctionnement
> Coche **une case dédiée** au bas d'un chapitre ou d'un projet **une fois ses vérifications terminées**. Les 18 ateliers individuels ne comptent pas directement dans le pourcentage : leurs validations sont regroupées par chapitre. Le projet facultatif est suivi séparément. **Dataview** doit être installé et JavaScript activé dans ses paramètres.

```dataviewjs
const MARKER = "#suivi-ssis-lbd";
const here = dv.current().file.path;
const root = here.includes("/") ? here.slice(0, here.lastIndexOf("/")) : "";
const prefix = root ? root + "/" : "";
const definitions = [
  {path: "01 - Fondamentaux et premiers packages/Chapitre 01 - Comprendre ETL et SSIS", label: "Chapitre 01", kind: "Cours", required: true, unlock: null},
  {path: "07 - Projet fil rouge/01 - Cartographie d'un pipeline", label: "Jalon 01", kind: "Fil rouge", required: true, unlock: "Chapitre 01"},
  {path: "01 - Fondamentaux et premiers packages/Chapitre 02 - Installer et préparer son environnement", label: "Chapitre 02", kind: "Cours", required: true, unlock: "Chapitre 01"},
  {path: "01 - Fondamentaux et premiers packages/Chapitre 03 - Créer et organiser son premier projet SSIS", label: "Chapitre 03", kind: "Cours", required: true, unlock: "Chapitre 02"},
  {path: "07 - Projet fil rouge/02 - Squelette du projet SSIS", label: "Jalon 02", kind: "Fil rouge", required: true, unlock: "Chapitre 03"},
  {path: "06 - Projets de consolidation/Projet 01 - Auditer un environnement SSIS", label: "Projet facultatif 01", kind: "Consolidation", required: false, unlock: "Chapitre 03"}
];
const values = definitions.map(d => {
    const p = dv.page(prefix + d.path);
    const matches = p ? Array.from(p.file.tasks ?? []).filter(t =>
        typeof t.text === "string" && t.text.split(/\s+/).includes(MARKER)
    ) : [];
    return {...d, page: p, count: matches.length,
        completed: matches.length === 1 && matches[0].completed === true};
});
const byLabel = Object.fromEntries(values.map(v => [v.label, v]));
const mandatory = values.filter(v => v.required);
const optional = values.filter(v => !v.required);
const count = items => items.filter(v => v.completed).length;
const pct = items => items.length ? Math.round(100 * count(items) / items.length) : 0;
dv.header(2, "Parcours obligatoire");
dv.paragraph(`**${count(mandatory)} / ${mandatory.length} activités — ${pct(mandatory)} %**`);
dv.header(3, "Chapitres et fil rouge");
dv.table(["Activité", "Statut", "Déblocage"], mandatory.map(v => {
    const allowed = !v.unlock || !!byLabel[v.unlock]?.completed;
    const status = !v.page ? "⚠️ Note manquante" : v.count !== 1 ? "⚠️ Case absente ou dupliquée" : v.completed ? "✅ Terminée" : allowed ? "⬜ À faire" : "🔒 Après " + v.unlock;
    return [v.page ? v.page.file.link : v.label, status, v.unlock || "Dès le début"];
}));
dv.header(3, "Consolidation facultative");
dv.paragraph(`**${count(optional)} / ${optional.length} projet(s)** — hors pourcentage obligatoire`);
dv.table(["Projet", "Statut"], optional.map(v => {
    const allowed = !v.unlock || !!byLabel[v.unlock]?.completed;
    const status = !v.page ? "⚠️ Note manquante" : v.count !== 1 ? "⚠️ Case absente ou dupliquée" : v.completed ? "✅ Terminé" : allowed ? "⬜ Facultatif" : "🔒 Après " + v.unlock;
    return [v.page ? v.page.file.link : v.label, status];
}));
const anomalies = values.filter(v => !v.page || v.count !== 1);
if (anomalies.length) dv.paragraph("⚠️ **Contrôle structurel :** " + anomalies.map(v => v.label).join(", "));
```

Si le tableau n'apparaît pas, ouvre **Settings > Community plugins > Dataview**, active le plugin et l'exécution JavaScript. La progression réelle est sauvegardée dans les cases des notes, pas dans ce tableau de bord.
