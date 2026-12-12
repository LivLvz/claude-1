# Journal

## Entrées

AAAA-MM-JJ | étape | temps passé | demandé à Claude | ce qui a coincé | à retenir

2026-12-10 | E0 | 1h | Prompt : "Crée JOURNAL.md avec un titre, une section « Entrées » dont la première ligne d'exemple suit ce format : AAAA-MM-JJ | étape | temps passé | demandé | ce qui a coincé | à retenir, et une section « + tard » vide. Puis commit et pousse sur origin/main." | Articuler/s'organiser avec Onglets Chat & Code | 1) séparer les rôles dès le départ (chat = pilote, claude code = constructeur) 2) relire le plan d'action et le revalider avant de l'exécuter

2026-12-11 | E1 | 1h25 | Interview pour écrire SPEC.md, puis amendements | Spec trop détaillée et en partie technique : le prompt ne précisait pas le niveau de détail attendu | 1) Tout projet a un socle technique, prérequis de la 1re fonctionnalité, à spécifier à part. 2) Préciser dans le prompt le niveau de détail attendu à chaque étape. 3) Confronter chaque option technique aux contraintes avant de l'écrire (SQLite écarté → localStorage). 4) Une définition de « fini » doit être vérifiable. Question pour la rétro : specs fonctionnelles vs techniques vs user stories, comment les articuler ? 5) Les sections en surplus de la spec venaient de mes propres questions pendant l'interview, pas de celles de Claude.

2026-12-12 | E2-0 Affiner | 25min | Prompt : "Relis les sections "Socle technique" et "Disposition de l'écran" de SPEC.md. Pose-moi les questions nécessaires pour les besoins du socle, puis mets à jour leur description et leurs critères d'acceptation. Ne code rien." | Claude Code n'a pas soulevé la question du moment de la mise en ligne sur GitHub Pages (socle E2-0 plutôt qu'E3) : c'est moi qui l'ai posée. | 1) Un affinement piloté par Claude ne couvre pas tout : garder sa propre grille de questions et la confronter à la fin. 2) Mes décisions : serveur local Node (npm start), Playwright seule dépendance (dev) ; tests en Chromium seul → définition de « fini » réduite à Chrome (Firefox et Safari non vérifiés) ; publication GitHub Actions à chaque push sur main, conditionnée à npm test (mise en prod validée toujours en E3) ; repères 360/768 px tranchés ; critères de disposition testables à 4 largeurs, sans défilement horizontal.

2026-12-12 | E2-0 Implémenter | 1h50 | Prompt : implémenter le socle et la disposition critère par critère (plan d'abord, test qui échoue → code → preuve, explication puis commit par critère, push seulement après accord, vérification proposée pour « un test en échec bloque la publication ») | rien | 1) Séquencer autrement : affiner la spec → écrire les tests → écrire le code qui les fait passer, une session par étape, avec des allers-retours si un problème émerge. 2) Voir le test échouer reste utile (preuve qu'il peut échouer) ; l'essentiel est de relire ce que vérifie chaque test, pas seulement la sortie de la commande. 3) Une fois le plan d'action établi par Claude Code, lui faire réexpliciter et ajuster chaque critère avant de l'implémenter. 4) Critère « un test en échec bloque la publication » vérifié en conditions réelles (commit volontairement en échec, puis annulé).

## + tard

- Direction visuelle et accessibilité
- Modèle de données
- itération/Vn->Vn+1
- Disposition de l'écran/UX
- Specs par fonctionnalité (dossier specs/NNN-feature/ avec spec.md = quoi/pourquoi, plan.md = comment, tasks.md = tâches ; principes globaux dans constitution.md) — réf. : GitHub Spec Kit, https://github.github.com/spec-kit/ (arborescence vue dans des exemples secondaires, à vérifier sur le README officiel) + critères au format Given/When/Then — réf. : Martin Fowler, https://martinfowler.com/bliki/GivenWhenThen.html
- Convention de nommage des fichiers (et de fins de ligne)

