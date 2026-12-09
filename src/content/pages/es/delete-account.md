---
title: "Elimina tu cuenta de BibleGuard"
description: "Cómo eliminar tu cuenta y tus datos de BibleGuard, desde la app o por e-mail: qué se borra, qué se conserva y durante cuánto tiempo."
updated: 2026-12-09
draft: true
---

Esta página explica cómo eliminar tu cuenta en **BibleGuard**, la app de lectura de la Biblia y pausa de apps publicada por **Oleksandr Yashchuk, empresario individual** (Cracovia, Polonia), y qué pasa con tus datos.

Puedes eliminar tu cuenta de dos maneras: en la app, que funciona al instante, o por e-mail.

## 1. Antes de empezar: cancela tu suscripción

**Eliminar tu cuenta no cancela BibleGuard Premium.** Las suscripciones las cobra Apple o Google, así que, si la tuya se renueva, cancélala primero:

- iPhone: [Cancelar una suscripción de Apple](https://support.apple.com/en-us/118428)
- Android: [Cancelar, pausar o cambiar una suscripción en Google Play](https://support.google.com/googleplay/answer/7018481)

Desinstalar la app tampoco cancela una suscripción, y no elimina tu cuenta.

## 2. Elimina tu cuenta en la app

1. Abre BibleGuard y ve a la pestaña **Tú**.
2. Baja hasta la sección **Cuenta** y toca **Eliminar cuenta**.
3. Lee el mensaje y toca **Eliminar cuenta** para confirmar. Si tienes Premium, el diálogo también ofrece **Gestionar suscripción**, para que canceles antes el cobro.

Tu cuenta se elimina al instante y la app empieza de cero. Si la app dice **«No se pudo eliminar la cuenta»**, revisa tu conexión e inténtalo de nuevo; no se borró nada. Si dice **«No se confirmó la eliminación»**, muestra tu ID de soporte: envíanoslo y comprobaremos y terminaremos la eliminación.

Esto funciona tanto si has iniciado sesión como si usas BibleGuard como invitado.

## 3. Elimina tu cuenta por e-mail

Si ya no tienes la app, puedes pedírnoslo por e-mail.

1. En la app, si todavía puedes, busca tu **ID de soporte**: abre la pestaña **Tú**, baja hasta el final y toca la línea con el nombre y la versión de la app. Se abre el menú de compartir de tu teléfono con el ID.
2. Escribe a **[{{email}}](mailto:{{email}})** con el asunto **«Delete account»**. Incluye tu ID de soporte e indícanos si usabas iPhone o Android. <!-- REVIEW: contact e-mail pending -->
3. No conocemos tu nombre ni tu e-mail, así que es posible que te pidamos una prueba de que la cuenta es tuya, por ejemplo el número de pedido del recibo de tu App Store o Google Play, o una respuesta desde el e-mail de la cuenta de Apple o Google con la que iniciaste sesión.
4. Te confirmamos por e-mail cuando la cuenta esté eliminada.

Completamos las solicitudes de eliminación por e-mail **en un máximo de 30 días, normalmente en unos pocos días**. Respondemos a cada e-mail en 2 días laborables.

<!-- REVIEW: decision T9 says e-mail deletion needs the Support ID and confirmation from the same address; the internal support procedure (support-data-requests.md) requires both a matching store order ID and a reply from the Apple/Google account's e-mail, and says a person with no purchase cannot be verified by e-mail. The text names both as examples; align the procedure and this page. -->

## 4. Qué se borra

Cuando se elimina tu cuenta, lo siguiente se borra de nuestros servidores al instante, en un solo paso:

- tu cuenta: su ID de usuario aleatorio y el hash del secreto de tu teléfono;
- tus sesiones y tokens de inicio de sesión;
- el ID de tu cuenta de Apple o Google vinculada;
- tus datos de lectura sincronizados: versículos guardados, días de lectura, versículos abiertos dentro del límite diario gratuito, tu elección de traducción y tu mejor racha, y tu elección de sincronización;
- tus teléfonos registrados y tokens de notificaciones push, y el registro de los recordatorios enviados;
- el estado de tu suscripción.

Después, a partir de unos minutos más tarde:

- se borra tu registro de cliente en **RevenueCat**, nuestro proveedor de suscripciones (se reintenta automáticamente hasta que se consigue);
- si iniciaste sesión con Apple, se revoca el acceso de la app a tu ID de Apple;
- se desactiva el uso compartido opcional de datos en tu teléfono, y pedimos a **PostHog** y **AppsFlyer** que borren lo que recibieron de esta app con los ID que usó tu teléfono (solo si habías activado Estadísticas de uso o Seguimiento). PostHog completa el borrado en unas dos semanas y conserva copias de seguridad unas dos semanas más; AppsFlyer trabaja con sus propios plazos.

En el teléfono desde el que eliminaste la cuenta, la app borra tus versículos guardados, tu historial de lectura, tu racha y tus ajustes, y empieza de cero como un invitado nuevo.

## 5. Qué se conserva y durante cuánto tiempo

| Qué | Por qué | Cuánto tiempo |
| --- | --- | --- |
| Entradas del registro de seguridad (tu ID de usuario, ID de sesión, el tipo y la hora de los eventos de seguridad) | Para investigar el robo de cuentas o abusos | 1 año desde el evento |
| Registro de la eliminación (tu ID de usuario, cuándo se pidió y cuándo terminó) | Para completar y demostrar la eliminación | 1 año después de terminar la eliminación |
| Un hash unidireccional de tu ID de usuario eliminado, sin nada más | Para que nadie más pueda tomar nunca ese ID | Para siempre; no se puede vincular de nuevo contigo |
| Tareas en segundo plano que llevan a cabo la eliminación | Para terminar los pasos anteriores | Hasta 14 días |
| El token cifrado de inicio de sesión con Apple | Para revocar el acceso de la app a tu ID de Apple | Hasta que Apple confirme la revocación, y luego 1 día |
| Registros del servidor (dirección IP, user agent, ID de usuario) | Los registros no se editan una vez escritos | Hasta que caducan, 7 días |
| Informes de errores (Sentry) | Informes ya enviados | Hasta que caducan, 30 días |
| Copias de seguridad de la base de datos | Las copias de seguridad no se pueden editar | Hasta que caducan, hasta 3 días |
| Registros de eventos de suscripción de RevenueCat | Ya procesados; ya no contienen tu ID de usuario | 90 días |

Apple y Google conservan sus propios registros de tus compras y de tu ID de Apple o cuenta de Google según sus propios términos. Eliminar tu cuenta de BibleGuard no los elimina.

<!-- REVIEW: log (7 days) and backup (up to 3 days) periods assume the Render Hobby plan and Sentry 30 days the Developer plan; the Render plan was not verified (T10). Re-check after the production plans are fixed. -->

## 6. Datos que solo están en tu teléfono

Algunos datos nunca salen de tu teléfono, así que no podemos borrarlos por ti: por ejemplo, las apps que elegiste pausar, tus datos de Tiempo de uso o de uso de apps, tus ajustes de bloqueo y las traducciones de la Biblia que descargaste. Desaparecen cuando **desinstalas la app**.

- En iPhone, puede haber una copia de los datos de la app en la copia de seguridad del propio teléfono (por ejemplo, la copia de iCloud). Se elimina cuando borras esas copias.
- En otro teléfono que siga con la sesión iniciada en la cuenta eliminada, los datos se quedan en ese teléfono y dejan de sincronizarse. Desinstala también la app allí si quieres que desaparezcan.

## 7. ¿Solo una parte de tus datos?

No tienes que eliminar tu cuenta para borrar algunos datos:

- **Datos de lectura sincronizados:** desactiva la sincronización en **Tú → Privacidad**. Esto borra la copia de nuestros servidores; tus datos se quedan en tu teléfono.
- **Uso compartido opcional de datos:** desactiva Informes de errores, Estadísticas de uso o Seguimiento en **Tú → Privacidad → Compartir datos**. Al desactivar Estadísticas de uso o Seguimiento, también se pide a PostHog o AppsFlyer que borren lo que recibieron; también puedes escribirnos, con los ID que se muestran en esa pantalla.

## 8. Preguntas

Escribe a [{{email}}](mailto:{{email}}). Si no te satisface nuestra respuesta, puedes presentar una reclamación ante la autoridad polaca de protección de datos (UODO, [uodo.gov.pl](https://uodo.gov.pl)) o ante la autoridad de tu país de la UE. <!-- REVIEW: contact e-mail pending -->

Mira también: [Política de privacidad]({{base}}/privacy) · [Soporte]({{base}}/support) · [Términos de uso]({{base}}/terms)
