// Serveur de développement : sert le dossier site/ tel quel, avec les seuls
// modules intégrés de Node. Il n'est pas publié ; GitHub Pages sert site/ en ligne.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const racine = fileURLToPath(new URL('../site/', import.meta.url));
const port = Number(process.env.PORT) || 8080;

const typesMime = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
};

const serveur = createServer(async (requete, reponse) => {
  const chemin = decodeURIComponent(new URL(requete.url, 'http://localhost').pathname);
  const relatif = chemin.endsWith('/') ? `${chemin}index.html` : chemin;
  const fichier = normalize(join(racine, relatif));

  // Refuse tout chemin qui sortirait du dossier site/ (ex. « /../package.json »).
  if (!fichier.startsWith(racine.endsWith(sep) ? racine : racine + sep)) {
    reponse.writeHead(403).end('Interdit');
    return;
  }

  try {
    const contenu = await readFile(fichier);
    reponse.writeHead(200, {
      'Content-Type': typesMime[extname(fichier)] ?? 'application/octet-stream',
      'Cache-Control': 'no-store',
    });
    reponse.end(contenu);
  } catch {
    reponse.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }).end('Introuvable');
  }
});

serveur.listen(port, () => {
  console.log(`PayShare : http://localhost:${port}/`);
});
