import { defineConfig, devices } from '@playwright/test';

// BASE_URL permet de lancer les mêmes tests contre le site publié
// (ex. BASE_URL=https://livlvz.github.io/PayShare/). Sans elle, Playwright
// démarre lui-même le serveur local avec `npm start`.
const urlDistante = process.env.BASE_URL;
const port = 8080;

export default defineConfig({
  testDir: 'tests/interface',
  forbidOnly: !!process.env.CI,
  reporter: 'list',
  use: {
    baseURL: urlDistante ?? `http://localhost:${port}/`,
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  ],
  webServer: urlDistante
    ? undefined
    : {
        command: 'npm start',
        // « port » attend seulement que le serveur écoute. « url » attendrait
        // une réponse 2xx/3xx et bloquerait tant que la page répond 404 :
        // un test échouerait alors à cause de l'outil, pas du code.
        port,
        reuseExistingServer: !process.env.CI,
      },
});
