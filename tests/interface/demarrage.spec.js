// Critère (socle) : `npm start` sert le site en local ; la page s'ouvre dans
// le navigateur sans erreur dans la console.
// Le serveur est démarré par Playwright (webServer dans playwright.config.js),
// avec la même commande `npm start`.
import { test, expect } from '@playwright/test';

test('la page d\'accueil s\'ouvre sans erreur dans la console', async ({ page }) => {
  const erreurs = [];
  // Messages console de niveau « error » (dont les ressources introuvables)…
  page.on('console', (message) => {
    if (message.type() === 'error') erreurs.push(`console : ${message.text()}`);
  });
  // …et exceptions JavaScript non rattrapées (ex. module ES qui ne se charge pas).
  page.on('pageerror', (erreur) => erreurs.push(`exception : ${erreur.message}`));

  const reponse = await page.goto('./');
  await page.waitForLoadState('load');

  expect(reponse?.status(), 'statut HTTP de la page').toBe(200);
  expect(erreurs, 'erreurs dans la console').toEqual([]);
});
