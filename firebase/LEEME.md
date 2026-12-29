# Cuentas y guardado en la nube (Firebase)

Authentication (solo Google) y Firestore (la partida). Sin configurar (`NUBE` vacío en `index.html`) no aparece nada de cuentas y se juega como invitado. Todo cabe en el plan gratis (Spark).

## Puesta en marcha (una vez)
1. [Consola de Firebase](https://console.firebase.google.com) → crear proyecto, sin Analytics.
2. **Authentication → Método de acceso**: activar **Google**.
3. **Authentication → Configuración → Dominios autorizados**: añadir `albertopoty.github.io`.
4. **Firestore Database → Crear base de datos**: `europe-west3` (Frankfurt), modo de producción. En **Reglas**, pegar `firestore.rules` y **Publicar**.
5. **Configuración del proyecto → Tus apps → Web**: copiar `apiKey`, `authDomain`, `projectId` y `appId` en `NUBE` (`index.html`). Son datos públicos: lo que protege las partidas son las reglas.
6. **Tus apps → Android**: paquete `com.oriongames.relojero`, con las huellas SHA-1 de abajo. Descargar `google-services.json` en `android/app/`.

## Huellas SHA-1 de Android
Google solo deja entrar en la app si la huella de quien la firma está en Firebase.
- APK de prueba: `40:ED:F0:18:38:9F:0A:DC:93:44:46:B0:C2:51:D6:61:6B:E5:A5:B7`
- Clave de subida: `59:76:E8:C1:F2:DE:10:8D:A0:94:93:7D:25:8C:57:40:E5:67:D9:18`
- **Pendiente:** la clave con la que firma Google Play. Sale en Play Console → **Integridad de la app → Firma de aplicaciones** después de subir el primer AAB. Sin ella, Google no funcionará en la versión instalada desde Play.

## Cómo funciona
- `partidas/{uid}`: `data` (partida, logros, tutorial y tienda), `rev` (cambia en cada guardado) y `at` (hora del servidor). Los ajustes son de cada dispositivo.
- En Android, Google se pide con el selector de cuentas del sistema (`@capacitor-firebase/authentication`) y la sesión la lleva el SDK web.
- Dentro de un marco (itch.io) y en CrazyGames no aparecen las cuentas: Google no deja entrar ahí y CrazyGames no permite inicios de sesión propios.
- Para borrar la cuenta, Firebase exige haber entrado hace poco: si no, el juego vuelve a pedir Google.
- Límites del plan gratis: 50.000 lecturas y 20.000 escrituras al día en Firestore.
