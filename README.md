# PayShare

PayShare aide un petit groupe (de 2 à 5 personnes) à partager ses frais : une seule personne saisit les participants et les dépenses, et le site calcule le solde de chacun ainsi que la liste la plus courte possible de virements pour remettre tout le monde à zéro.

C'est un site statique (HTML, CSS, JavaScript) qui fonctionne sans serveur ni compte : les données restent dans le navigateur.

Site publié : [à venir - étape E3]

## Prérequis

- [Node.js](https://nodejs.org/) 22 ou plus récent (sert uniquement au développement : serveur local et tests)
- [Git](https://git-scm.com/)

## Installation

```
git clone https://github.com/LivLvz/PayShare.git
cd PayShare
npm install
npx playwright install chromium
```

`npm install` installe Playwright, seule dépendance du projet (de développement). `npx playwright install chromium` télécharge le navigateur Chromium utilisé par les tests ; sans lui, `npm test` échoue.

## Ouvrir le site en local

```
npm start
```

Puis ouvrir <http://localhost:8080/> dans le navigateur. `Ctrl+C` arrête le serveur.

Le site utilise des modules JavaScript, que le navigateur refuse de charger quand on ouvre `site/index.html` directement depuis le disque : il faut passer par ce serveur local.

## Lancer les tests

```
npm test
```

La commande lance d'abord les tests de calcul (`node:test`), puis, s'ils passent, les tests d'interface (Playwright, dans Chromium). Playwright démarre et arrête lui-même le serveur local : inutile de lancer `npm start` avant. Si un serveur tourne déjà sur le port 8080, il est réutilisé.

## Organisation

- `site/` : le site lui-même, seul dossier publié (`js/calcul.js` pour le calcul, `js/app.js` pour l'affichage)
- `tests/unitaires/` : tests `node:test` (calcul, projet)
- `tests/interface/` : tests Playwright (page et disposition)
- `outils/serveur.js` : serveur de développement, écrit avec les modules intégrés de Node
- `SPEC.md` : spécification ; `JOURNAL.md` : journal du projet
