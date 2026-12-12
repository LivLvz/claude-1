// Critère (socle) : le seul paquet déclaré dans package.json est Playwright,
// en dépendance de développement.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const cheminPackage = new URL('../../package.json', import.meta.url);

test('package.json ne déclare que Playwright, en dépendance de développement', async () => {
  const paquet = JSON.parse(await readFile(cheminPackage, 'utf8'));

  for (const champ of ['dependencies', 'peerDependencies', 'optionalDependencies', 'bundleDependencies', 'bundledDependencies']) {
    assert.equal(
      Object.keys(paquet[champ] ?? {}).length,
      0,
      `« ${champ} » doit être absent ou vide`,
    );
  }

  assert.deepEqual(Object.keys(paquet.devDependencies ?? {}), ['@playwright/test']);
});
