# PayShare — Spécification

> Statut : brouillon à relire. Les critères d'acceptation sont provisoires.

## Problème

Quand un petit groupe partage des frais (vacances, colocation…), chacun avance de l'argent à des moments différents et personne ne sait vraiment qui doit combien à qui. Refaire les comptes à la main est fastidieux et source d'erreurs, et les remboursements qui en sortent sont souvent plus nombreux que nécessaire.

PayShare est un site statique (HTML/CSS/JS, publié sur GitHub Pages, sans serveur ni compte) sur lequel **une seule personne** saisit les participants et les dépenses d'un groupe, puis obtient le solde de chacun et la liste la plus courte possible de virements pour remettre tout le monde à zéro.

### Cadre retenu

- Un seul groupe à la fois, de 2 à 5 participants.
- Tout est en euros.
- Chaque dépense est répartie à parts égales entre **tous** les participants du groupe, y compris ceux ajoutés après coup : ajouter un participant le fait entrer dans toutes les dépenses déjà saisies, et en retirer un redistribue ses parts entre les autres.
- Les données restent dans le navigateur (localStorage), avec export/import d'un fichier JSON.
- Interface en français, utilisable sur mobile (dès 360 px de large) comme sur ordinateur.

## Socle technique (étape 0)

Le squelette du site n'est pas une fonctionnalité : il est livré avant la fonctionnalité 1, une seule fois, et toutes les fonctionnalités s'appuient dessus.

- HTML, CSS et JavaScript (modules ES natifs) servis tels quels : aucune étape de build, aucune bibliothèque nécessaire au fonctionnement du site.
- Le calcul (parts, soldes, remboursements) vit dans un module séparé de l'affichage, sans accès au DOM, pour être testable seul.
- Node.js ne sert qu'aux tests : `node:test` pour le calcul, Playwright pour l'interface et les parcours.

Critères d'acceptation provisoires :
- La page publiée sur GitHub Pages affiche le titre « PayShare » et les zones vides de la disposition décrite plus bas, avec les couleurs, la police et les cartes de la direction visuelle.
- Les valeurs de la direction visuelle existent sous forme de variables CSS.
- `npm test` lance les tests de calcul et les tests Playwright ; au moins un test de chaque sorte existe et passe.
- Le README indique comment ouvrir le site en local et lancer les tests.

## Modèle de données

Il n'y a pas de base relationnelle : le groupe est un seul objet JSON, enregistré dans le localStorage et identique au fichier exporté.

- **Groupe** : numéro de version du format, liste ordonnée des participants, liste des dépenses.
- **Participant** : identifiant unique, nom. Sa position dans la liste est l'ordre d'ajout (utilisé pour attribuer les centimes restants).
- **Dépense** : identifiant unique, libellé, montant en **centimes entiers**, identifiant du payeur, date (AAAA-MM-JJ), instant de création (pour départager deux dépenses à la même date).

Les parts, soldes et remboursements ne sont jamais stockés : ils sont recalculés à partir de ces données à chaque modification.

## Disposition de l'écran

- **En-tête** : titre « PayShare » et boutons Exporter, Importer, Réinitialiser.
- **Ordinateur (768 px de large et plus), deux colonnes :**
  - à gauche : le formulaire de dépense, puis la liste des dépenses en dessous ;
  - à droite : la liste des participants, chacun avec son solde sur la même ligne, puis le bloc Remboursements.
- **Mobile (moins de 768 px), une seule colonne, dans cet ordre :** participants (avec soldes), formulaire de dépense, liste des dépenses, remboursements.
- Quel que soit l'écran, la liste des dépenses en affiche au plus 5 ; un bouton permet d'en voir davantage (voir fonctionnalité 2), pour que les remboursements restent accessibles sans long défilement.

## Direction visuelle

Ambiance **sobre et claire** : un outil qui inspire confiance, lisible au soleil sur mobile. Un seul thème clair, pas de mode sombre.

Ces valeurs sont définies une fois, en variables CSS, dans le socle (étape 0) ; aucune couleur ni taille n'est écrite en dur ailleurs.

| Rôle | Valeur |
|---|---|
| Fond de page | `#F8FAFC` (gris très clair) |
| Fond des cartes | `#FFFFFF` |
| Bordures, séparateurs | `#E2E8F0` |
| Texte principal | `#0F172A` |
| Texte secondaire (dates, totaux) | `#475569` |
| Couleur principale (titre, boutons, liens, focus) | `#0F766E` (bleu-vert) |
| Solde « à recevoir » | `#15803D` (vert), précédé de « + » |
| Solde « à payer » | `#C2410C` (orangé), précédé de « − » |
| Solde nul | `#64748B` (gris) |
| Messages d'erreur de saisie | `#B91C1C` (rouge, distinct de « à payer ») |

- **Typographie** : police système de l'appareil (`system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`), taille de base 16 px ; les montants utilisent des chiffres à largeur fixe (`font-variant-numeric: tabular-nums`) pour rester alignés.
- **Blocs** : chaque bloc (participants, formulaire, dépenses, remboursements) est une carte blanche avec une ombre légère, posée sur le fond de page.
- **Arrondis** : 8 px pour les cartes, boutons et champs.
- **Espacements** : multiples de 8 px.

Critères d'acceptation provisoires :
- Tout texte respecte un contraste d'au moins 4,5:1 avec son fond (niveau WCAG AA), vérifié automatiquement.
- Aucune information n'est portée par la seule couleur (signe et libellé accompagnent toujours la couleur des soldes).
- Tout élément interactif est utilisable au clavier et montre un contour de focus visible dans la couleur principale.
- Sur mobile, boutons et champs font au moins 44 px de haut.
- Aucune police ni image n'est chargée depuis un autre site.

## Fonctionnalités (par ordre de priorité)

### 1. Gérer les participants

Ajouter, renommer et retirer les membres du groupe.

Critères d'acceptation provisoires :
- Les participants s'affichent sous forme de liste, dans l'ordre d'ajout, dans la colonne de droite sur ordinateur et en haut de la page sur mobile.
- Un champ et un bouton « Ajouter » permettent d'ajouter un participant ; il apparaît aussitôt en bas de la liste et le champ se vide.
- Un nom vide, composé uniquement d'espaces ou déjà présent dans le groupe (sans tenir compte de la casse) est refusé avec un message affiché sous le champ.
- Au-delà de 5 participants, le champ et le bouton d'ajout sont désactivés et un message indique que le maximum est atteint.
- Chaque ligne propose « Renommer » et « Retirer ».
- Un participant renommé porte son nouveau nom partout (liste, formulaire, dépenses, remboursements).
- On peut retirer un participant qui n'est payeur d'aucune dépense ; s'il est payeur d'au moins une dépense, le retrait est refusé avec un message qui l'explique.
- Tant que le groupe compte moins de 2 participants, le formulaire de dépense est remplacé par un message invitant à ajouter des participants.

### 2. Saisir et gérer les dépenses

Enregistrer une dépense (libellé, montant, payeur, date), la modifier ou la supprimer.

Critères d'acceptation provisoires :
- Le formulaire comporte : un libellé (obligatoire), un montant, un payeur et une date préremplie à aujourd'hui.
- Le champ « Payeur » est une liste déroulante à sélection unique contenant les participants dans l'ordre d'ajout ; aucun n'est présélectionné et le choix est obligatoire.
- Le montant doit être strictement positif et comporter au plus 2 décimales ; la virgule et le point sont acceptés comme séparateur.
- Toute saisie invalide est refusée et un message s'affiche sous le champ concerné ; rien n'est enregistré.
- Une dépense créée apparaît aussitôt dans la liste et le formulaire se vide (la date revient à aujourd'hui).
- Les dépenses s'affichent sous forme de liste ; chaque ligne montre la date (JJ/MM/AAAA), le libellé, le montant et le payeur.
- La liste est triée par date décroissante (la plus récente en haut) ; à date égale, la dernière saisie est en haut.
- Sans dépense, la liste affiche « Aucune dépense pour l'instant ».
- La liste affiche au plus les 5 premières dépenses. S'il en reste, un bouton « Afficher X autres dépenses » apparaît, X étant le minimum entre 5 et le nombre de dépenses non affichées ; chaque clic en affiche X de plus. Le bouton disparaît quand tout est affiché.
- Chaque ligne propose « Modifier » et « Supprimer ».
- « Modifier » charge la dépense dans le formulaire, dont le bouton devient « Enregistrer les modifications » avec un bouton « Annuler » ; après enregistrement, la ligne, les soldes et les remboursements sont à jour.
- « Supprimer » demande une confirmation ; après confirmation, la dépense disparaît de la liste et n'est plus comptée.
- Chaque dépense est divisée à parts égales entre tous les participants. Les centimes restants sont attribués un par un aux premiers participants dans l'ordre d'ajout : 10,00 € entre A, B et C donne 3,34 € / 3,33 € / 3,33 €. La somme des parts est toujours égale au montant, au centime près.

### 3. Afficher les soldes

Montrer, pour chaque participant, ce qu'il a payé, ce qu'il doit et son solde.

Critères d'acceptation provisoires :
- Chaque ligne de la liste des participants affiche son total payé, le total de ses parts et son solde (payé − parts).
- Un solde positif est libellé « à recevoir » et un solde négatif « à payer » ; ils sont aussi distingués visuellement, mais jamais par la seule couleur.
- La somme des soldes du groupe vaut toujours exactement 0,00 €.
- Les montants sont affichés au format français (ex. « 1 234,50 € »).
- Les soldes se mettent à jour dès qu'une dépense ou un participant est ajouté, modifié ou supprimé, sans recharger la page.

### 4. Suggérer les remboursements

Calculer la liste de virements « qui paie combien à qui » qui solde le groupe avec le moins de virements possible.

Critères d'acceptation provisoires :
- Le bloc Remboursements affiche chaque virement sur une ligne, sous la forme « B doit 10,00 € à A ».
- Appliquer tous les virements suggérés ramène chaque solde à 0,00 € exactement.
- Le nombre de virements est le minimum exact : sur un jeu de cas de référence, il est égal à celui trouvé par une recherche exhaustive. Exemple : soldes A +10, B −10, C +5, D −5 → 2 virements (B → A 10 €, D → C 5 €).
- Aucun virement de 0 € n'est proposé, et personne ne se paie lui-même.
- Si tous les soldes sont nuls, le bloc affiche « Personne ne doit rien ».
- Quand plusieurs listes ont le même nombre minimal de virements, l'appli choisit toujours la même pour les mêmes données : même affichage à chaque mise à jour et après rechargement.
- Le calcul reste instantané pour 5 participants (moins de 100 ms).

### 5. Sauvegarder, exporter et importer

Conserver le groupe entre deux visites et pouvoir le sauvegarder ou le déplacer sur un autre appareil.

Critères d'acceptation provisoires :
- Toute modification est enregistrée automatiquement dans le navigateur ; après rechargement de la page, participants et dépenses sont identiques.
- Le bouton « Exporter » télécharge un fichier JSON au format du modèle de données, nommé `payshare-AAAA-MM-JJ.json`.
- Le bouton « Importer » ouvre un sélecteur de fichier ; après confirmation, le fichier remplace le groupe en cours et l'affichage reflète les données importées.
- Un fichier invalide (pas du JSON, structure inattendue, plus de 5 participants, montant incorrect…) est refusé avec un message, sans modifier le groupe en cours.
- Le bouton « Réinitialiser » efface le groupe après confirmation ; la page revient à son état vide.

## Hors périmètre

- Plusieurs groupes en parallèle.
- Autres devises que l'euro, conversion de devises.
- Répartition non égale : sous-groupe de bénéficiaires, montants libres, parts pondérées.
- Suivi des remboursements effectués (marquer un virement comme payé).
- Groupes de plus de 5 participants.
- Comptes utilisateurs, serveur, synchronisation en ligne, partage du groupe avec les autres membres.
- Paiement ou lien vers un service de paiement.
- Autres langues que le français.

## Définition de « fini »

Le projet est fini quand :

1. Le site est publié sur GitHub Pages et fonctionne sans serveur ni compte, dans un navigateur récent (Chrome, Firefox, Safari), sur mobile et sur ordinateur.
2. Le socle, la direction visuelle et les 5 fonctionnalités ci-dessus respectent tous leurs critères d'acceptation (dans leur version validée).
3. Trois niveaux de tests automatisés existent et passent avec `npm test` :
   - **calcul** (`node:test`) : parts, arrondis, soldes et remboursements, dont la comparaison avec une recherche exhaustive ;
   - **interface** (Playwright) : chaque effet visible attendu est vérifié dans la page (ex. une dépense créée est bien présente dans la liste, un message d'erreur s'affiche pour un montant invalide, le bouton « Afficher X autres dépenses » porte le bon X), ainsi que le contraste et la navigation au clavier ;
   - **parcours** (Playwright) : au moins un scénario de bout en bout, en largeur ordinateur et en largeur mobile — créer le groupe, saisir des dépenses, lire soldes et remboursements, recharger, exporter puis réimporter.
4. Le README explique ce que fait PayShare, donne le lien du site et la commande pour lancer les tests.
