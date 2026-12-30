# App de Android (APK de prueba)

La app es el mismo `index.html` del juego metido dentro de una app con [Capacitor](https://capacitorjs.com). No hace falta cuenta de Google Play para probarla.

## Descargar e instalar en el móvil
1. Abre en el móvil: https://github.com/albertopoty/Relojero/releases/tag/apk-prueba
2. Toca **El-Relojero-prueba.apk** para descargarla.
3. Ábrela desde las notificaciones o desde *Descargas*. Android pedirá permitir **«Instalar aplicaciones desconocidas»** para el navegador: actívalo y vuelve atrás.
4. Pulsa **Instalar**. Si sale Play Protect avisando de una app desconocida, elige **Instalar de todas formas** (es normal en APK de prueba).

Cada vez que cambia el juego en `main`, GitHub Actions compila una APK nueva y sustituye la de esa página. Se instala encima de la anterior sin perder la partida (todas las APK de prueba se firman con la misma clave de depuración, `app/relojero-debug.keystore`). La compilación comprueba la huella de esa clave y falla si cambia, así que **no hay que sustituirla nunca**. Es pública y solo sirve para pruebas: la versión de Google Play va firmada con otra clave, y para pasar de una a otra hay que desinstalar (con sesión iniciada la partida vuelve desde la nube).

También se puede lanzar a mano: **Actions → APK de prueba → Run workflow**.

## Inicio de sesión dentro de la app
Solo con Google: se abre el selector de cuentas de Android. Necesita `app/google-services.json` (de la consola de Firebase) y que la huella SHA-1 de la clave que firma la app esté en Firebase: ver `firebase/LEEME.md`.

## Compilar en tu ordenador (opcional)
Necesitas Node 22, JDK 21 y Android Studio (o el SDK de Android).
```
npm install
npm run apk      # copia el juego a www/, sincroniza y compila
```
La APK queda en `android/app/build/outputs/apk/debug/app-debug.apk`.

## Detalles
- Identificador de la app: `com.oriongames.relojero` (será el mismo en Google Play y no se puede cambiar después de publicar).
- La librería de Firebase se descarga de internet al abrir la app, como en la web: sin conexión se juega como invitado.
- El botón «atrás» de Android hace lo mismo que Escape; en el menú principal sin partida deja la app en segundo plano.
- Pendiente para Google Play: icono y pantalla de carga propios, clave de firma de publicación y formato AAB.
