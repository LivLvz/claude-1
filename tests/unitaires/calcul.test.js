// Socle : le calcul vit dans un module séparé de l'affichage, sans accès à la
// page, pour être testable seul (sous Node, où la page n'existe pas).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const urlModule = new URL('../../site/js/calcul.js', import.meta.url);

test('le module de calcul se charge sous Node, sans navigateur', async () => {
  await assert.doesNotReject(import(urlModule));
});

test('le module de calcul ne fait pas référence à la page', async () => {
  const source = await readFile(urlModule, 'utf8');
  const references = source.match(/\b(document|window)\b/g) ?? [];
  assert.deepEqual(references, [], 'calcul.js ne doit utiliser ni document ni window');
});
