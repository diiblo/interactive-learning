# Chapitre 22 — Fichiers, import et export

## Objectifs

À la fin, tu sais lire un fichier local, importer un CSV sans corrompre l'état React, produire un export téléchargeable et envoyer un fichier vers une API. Tu sais expliquer pourquoi une vérification côté navigateur ne protège pas un serveur.

## 1. Choisir la bonne approche

Il existe trois opérations différentes :

- **Lecture locale** : le navigateur reçoit un `File` après l'action volontaire de l'utilisateur. Aucune donnée ne part vers le serveur si tu n'appelles pas une API.
- **Export** : tu génères un `Blob` (CSV, JSON ou texte), crées une URL temporaire, puis déclenches un téléchargement.
- **Envoi à l'API** : les octets traversent le réseau, sont authentifiés et contrôlés côté serveur. Le navigateur n'est pas une zone de confiance.

`accept=".csv,text/csv"` aide l'utilisateur à choisir le bon fichier, **mais n'interdit rien à un client malveillant**.

## 2. Accéder au fichier dans React

```tsx
import { useState } from 'react';
export function FilePicker(){
  const [message,setMessage] = useState('');
  async function handleChange(event: React.ChangeEvent<HTMLInputElement>){
    const file=event.currentTarget.files?.[0];
    if(!file)return;
    if(file.size>64*1024){setMessage('Fichier trop volumineux');return;}
    try{setMessage((await file.text()).slice(0,120));}
    catch{setMessage('Lecture impossible');}
    event.currentTarget.value=''; // permet de sélectionner à nouveau le même fichier
  }
  return <><label htmlFor="document">Choisir un document</label>
    <input id="document" type="file" accept=".txt,.csv" onChange={handleChange}/>
    <output role="status">{message}</output></>;
}
```

**Important :** ne stocke pas un `File` volumineux dans une liste d'état pour le retransmettre entre composants. Garde-le dans l'événement, un `ref` ou un objet spécialisé suivant le besoin.

## 3. CSV : ce n'est pas un simple `split(',')`

Une cellule CSV peut contenir des virgules, des guillemets doublés et des retours à la ligne. Dans ce cours, on travaille sur un **sous-ensemble simple et annoncé** : entête `title,status` puis une ligne par projet, sans virgules ni guillemets dans les champs. Pour du CSV général, utilise un parseur reconnu et une validation de schéma.

```ts
export function parseSimpleProjects(csv:string){
  const lines=csv.replace(/^\uFEFF/,'').trim().split(/\r?\n/);
  if(lines.shift()!=='title,status')throw new Error('En-tête incorrect');
  return lines.filter(Boolean).map((line,index)=>{
    const fields=line.split(',');
    if(fields.length!==2)throw new Error(`Ligne ${index+2} invalide`);
    const title=fields[0].trim(),status=fields[1].trim();
    if(!title||title.length>80||!['active','done'].includes(status))
      throw new Error(`Valeur incorrecte à la ligne ${index+2}`);
    return {title,status:status as 'active'|'done'};
  });
}
```

**Stratégie sûre :** parser et valider toutes les lignes **avant** de modifier l'état ou d'envoyer à l'API. Sinon un CSV partiellement invalide peut laisser une importation incomplète.

## 4. Export CSV et cellules à risque

Une cellule commençant par `=`, `+`, `-` ou `@` peut être interprétée comme une formule par certains tableurs. Lors d'un export destiné à Excel/LibreOffice, protège ces valeurs et échappe les guillemets.

```ts
function cell(value:unknown){
  const str=String(value??'');
  const safe=/^[=+\-@\t\r]/.test(str)?`'${str}`:str;
  return `"${safe.replaceAll('"','""')}"`;
}
const csv=['title,status',...projects.map(p=>`${cell(p.title)},${cell(p.status)}`)].join('\r\n');
```

Pour forcer un téléchargement, crée un `Blob`, puis libère l'URL temporaire avec `URL.revokeObjectURL`. Conserve l'URL le temps que le clic ait lieu et révise son cycle de vie si tu affiches un aperçu persistant.

## 5. Envoyer des octets sans faire confiance au navigateur

L'exemple de TeamSpace utilise une requête `POST /api/projects/:id/files` avec un corps `application/octet-stream` et `X-File-Name` : c'est **un protocole pédagogique**, pas une API multipart universelle. L'API contrôle :

1. la session et le jeton CSRF ;
2. l'appartenance au projet ;
3. la taille **pendant** la lecture du flux ;
4. l'extension autorisée et la présence de données textuelles ;
5. le nom de stockage généré par le serveur ;
6. l'accès au téléchargement.

Le serveur de laboratoire conserve des fichiers fictifs **en mémoire**. Il ne fournit ni antivirus, ni stockage persistant, ni service de partage public. Ne le déploie pas.

## 6. Erreurs et accessibilité

- Associe `<label>` et `<input>` ; affiche le résultat avec `role="status"` ou l'erreur avec `role="alert"`.
- Sépare « type refusé », « fichier trop volumineux », « projet interdit » et « API indisponible ».
- Révoque les URL blob qui ne sont plus utilisées.
- Vérifie les cas : fichier vide, format invalide, 64 Ko dépassés, session expirée, données non autorisées.

## Bilan

Le navigateur facilite la sélection et la prévalidation ; **le serveur décide** de l'acceptation et de la visibilité des fichiers. Termine [[04 - Applications metier/22 - Fichiers et import export/00 - Parcours|les 6 TP]] avant le chapitre 23.
