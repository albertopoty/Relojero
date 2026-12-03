# Activar las cuentas y el guardado en la nube

El juego funciona sin esto: mientras `NUBE` esté vacío en `index.html`, no aparece nada de cuentas y se juega como invitado.

## 1. Crear el proyecto (gratis)
1. Entra en https://supabase.com y crea una cuenta.
2. **New project**. Región: **Central EU (Frankfurt)**. Guarda la contraseña de la base de datos en un sitio seguro (el juego no la usa).

## 2. Crear la tabla de partidas
**SQL Editor → New query**, pega el contenido de `supabase/setup.sql` y pulsa **Run**.

## 3. Inicio de sesión con correo y código
1. **Authentication → Sign In / Providers → Email**: activado.
2. **Authentication → Emails (Templates)**: en **Magic Link** y en **Confirm signup**, cambia el texto para que muestre el código, por ejemplo:
   `<h2>Tu código para El Relojero</h2><p style="font-size:28px">{{ .Token }}</p>`
3. Antes de publicar: el correo que trae Supabase de serie solo envía unos pocos mensajes por hora. Configura un SMTP propio (**Authentication → Emails → SMTP Settings**), por ejemplo con Resend (gratis hasta 3.000 correos al mes).

## 4. Direcciones del juego
**Authentication → URL Configuration**:
- Site URL: `https://albertopoty.github.io/Relojero/`
- Redirect URLs: añade `https://albertopoty.github.io/Relojero/**`

## 5. Google (opcional, se puede dejar para después)
1. En https://console.cloud.google.com crea un proyecto → **APIs y servicios → Pantalla de consentimiento OAuth** (externa, nombre «El Relojero»).
2. **Credenciales → Crear ID de cliente OAuth → Aplicación web**. En «URI de redireccionamiento autorizados» pon `https://TU-PROYECTO.supabase.co/auth/v1/callback`.
3. Copia el ID y el secreto en Supabase: **Authentication → Sign In / Providers → Google**.

Google no deja iniciar sesión dentro de un marco, así que en itch.io (que muestra el juego en un marco) solo aparece la opción del correo.

## 6. Conectar el juego
**Project Settings → API**: copia la **Project URL** y la clave **anon / publishable** (es pública, se puede compartir) y ponlas en `index.html`:

```js
const NUBE={url:'https://TU-PROYECTO.supabase.co',key:'TU-CLAVE-ANON'};
```

Nunca pongas en el juego la clave `service_role` / secret.

## Notas
- En el plan gratis, Supabase pausa el proyecto si pasa 7 días sin uso; se reactiva desde el panel con **Resume project**, sin perder datos.
- En CrazyGames las cuentas propias no están permitidas y la opción no aparece.
- Se sube a la nube: partida, logros, tutorial y tienda. Los ajustes (sonido, idioma…) son de cada dispositivo.
