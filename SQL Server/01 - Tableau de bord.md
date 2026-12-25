---
title: "SQL Server — Tableau de bord"
type: suivi
parcours: sql-server-lbd
tags: [sql-server, dataview, suivi]
---

# SQL Server — Tableau de bord de progression

[[00 - Accueil|Accueil]] · [[00 - Sommaire des fondamentaux|Fondamentaux]] · [[00 - Sommaire des relations et analyses|Relations et analyses]] · [[00 - Sommaire de la modélisation et des manipulations|Modélisation]] · [[00 - Sommaire de la programmation T-SQL|Programmation T-SQL]] · [[00 - Sommaire des pratiques professionnelles|Pratiques professionnelles]]

> [!info] Comment utiliser ce suivi
> Les pourcentages comptent les cases de validation dédiées, **pas les exercices individuels**. Coche la validation d'un chapitre uniquement après avoir terminé les ateliers et vérifié les résultats. Le fil rouge est obligatoire ; les douze projets facultatifs sont comptés séparément. Cette livraison couvre **32 chapitres**, **24 jalons** et **un projet final** obligatoires, sans compter les exercices individuels.

```dataviewjs
const MARKER = "#suivi-sql-server-lbd";
const here = dv.current().file.path;
const root = here.includes("/") ? here.slice(0, here.lastIndexOf("/")) : "";
const prefix = root ? root + "/" : "";
const docs = dv.pages().array().filter(p =>
    p.file.path.startsWith(prefix) && p.parcours === "sql-server-lbd"
);
const priority = p => p.type === "chapitre" ? 0 : p.type === "jalon" ? 1 : p.type === "projet-final" ? 2 : 3;
const expected = docs.filter(p => ["chapitre", "jalon", "projet-final", "projet"].includes(p.type))
    .sort((a,b) => priority(a) - priority(b) || Number(a.ordre) - Number(b.ordre));
const items = expected.map(p => {
    const markers = Array.from(p.file.tasks ?? []).filter(t =>
        typeof t.text === "string" && t.text.split(/\s+/).includes(MARKER)
    );
    return {
        page: p,
        count: markers.length,
        done: markers.length === 1 && markers[0].completed === true,
        mandatory: p.obligatoire === true
    };
});
const pct = (done, all) => all ? Math.round(100 * done / all) : 0;
const stats = arr => ({total: arr.length, done: arr.filter(p => p.done).length});
const mandatory = items.filter(p => p.mandatory);
const optional = items.filter(p => !p.mandatory);
const main = stats(mandatory);
const extra = stats(optional);
const progress = s => "▰".repeat(Math.round(10 * s.done / Math.max(s.total, 1)))
                        + "▱".repeat(10 - Math.round(10 * s.done / Math.max(s.total, 1)));
dv.header(2, "Avancement obligatoire");
dv.paragraph(`${progress(main)} **${main.done}/${main.total} — ${pct(main.done, main.total)} %**`);
const courses = items.filter(p => p.page.type === "chapitre")
                     .sort((a,b) => Number(a.page.ordre) - Number(b.page.ordre));
const milestones = items.filter(p => p.page.type === "jalon")
                        .sort((a,b) => Number(a.page.ordre) - Number(b.page.ordre));
dv.header(3, "Chapitres");
dv.table(["Chapitre", "État"], courses.map(p =>
    [p.page.file.link, p.count !== 1 ? "⚠️ Validation manquante ou multiple" : (p.done ? "✅ Terminé" : "⬜ À faire")]
));
dv.header(3, "Fil rouge");
dv.table(["Jalon", "État"], milestones.map(p =>
    [p.page.file.link, p.count !== 1 ? "⚠️ Validation manquante ou multiple" : (p.done ? "✅ Terminé" : "⬜ À faire")]
));
const finals = items.filter(p => p.page.type === "projet-final");
dv.header(3, "Projet final obligatoire");
dv.table(["Projet", "État"], finals.map(p =>
    [p.page.file.link, p.count !== 1 ? "⚠️ Validation manquante ou multiple" : (p.done ? "✅ Terminé" : "⬜ À faire")]
));
if (optional.length) {
    dv.header(3, "Travaux facultatifs (hors pourcentage obligatoire)");
    dv.paragraph(`${progress(extra)} **${extra.done}/${extra.total} — ${pct(extra.done, extra.total)} %**`);
}
const invalid = items.filter(p => p.count !== 1);
if (invalid.length) {
    dv.header(3, "À corriger dans les notes");
    dv.list(invalid.map(p => p.page.file.link));
}
// Ordre pédagogique : 03 → jalon 01, 06 → jalon 02, 08 → jalon 03,
// 10 → jalon 04, 11 → jalon 05, 13 → jalon 06, 14 → jalon 07, 15 → jalon 08,
// 17 → jalon 09, 18 → jalon 10, 19 → jalon 11, 20 → jalon 12, 21 → jalon 13, 22 → jalon 14, 23 → jalon 15, 24 → jalon 16, 25 → jalon 17, 26 → jalon 18, 27 → jalon 19, 28 → jalon 20, 29 → jalon 21, 30 → jalon 22, 31 → jalon 23, 32 → jalon 24, puis projet final.
const courseOrder = mandatory.slice().sort((a,b) => {
    const stage = p => p.page.type === "jalon"
        ? Number(p.page.prerequis) + 0.5
        : p.page.type === "projet-final" ? 32.75 : Number(p.page.ordre);
    return stage(a) - stage(b);
});
const next = courseOrder.find(p => !p.done && p.count === 1);
if (next) {
    dv.paragraph(`**À étudier ensuite :** ${next.page.file.link}`);
} else if (main.total > 0 && main.done === main.total) {
    dv.paragraph("🎉 Les 32 chapitres, les 24 jalons et le projet final sont validés.");
} else if (!main.total) {
    dv.paragraph("Aucune activité trouvée : vérifie le dossier du cours et les métadonnées.");
}
```

> [!tip] Si rien ne s'affiche
> Active le plugin Dataview et autorise les requêtes JavaScript dans ses réglages. Le tableau de bord doit se trouver à la racine du **dossier de cours**, avec les chapitres dans ses sous-dossiers. Voir [[Méthode de travail et validation]].
