// Copia el juego web (index.html, privacidad.html y borrar-cuenta.html) a www/, que es lo que Capacitor mete dentro de la app.
import { mkdirSync, copyFileSync, rmSync } from 'node:fs';
rmSync('www', { recursive: true, force: true });
mkdirSync('www');
for (const f of ['index.html', 'privacidad.html', 'borrar-cuenta.html']) copyFileSync(f, `www/${f}`);
console.log('www/ listo');
