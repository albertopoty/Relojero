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
- **Correo + código**: funciona sin configurar nada más.
- **Google**: Google no deja iniciar sesión dentro de una app web (WebView), así que la app abre el navegador del sistema y, al terminar, vuelve a la app con el enlace `com.oriongames.relojero://login`. Para que Supabase acepte esa vuelta hay que añadirla una vez:
  **Supabase → Authentication → URL Configuration → Redirect URLs → Add URL** → `com.oriongames.relojero://login`
  En Google Cloud no hay que cambiar nada (Google sigue volviendo a Supabase, y Supabase a la app).

## Compilar en tu ordenador (opcional)
Necesitas Node 22, JDK 21 y Android Studio (o el SDK de Android).
```
npm install
npm run apk      # copia el juego a www/, sincroniza y compila
```
La APK queda en `android/app/build/outputs/apk/debug/app-debug.apk`.

## Detalles
- Identificador de la app: `com.oriongames.relojero` (será el mismo en Google Play y no se puede cambiar después de publicar).
- La librería de Supabase se descarga de internet al abrir la app, como en la web: sin conexión se juega como invitado.
- El botón «atrás» de Android hace lo mismo que Escape; en el menú principal sin partida deja la app en segundo plano.
- Pendiente para Google Play: icono y pantalla de carga propios, clave de firma de publicación y formato AAB.
