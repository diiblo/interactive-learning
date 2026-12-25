// Exécuter depuis la racine du coffre : node Ressources/Tests/test-lot01.cjs
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const {spawnSync}=require('node:child_process');
const ROOT=path.resolve(__dirname,'../..');
const tests=[
  [
    "01 - Fondamentaux/01 - Comprendre JavaScript/Code/CH01-TP01-solution.js",
    [
      "Démarrage JS",
      "Fin du programme"
    ]
  ],
  [
    "01 - Fondamentaux/01 - Comprendre JavaScript/Code/CH01-TP02-solution.js",
    [
      "Navigateur prêt"
    ]
  ],
  [
    "01 - Fondamentaux/01 - Comprendre JavaScript/Code/CH01-TP03-solution.js",
    [
      "window : undefined",
      "document : undefined",
      "process : object"
    ]
  ],
  [
    "01 - Fondamentaux/01 - Comprendre JavaScript/Code/CH01-TP04-solution.js",
    [
      "Avant",
      "Bonjour",
      "Après"
    ]
  ],
  [
    "01 - Fondamentaux/01 - Comprendre JavaScript/Code/CH01-TP05-solution.js",
    [
      "=== Déroulement ===",
      "Prêt pour la suite"
    ]
  ],
  [
    "01 - Fondamentaux/01 - Comprendre JavaScript/Code/CH01-TP06-solution.js",
    [
      "Diagnostic JavaScript",
      "Diagnostic terminé"
    ]
  ],
  [
    "01 - Fondamentaux/02 - Variables et types/Code/CH02-TP01-solution.js",
    [
      "Progression : 5",
      "Reste : 5"
    ]
  ],
  [
    "01 - Fondamentaux/02 - Variables et types/Code/CH02-TP02-solution.js",
    [
      "titre : string",
      "absence : object",
      "inconnu : undefined"
    ]
  ],
  [
    "01 - Fondamentaux/02 - Variables et types/Code/CH02-TP03-solution.js",
    [
      "Profil",
      "Maya vit à Lille"
    ]
  ],
  [
    "01 - Fondamentaux/02 - Variables et types/Code/CH02-TP04-solution.js",
    [
      "Sans conversion : 12.503",
      "Total : 37.50 €"
    ]
  ],
  [
    "01 - Fondamentaux/02 - Variables et types/Code/CH02-TP05-solution.js",
    [
      "incorrect : NaN true",
      "vide : 0 false",
      "type incorrect : number"
    ]
  ],
  [
    "01 - Fondamentaux/02 - Variables et types/Code/CH02-TP06-solution.js",
    [
      "Montant : 28.80 €",
      "Disponible : true"
    ]
  ],
  [
    "01 - Fondamentaux/03 - Operateurs et conditions/Code/CH03-TP01-solution.js",
    [
      "Total : 54",
      "Budget restant : 46",
      "Reste de division : 1"
    ]
  ],
  [
    "01 - Fondamentaux/03 - Operateurs et conditions/Code/CH03-TP02-solution.js",
    [
      "égalité souple : true",
      "égalité stricte : false",
      "18 autorisé : true"
    ]
  ],
  [
    "01 - Fondamentaux/03 - Operateurs et conditions/Code/CH03-TP03-solution.js",
    [
      "Entrée autorisée : true",
      "Tarif réduit : true"
    ]
  ],
  [
    "01 - Fondamentaux/03 - Operateurs et conditions/Code/CH03-TP04-solution.js",
    [
      "Adolescent"
    ]
  ],
  [
    "01 - Fondamentaux/03 - Operateurs et conditions/Code/CH03-TP05-solution.js",
    [
      "Bien"
    ]
  ],
  [
    "01 - Fondamentaux/03 - Operateurs et conditions/Code/CH03-TP06-solution.js",
    [
      "Sous-total : 100.00 €",
      "Remise : 10.00 €",
      "Total HT : 90.00 €",
      "TVA : 18.00 €",
      "TTC : 108.00 €",
      "Livraison offerte"
    ]
  ]
];
let total=0;
for (const [fichier,attendus] of tests) {
  const run=spawnSync(process.execPath,[path.join(ROOT,fichier)],{encoding:'utf8'});
  assert.equal(run.status,0,`${fichier} : ${run.stderr}`);
  for (const attendu of attendus) assert.ok(run.stdout.includes(attendu),`${fichier}: sortie attendue absente : ${attendu}`);
  total++;
}

// Vérifie des cas frontières indépendamment de la donnée initiale.
function variante(fichier,avant,apres,attendu) {
  const original=fs.readFileSync(path.join(ROOT,fichier),'utf8');
  assert.ok(original.includes(avant),`Expression à remplacer absente : ${avant}`);
  const modifie=original.replace(avant,apres);
  const capture=[];
  vm.runInNewContext(modifie,{console:{log:(...args)=>capture.push(args.join(' '))}});
  const sortie=capture.join('\n');
  assert.ok(sortie.includes(attendu),`Variante ${fichier} : attendu ${attendu} ; obtenu ${sortie}`);
  total++;
}
const c03='01 - Fondamentaux/03 - Operateurs et conditions/Code/';
variante(c03+'CH03-TP04-solution.js','const ageTexte = "17"','const ageTexte = "12"','Adolescent');
variante(c03+'CH03-TP04-solution.js','const ageTexte = "17"','const ageTexte = "18"','Adulte');
variante(c03+'CH03-TP04-solution.js','const ageTexte = "17"','const ageTexte = "abc"','Âge invalide');
variante(c03+'CH03-TP05-solution.js','const noteTexte = "14.5"','const noteTexte = "10"','Passable');
variante(c03+'CH03-TP05-solution.js','const noteTexte = "14.5"','const noteTexte = "16"','Très bien');
variante(c03+'CH03-TP05-solution.js','const noteTexte = "14.5"','const noteTexte = "21"','Note invalide');
variante(c03+'CH03-TP06-solution.js','const prixTexte = "25"','const prixTexte = "-5"','Saisie invalide');
variante(c03+'CH03-TP06-solution.js','const prixTexte = "25"','const prixTexte = "abc"','Saisie invalide');
variante(c03+'CH03-TP06-solution.js','const quantiteTexte = "4"','const quantiteTexte = "1.5"','Saisie invalide');
variante(c03+'CH03-TP06-solution.js','const prixTexte = "25"','const prixTexte = "10"','Remise : 0.00 €');
console.log(`✅ ${total} vérifications réussies (18 solutions et 10 cas limites).`);
