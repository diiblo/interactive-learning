---
title: "C# — Tableau de bord global"
type: tableau-bord
tags: [csharp, dataview, progression]
---
# Tableau de bord — Formation complète C#

Les **32 chapitres**, **19 étapes du fil rouge Helpdesk** et le **projet final** composent le parcours obligatoire (**52 validations**). Les **16 projets de consolidation** sont facultatifs et comptés séparément.

> [!info] Activer le suivi
> Installe et active le plugin communautaire **Dataview** dans Obsidian et l’option **Enable JavaScript Queries**. Coche uniquement la case de validation située en fin de chaque note après avoir vérifié les exercices. Aucune case existante n’est recréée ni modifiée par cette fusion.

```dataviewjs
const current = dv.current().file.path;
const root = current.includes("/") ? current.slice(0, current.lastIndexOf("/")) : "";
const prefix = root ? root + "/" : "";
const definitions = [
  { name: "Fondamentaux", folder: "01 - Fondamentaux", parcours: "fondamentaux-csharp", marker: "#suivi-csharp-fondamentaux", expected: {cours:9,jalon:5,consolidation:3,final:0} },
  { name: "Collections et algorithmique", folder: "02 - Collections et algorithmique", parcours: "collections-csharp", marker: "#suivi-csharp-collections", expected: {cours:5,jalon:5,consolidation:4,final:0} },
  { name: "Programmation orientée objet", folder: "03 - Programmation orientée objet", parcours: "csharp-poo", marker: "#suivi-csharp-poo", expected: {cours:7,jalon:5,consolidation:4,final:0} },
  { name: "Applications professionnelles", folder: "04 - Applications professionnelles", parcours: "csharp-applications-v1", marker: "#suivi-csharp-apps-v1", expected: {cours:11,jalon:4,consolidation:5,final:1} }
];
const pages = dv.pages().array().filter(p => p.file && typeof p.file.path === "string" && p.file.path.startsWith(prefix));
const listTasks = p => p.file.tasks && typeof p.file.tasks.array === "function" ? p.file.tasks.array() : [];
const checks = (p, marker) => listTasks(p).filter(t =>
  typeof t.text === "string" && t.text.split(/\s+/).includes(marker)
);
const isDone = (p, marker) => {
  const found = checks(p, marker);
  return found.length === 1 && found[0].completed === true;
};
const progress = (done, total) => {
  const pct = total > 0 ? Math.round(done * 100 / total) : 0;
  const n = Math.min(10, Math.max(0, Math.round(pct/10)));
  return "█".repeat(n) + "░".repeat(10-n) + ` ${pct}%`;
};
const totals = { required: 0, done: 0, optional: 0, optionalDone: 0 };
const problems = [];
const itinerary = [];
for (const def of definitions) {
  const pool = pages.filter(p => p.parcours === def.parcours);
  const groups = [
    {type:"cours", label:"Chapitres", required:true},
    {type:"jalon", label:"Fil rouge Helpdesk", required:true},
    {type:"final", label:"Projet final", required:true},
    {type:"consolidation", label:"Projets de consolidation (facultatifs)", required:false}
  ];
  let partDone=0, partExpected=0;
  dv.header(2, def.name);
  for (const g of groups) {
    const expected = def.expected[g.type];
    if (expected === 0) continue;
    const group = pool.filter(p => p.type === g.type).sort((a,b) => Number(a.ordre || 0)-Number(b.ordre || 0));
    const completed = group.filter(p => isDone(p, def.marker)).length;
    if (group.length !== expected) problems.push(`${def.name} — ${g.label} : ${group.length} notes trouvées au lieu de ${expected}.`);
    for (const p of group) {
      if (checks(p,def.marker).length !== 1) problems.push(`Validation absente ou multiple : ${p.file.path}`);
      if (g.required) itinerary.push({p,marker:def.marker,type:g.type});
    }
    if (g.required) {totals.done += completed; totals.required += expected; partDone += completed; partExpected += expected;}
    else {totals.optional += expected; totals.optionalDone += completed;}
    dv.header(3, g.label);
    dv.paragraph(`${completed}/${expected} · ${progress(completed,expected)}`);
    dv.table(["État","Note"],group.map(p => {
      const count=checks(p,def.marker).length;
      return [count !== 1 ? "⚠️" : isDone(p,def.marker) ? "✅" : "⬜",p.file.link];
    }));
  }
  dv.paragraph(`**Partie obligatoire : ${partDone}/${partExpected} · ${progress(partDone,partExpected)}**`);
}
dv.header(2,"Bilan global de la formation");
dv.paragraph(`**Obligatoire : ${totals.done}/${totals.required} · ${progress(totals.done,totals.required)}**`);
dv.paragraph(`Facultatif : ${totals.optionalDone}/${totals.optional} · ${progress(totals.optionalDone,totals.optional)}`);
const activityPosition = ({p,type}) => {
  if (type === "cours") return Number(p.ordre)*100;
  if (type === "jalon") {
    const after = p.debloque_apres !== undefined && p.debloque_apres !== null
      ? Number(p.debloque_apres) : Math.floor(Number(p.ordre));
    return after*100+1+Number(p.ordre)/1000;
  }
  return 100000;
};
itinerary.sort((a,b)=>activityPosition(a)-activityPosition(b));
const next=itinerary.find(x => !isDone(x.p,x.marker));
if (next) dv.paragraph("**Prochaine activité du parcours :** " + next.p.file.link);
if (problems.length) {
  dv.header(3,"Anomalies de progression à corriger");
  for (const p of problems) dv.paragraph("⚠️ " + p);
} else if (totals.required === 52 && totals.done === 52) dv.paragraph("🎉 Bravo ! Les 52 validations obligatoires sont terminées.");
```

[[00 - Accueil|Accueil]] · [[00 - Sommaire général|Sommaire général]] · [[00 - Guide général du fil rouge|Fil rouge]]
