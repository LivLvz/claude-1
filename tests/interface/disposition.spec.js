// Disposition de l'écran : position des quatre zones selon la largeur.
import { test, expect } from '@playwright/test';

const HAUTEUR = 800;
const TOLERANCE = 1; // px, pour les arrondis de positionnement

// Positions des quatre zones, repérées par leur nom (cf. structure.spec.js).
async function positions(page) {
  const boite = async (nom) =>
    page.getByRole('region', { name: nom, exact: true }).boundingBox();
  return {
    participants: await boite('Participants'),
    nouvelle: await boite('Nouvelle dépense'),
    depenses: await boite('Dépenses'),
    remboursements: await boite('Remboursements'),
  };
}

const droite = (b) => b.x + b.width;
const bas = (b) => b.y + b.height;

for (const largeur of [768, 1280]) {
  test.describe(`ordinateur, ${largeur} px de large`, () => {
    test.beforeEach(async ({ page }) => {
      await page.setViewportSize({ width: largeur, height: HAUTEUR });
      await page.goto('./');
    });

    test('colonne gauche : Nouvelle dépense au-dessus de Dépenses', async ({ page }) => {
      const { nouvelle, depenses } = await positions(page);
      expect(Math.abs(nouvelle.x - depenses.x), 'même bord gauche').toBeLessThanOrEqual(TOLERANCE);
      expect(bas(nouvelle), 'Nouvelle dépense finit avant Dépenses').toBeLessThanOrEqual(depenses.y + TOLERANCE);
    });

    test('colonne droite : Participants au-dessus de Remboursements', async ({ page }) => {
      const { participants, remboursements } = await positions(page);
      expect(Math.abs(participants.x - remboursements.x), 'même bord gauche').toBeLessThanOrEqual(TOLERANCE);
      expect(bas(participants), 'Participants finit avant Remboursements').toBeLessThanOrEqual(remboursements.y + TOLERANCE);
    });

    test('la colonne gauche est à gauche de la colonne droite', async ({ page }) => {
      const { participants, nouvelle, depenses, remboursements } = await positions(page);
      const finGauche = Math.max(droite(nouvelle), droite(depenses));
      const debutDroite = Math.min(participants.x, remboursements.x);
      expect(finGauche, 'la colonne gauche finit avant le début de la droite').toBeLessThanOrEqual(debutDroite + TOLERANCE);
    });

    test('les deux colonnes commencent à la même hauteur', async ({ page }) => {
      const { participants, nouvelle } = await positions(page);
      expect(Math.abs(nouvelle.y - participants.y)).toBeLessThanOrEqual(TOLERANCE);
    });
  });
}

for (const largeur of [360, 767]) {
  test.describe(`mobile, ${largeur} px de large`, () => {
    test.beforeEach(async ({ page }) => {
      await page.setViewportSize({ width: largeur, height: HAUTEUR });
      await page.goto('./');
    });

    test('une seule colonne : Participants, Nouvelle dépense, Dépenses, Remboursements', async ({ page }) => {
      const { participants, nouvelle, depenses, remboursements } = await positions(page);
      const ordre = [participants, nouvelle, depenses, remboursements];

      for (const zone of ordre) {
        expect(Math.abs(zone.x - participants.x), 'même bord gauche').toBeLessThanOrEqual(TOLERANCE);
      }
      for (let i = 0; i < ordre.length - 1; i++) {
        expect(bas(ordre[i]), `la zone ${i + 1} finit avant la zone ${i + 2}`).toBeLessThanOrEqual(ordre[i + 1].y + TOLERANCE);
      }
    });
  });
}

for (const largeur of [360, 767, 768, 1280]) {
  test(`${largeur} px de large : la page ne défile pas horizontalement`, async ({ page }) => {
    await page.setViewportSize({ width: largeur, height: HAUTEUR });
    await page.goto('./');
    const { contenu, visible } = await page.evaluate(() => ({
      contenu: document.documentElement.scrollWidth,
      visible: document.documentElement.clientWidth,
    }));
    expect(contenu, 'largeur du contenu ≤ largeur visible').toBeLessThanOrEqual(visible);
  });
}
