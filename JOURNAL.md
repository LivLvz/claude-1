# Journal

## Entrées

AAAA-MM-JJ | étape | temps passé | demandé à Claude | ce qui a coincé | à retenir

2026-12-10 | E0 | 1h | Prompt : "Crée JOURNAL.md avec un titre, une section « Entrées » dont la première ligne d'exemple suit ce format : AAAA-MM-JJ | étape | temps passé | demandé | ce qui a coincé | à retenir, et une section « + tard » vide. Puis commit et pousse sur origin/main." | Articuler/s'organiser avec Onglets Chat & Code | 1) séparer les rôles dès le départ (chat = pilote, claude code = constructeur) 2) relire le plan d'action et le revalider avant de l'exécuter

2026-12-11 | E1 | 1h25 | Interview pour écrire SPEC.md, puis amendements | Spec trop détaillée et en partie technique : le prompt ne précisait pas le niveau de détail attendu | 1) Tout projet a un socle technique, prérequis de la 1re fonctionnalité, à spécifier à part. 2) Préciser dans le prompt le niveau de détail attendu à chaque étape. 3) Confronter chaque option technique aux contraintes avant de l'écrire (SQLite écarté → localStorage). 4) Une définition de « fini » doit être vérifiable. Question pour la rétro : specs fonctionnelles vs techniques vs user stories, comment les articuler ? 5) Les sections en surplus de la spec venaient de mes propres questions pendant l'interview, pas de celles de Claude.

## + tard

- Direction visuelle et accessibilité
- Modèle de données
- itération/Vn->Vn+1
- Disposition de l'écran/UX
- Specs par fonctionnalité (dossier specs/NNN-feature/ avec spec.md = quoi/pourquoi, plan.md = comment, tasks.md = tâches ; principes globaux dans constitution.md) — réf. : GitHub Spec Kit, https://github.github.com/spec-kit/ (arborescence vue dans des exemples secondaires, à vérifier sur le README officiel) + critères au format Given/When/Then — réf. : Martin Fowler, https://martinfowler.com/bliki/GivenWhenThen.html

