# Blague aléatoire

Projet Semaine 9 (débutant) — Akieni Academy.

## Fichiers

- `index.html`
- `style.css`
- `blague.js`

## Comment ça marche

`chargerBlague()` est appelée une seule fois, tout en bas de `blague.js`, dès que la page se charge :

```js
async function chargerBlague() {
  try {
    const reponse = await fetch('https://official-joke-api.appspot.com/random_joke');
    const blague = await reponse.json();
    afficherBlague(blague);
  } catch (erreur) {
    afficherErreur();
  }
}
```

Trois zones existent dans le HTML dès le départ (chargement, blague, erreur), mais seule la zone "chargement" est visible au début — les deux autres ont la classe `.cachee`. Selon que le fetch réussit ou échoue, `afficherBlague()` ou `afficherErreur()` retire la classe `.cachee` de la bonne zone.

Le bouton "Nouvelle blague" est un simple lien `<a href="index.html">` : il recharge la page, ce qui relance automatiquement `chargerBlague()`. Pas besoin d'écouteur de clic pour l'instant.

## Captures des 3 états

À ajouter ici (chargement / blague affichée / erreur — tu peux simuler l'erreur en coupant ta connexion avant de recharger la page).

## Déploiement

```
git init
git add .
git commit -m "premier commit"
git remote add origin <url-du-repo>
git push -u origin main
```
Puis Settings > Pages > branche main > dossier racine.