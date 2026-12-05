// Paquete para CrazyGames: el mismo index.html con el SDK de CrazyGames en <head>.
// Deja dist/crazygames/index.html y, si hay `zip` en el sistema, dist/El-Relojero-crazygames.zip (index.html en la raíz).
import { mkdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
const SDK = '<script src="https://sdk.crazygames.com/crazygames-sdk-v3.js"></script>';
const html = readFileSync('index.html', 'utf8');
const marca = '<meta name="viewport"';
const i = html.indexOf(marca);
if (i < 0) throw new Error('No encuentro <meta name="viewport"> en index.html');
const fin = html.indexOf('>', i) + 1;
const out = html.slice(0, fin) + '\n' + SDK + html.slice(fin);
rmSync('dist/crazygames', { recursive: true, force: true });
mkdirSync('dist/crazygames', { recursive: true });
writeFileSync('dist/crazygames/index.html', out);
rmSync('dist/El-Relojero-crazygames.zip', { force: true });
try {
  execFileSync('zip', ['-X', '-j', 'dist/El-Relojero-crazygames.zip', 'dist/crazygames/index.html']);
  console.log('dist/El-Relojero-crazygames.zip listo');
} catch {
  console.log('dist/crazygames/index.html listo (comprímelo en un .zip para subirlo)');
}
