---
title: "Política de privacidad"
description: "Qué datos guarda la app BibleGuard sobre ti, qué se queda en tu teléfono, quién más los recibe, durante cuánto tiempo y cómo ejercer tus derechos."
updated: 2026-12-09
draft: true
---

Esta política explica qué datos personales tratan la app BibleGuard y sus servidores, por qué, quién los recibe, cuánto tiempo se conservan y qué derechos tienes. Cubre la app BibleGuard para iPhone y Android y las páginas de soporte y eliminación de este sitio web.

En resumen:

- **Gran parte de lo que BibleGuard sabe nunca sale de tu teléfono.** Las apps que eliges pausar, tus datos de Tiempo de uso o de uso de apps, tus respuestas de la introducción y tu punto de lectura se quedan en el dispositivo.
- **No te pedimos tu nombre ni tu e-mail** para crear una cuenta.
- **Tu historial de lectura llega a nuestros servidores solo si inicias sesión y activas la sincronización.** Te lo preguntamos antes, porque en una app de la Biblia puede mostrar tu fe.
- **Los informes de errores, las estadísticas de uso y el seguimiento son opcionales.** Cada uno está desactivado hasta que lo actives, y puedes desactivarlo en cualquier momento.

## 1. Quiénes somos

El responsable del tratamiento de tus datos personales es:

**Oleksandr Yashchuk, empresario individual**
NIP: 6793258161; REGON: 524238339
ul. Na Zjeździe 11/5, 30-527 Kraków, Polonia

BibleGuard se gestiona desde Polonia, en la Unión Europea. En esta política, «nosotros» y «nos» se refieren al responsable indicado arriba.

Contacto: [{{email}}](mailto:{{email}}). Para preguntas y solicitudes de privacidad, usa el asunto «Privacy». <!-- REVIEW: contact e-mail pending -->

<!-- REVIEW: no data protection officer is named. The earlier draft (T7) says one is probably not required for this scale; confirm. No Art. 27 representative is needed while the controller is established in the EU. -->

## 2. Qué cubre esta política

- La app BibleGuard (ID de paquete `com.bibleguard.app`), en [la App Store](https://apps.apple.com/app/id6832543963) y en [Google Play](https://play.google.com/store/apps/details?id=com.bibleguard.app).
- Nuestros servidores, que gestionan tu cuenta, la sincronización y el estado de tu suscripción.
- Los e-mails que envíes a nuestra dirección de soporte.

Apple y Google gestionan sus propias tiendas, sistemas de inicio de sesión y de pago. Lo que hacen con tus datos se describe en sus propias políticas de privacidad, no aquí.

## 3. Datos que se quedan en tu teléfono

Lo siguiente se guarda solo en tu dispositivo. Ninguna petición de la app nos lo lleva, y ningún servicio de analítica, de informes de errores o de atribución lo recibe.

| Qué | Detalles |
| --- | --- |
| Las apps que eliges pausar y la actividad de bloqueo | Tus horas de bloqueo, el estado y los eventos del bloqueo, y cualquier recuento que se derive de ellos (por ejemplo, cuántas veces se abrió una app en pausa) se quedan en el teléfono. |
| iPhone: Tiempo de uso | BibleGuard usa el framework Tiempo de uso de Apple. Tú eliges las apps en el selector de Apple, y Apple oculta a BibleGuard qué apps elegiste. La selección nunca sale de tu teléfono. |
| Android: acceso a datos de uso | Para pausar las apps que eliges, la app lee, en tu teléfono, qué app está abierta y cuánto tiempo usaste cada app hoy. Como te dice la app antes de que lo permitas: «Los datos de uso quedan en este teléfono. Nunca los recopilamos ni compartimos.» |
| Android: mostrar sobre otras apps | Se usa solo para mostrar tus versículos sobre una app que abriste. No se recopila ni se comparte nada con él. |
| Tus respuestas a las preguntas de la introducción | Por ejemplo, tu tiempo de pantalla, tus objetivos, cuánto conoces la Biblia y tu rango de edad. Se guardan en memoria mientras respondes y nunca se almacenan ni se envían. |
| Tu punto de lectura y las traducciones recientes | Se guardan en la base de datos de la app en el teléfono. |
| El texto de las notificaciones | Recordatorios como «Lee antes de deslizar» los crea y los muestra el teléfono. |
| Textos bíblicos | La World English Bible viene incluida en la app. Las demás traducciones que descargues se guardan en el teléfono. |

Si eres invitado (no has iniciado sesión), tus versículos guardados y tu racha también se quedan en el teléfono.

**Copias de seguridad del teléfono.** En iPhone, las bases de datos de la app en el dispositivo se incluyen en la copia de seguridad del propio teléfono (por ejemplo, la copia de iCloud), que depende de tu cuenta de Apple, no de la nuestra. Los datos de bloqueo se excluyen de esa copia. En Android, las bases de datos y el almacenamiento seguro de la app se excluyen de las copias de seguridad y de las transferencias entre dispositivos.

## 4. Datos que tratamos cuando usas la app

### 4.1 Tu cuenta anónima

Cuando la app se conecta por primera vez a nuestro servidor, registra un ID de usuario aleatorio que crea tu teléfono, junto con un secreto que tu teléfono guarda en su almacenamiento seguro. Guardamos:

- el ID de usuario aleatorio, que no es tu nombre ni tu e-mail;
- un hash unidireccional (SHA-256) de ese secreto, y cuándo se creó la cuenta;
- las sesiones que mantienen tu teléfono con la sesión iniciada (cuándo se abrieron, terminaron o se revocaron) y los hashes de los tokens que las renuevan;
- un ID de instalación que crea tu teléfono y tu plataforma (iOS o Android).

Cada petición a nuestro servidor lleva además la versión de la app.

### 4.2 Iniciar sesión con Apple o Google

Iniciar sesión es opcional. Puedes iniciar sesión con Apple (en iPhone) o con Google (en iPhone y Android).

- **Apple.** La app no pide a Apple ni el nombre ni el e-mail. Recibimos y guardamos el ID de cuenta que Apple da a la app (su «sub») y cuándo se vinculó. Para poder revocar el acceso de la app a tu ID de Apple cuando elimines tu cuenta, guardamos también el token de actualización que emite Apple, cifrado (AES-256-GCM). En iPhone, el sistema también comprueba con Apple, aproximadamente una vez por cada inicio de la app, si tu ID de Apple sigue permitiendo la app, para cerrar tu sesión si retiraste ese permiso.
- **Google.** El inicio de sesión de Google da a la app un token que contiene el ID, el nombre y el e-mail de tu cuenta de Google. Nuestro servidor comprueba el token y guarda solo el ID de cuenta («sub») y cuándo se vinculó. No guardamos tu nombre ni tu e-mail.

### 4.3 Sincronización de tus datos de lectura (datos sensibles, solo con tu consentimiento)

Si inicias sesión, la app te pregunta si quieres sincronizar tu lectura. La sincronización está desactivada salvo que la actives. Como te dice la app: «Estos datos pueden mostrar tus creencias.» Por eso los tratamos solo con tu consentimiento explícito (artículo 9.2.a del RGPD).

Con la sincronización activada, guardamos junto a tu cuenta:

- los versículos que guardas, con su traducción, y los versículos que quitas (como una marca de eliminación, para que tus otros teléfonos lo sepan);
- tus días de lectura: por cada día y teléfono, cuántos versículos leíste, durante cuántos segundos, si cumpliste tu objetivo diario y si el día fue un descanso;
- la zona horaria de tu teléfono, enviada con cada día de lectura. Indica aproximadamente dónde estabas;
- los versículos que abriste ese día dentro del límite diario gratuito;
- la traducción que elegiste y tu mejor racha;
- tu elección de sincronización: si está activada, qué texto aceptaste y cuándo.

Puedes desactivar la sincronización en cualquier momento en **Tú → Privacidad**. Al desactivarla, se borra al instante la copia de nuestros servidores (las copias en las copias de seguridad se borran cuando estas caducan, mira la sección 13). Los datos de tu teléfono se quedan allí.

### 4.4 Suscripciones y compras

BibleGuard Premium se vende a través de la App Store y Google Play. Apple o Google cobran tu pago; nosotros nunca vemos los datos de tu tarjeta ni de tu banco.

Las compras las gestiona nuestro proveedor de servicios **RevenueCat**. La app da a RevenueCat tu ID de usuario aleatorio, y el software de RevenueCat le envía tu historial de compras, con tu configuración regional y tu moneda, y el recibo de la tienda o el token de compra de cada compra, que RevenueCat comprueba con la tienda. La app no permite que RevenueCat recoja identificadores del dispositivo. RevenueCat guarda un registro de cliente por cada instalación en la que se ejecuta la app, también de invitados.

En nuestro servidor guardamos el estado de tu suscripción: el derecho de acceso, el producto, su vencimiento y cuándo los confirmó RevenueCat, para que tus otros teléfonos sepan que tienes Premium. También recibimos las notificaciones de RevenueCat sobre eventos de suscripción y procesamos cada una una sola vez.

### 4.5 Recordatorios y notificaciones

Los recordatorios se crean en tu teléfono. Si has iniciado sesión, tienes la sincronización activada, tienes activado el aviso de racha y permites las notificaciones, la app también puede registrar tu teléfono para que nuestro servidor envíe el aviso de racha. Entonces envía a nuestro servidor un token push y los ajustes de tus recordatorios: ID de instalación, plataforma, zona horaria, idioma, hora del recordatorio, objetivo de racha, descansos planificados y la fecha en que se reanuda el bloqueo.

Para obtener un token push, el teléfono registra la app en el **servicio de notificaciones push de Apple** (iPhone) o en **Google Firebase Cloud Messaging** (Android). En Android, Firebase crea un ID de instalación aleatorio y lo envía a Google junto con los identificadores de Firebase de la app, el paquete y la versión. Un recordatorio enviado desde el servidor lleva solo un texto genérico.

<!-- REVIEW: per the inventory, server-sent reminders are not switched on yet; until they are, our server keeps no push token and reminders are local only. The text describes the feature as it will run. -->

### 4.6 Descarga de traducciones de la Biblia

La World English Bible viene incluida en la app. Las demás traducciones se descargan de un servidor de archivos que usamos, **Cloudflare R2**: cuando eliges una traducción, y una vez en una instalación nueva si el idioma de tu teléfono coincide con una traducción que no está incluida. Cada descarga es una simple petición de un archivo. No lleva ningún ID de cuenta, de dispositivo ni de instalación, ni cookies. Como cualquier servidor web, el servidor ve tu dirección IP y el archivo solicitado, lo que indica qué traducción (y por tanto qué idioma) pediste.

<!-- REVIEW: Cloudflare R2 request-log retention for the edition host is not recorded in the inventory ("Unknown until the production host is chosen"). The host currently configured is an r2.dev address. -->

### 4.7 Los registros de nuestro servidor, los registros de seguridad y los informes de errores

- **Registros de peticiones.** Por cada petición, nuestro servidor registra tu dirección IP, el user agent, el método y la ruta (nunca la URL completa ni el cuerpo de la petición), un ID de petición y tu ID de usuario. Los usamos para rastrear fallos y abusos.
- **Registro de seguridad.** Eventos de seguridad (por ejemplo, un inicio de sesión, una cuenta vinculada o una eliminación) con tu ID de usuario, el ID de sesión y la hora, para investigar el robo de cuentas o abusos.
- **Los informes de errores del servidor** van a **Sentry**, en su región de la UE: tu ID de usuario, el ID de petición, el método y la ruta, y el mensaje y la traza del error. Sin dirección IP, cabeceras, cookies, cuerpos ni cadenas de consulta.
- **Registros de eliminación** y un hash de un ID de usuario eliminado, mira la sección 14.

### 4.8 Cuando nos contactas

Si nos escribes, tratamos tu e-mail, tu mensaje y todo lo que incluyas, como tu ID de soporte, el modelo de teléfono o la versión de la app, para responderte.

<!-- REVIEW: retention of support e-mails is not set in any source. The text below (section 13) uses a conservative general statement. -->

## 5. Uso compartido opcional de datos

La app ofrece tres opciones. Cada una está desactivada hasta que la actives, en todos los países, y la app pregunta antes de que se ponga en marcha cualquiera de estos servicios. Un teléfono que nunca responde no envía nada. Puedes cambiar cada opción en cualquier momento en **Tú → Privacidad → Compartir datos**, que también tiene **Desactivar todo**.

Como dice la app: «BibleGuard es una app de la Biblia, así que los datos compartidos mediante "Estadísticas de uso" o "Seguimiento" pueden sugerir tu fe. Actívalos solo si estás de acuerdo.» Ninguna de estas opciones incluye tus respuestas de la introducción, lo que lees o guardas, ni las apps que bloqueas.

<!-- REVIEW: the store-answers file says a store build ships these purposes only after a release-build test shows each can be granted and withdrawn independently. Confirm the shipping build offers them before publishing. -->

| Opción | Servicio | Qué se envía | Qué no se envía |
| --- | --- | --- | --- |
| **Informes de errores** | Sentry (región de la UE) | Un informe depurado de un error de la app: el tipo de error, las ubicaciones del propio código de la app, la versión y la compilación de la app, la plataforma, y el ID y la hora del informe. | El mensaje de error, cualquier ID de usuario, datos del dispositivo o tu dirección IP (se indica a Sentry que no la guarde). |
| **Estadísticas de uso** | PostHog, región de la UE | Cinco eventos: app abierta, pantalla de suscripción vista, compra iniciada, resultado de la compra (comprada, cancelada, pendiente, fallida) y resultado de la restauración; la versión de la app y del sistema; un ID aleatorio que crea el software de PostHog para esta instalación. | Cualquier ID de cuenta, perfil de persona, búsqueda de ubicación, grabación de pantalla o texto que hayas escrito. |
| **Seguimiento** (atribución de instalaciones) | AppsFlyer | Que la app se instaló y se abrió, con el ID de AppsFlyer de esta instalación, metadatos de la app y del dispositivo, el tipo de red y, en Android, el referente de instalación de Google Play. AppsFlyer deduce una ubicación aproximada a partir de tu dirección IP. En iPhone, solo si además tocas «Permitir» en el aviso de seguimiento de Apple: el identificador de publicidad (IDFA) y el identificador de proveedor (IDFV). | En Android, ni ID de publicidad, ni ID de Android, ni datos de la SIM. La app no envía a AppsFlyer ninguna compra, ID de cuenta ni dato de lectura. |

Cada servicio también ve la dirección IP de tu teléfono, como en cualquier petición de internet.

**Seguimiento y RevenueCat.** Mientras el Seguimiento está activado, la app da a RevenueCat tu ID de instalación de AppsFlyer, para que los eventos de la prueba y de la suscripción puedan atribuirse a la instalación. Donde esta conexión esté activada en RevenueCat, RevenueCat puede enviar esos eventos a AppsFlyer junto con ese ID y tu ID de usuario aleatorio. Al desactivar el Seguimiento, se borra el ID.

<!-- REVIEW: per the inventory, the RevenueCat-to-AppsFlyer integration stays off until a device test passes, and whether AppsFlyer passes attribution data to ad networks is an open point for the owner. Disclosed here as the more complete statement. -->

**Los informes de instalación de Apple.** En las instalaciones que vienen de un anuncio, Apple envía por sí misma a AppsFlyer copias de sus postbacks de instalación (SKAdNetwork y AdAttributionKit). Los envía iOS, no la app, no llevan ningún identificador tuyo ni de tu teléfono y no les afectan tus elecciones en la app.

**Desactivar una opción.** El servicio se detiene. En Estadísticas de uso y Seguimiento, la app también pide a nuestro servidor que haga que PostHog o AppsFlyer borren lo que recibieron con el ID que usó. Los proveedores completan el borrado a su ritmo, y los datos ya incluidos en informes no se pueden retirar. También puedes pedírnoslo por e-mail; la pantalla Compartir datos muestra tus ID con un botón Comparte para ayudarnos a encontrarlos.

## 6. Finalidades y bases jurídicas

| Finalidad | Datos | Base jurídica (RGPD) |
| --- | --- | --- |
| Gestionar tu cuenta, mantener tu sesión iniciada, iniciar sesión con Apple o Google | Secciones 4.1, 4.2 | Ejecución de nuestro contrato contigo (art. 6.1.b) |
| Sincronizar tu historial de lectura entre teléfonos | Sección 4.3 | Tu consentimiento explícito (art. 9.2.a y art. 6.1.a) |
| Vender y restaurar Premium, mostrar el estado de tu suscripción | Sección 4.4 | Contrato (art. 6.1.b) |
| Avisos de racha enviados desde el servidor | Sección 4.5 | Contrato (art. 6.1.b), solo mientras tu consentimiento de sincronización esté activo |
| Entregar la traducción que eliges | Sección 4.6 | Contrato (art. 6.1.b) |
| Registro de seguridad, registros de peticiones, informes de errores del servidor | Sección 4.7 | Nuestro interés legítimo en mantener el servicio seguro y en funcionamiento (art. 6.1.f) |
| Evitar que se reutilice un ID de usuario eliminado | Sección 14 | Interés legítimo (art. 6.1.f) |
| Registrar que se llevó a cabo la eliminación de una cuenta | Sección 14 | Obligación legal de atender y documentar tu solicitud (art. 6.1.c, art. 12.3) |
| Responder a tus mensajes | Sección 4.8 | Contrato, o nuestro interés legítimo en responderte (art. 6.1.b o f) |
| Informes de errores, estadísticas de uso, seguimiento | Sección 5 | Tu consentimiento (art. 6.1.a); como los datos de una app de la Biblia pueden sugerir tu fe, lo pedimos como consentimiento explícito (art. 9.2.a) |

Puedes retirar un consentimiento en cualquier momento, con la misma facilidad con la que lo diste. La retirada no afecta al tratamiento ya realizado.

<!-- REVIEW: legal bases follow decision T7 and the inventory; needs the customer's legal review, including whether the Art. 9(2)(a) framing for usage statistics and tracking is the chosen position (store-answers "Open" item) and the basis for Apple's install postbacks, which the inventory leaves unsettled. -->

## 7. Quién recibe datos

No vendemos tus datos personales. Solo los compartimos con los proveedores indicados abajo, que actúan en nuestro nombre (encargados del tratamiento) salvo que se indique otra cosa.

| Destinatario | Función | Qué recibe | Ubicación |
| --- | --- | --- | --- |
| Render | Alojamiento de nuestro servidor, worker y base de datos | Todo lo de las secciones 4.1 a 4.5 y 4.7 que se guarda en nuestro servidor | Fráncfort, Alemania (UE) |
| RevenueCat | Gestión de suscripciones | Tu ID de usuario aleatorio, historial de compras y recibos de la tienda; tu ID de AppsFlyer mientras el Seguimiento está activado | Estados Unidos |
| Sentry | Informes de errores (del servidor y de la app, si lo permites) | Sección 4.7 y sección 5 | Región de la UE |
| PostHog | Estadísticas de uso, solo si las permites | Sección 5 | Región de la UE |
| AppsFlyer | Atribución de instalaciones, solo si permites el Seguimiento | Sección 5 | Puede estar fuera del EEE <!-- REVIEW: AppsFlyer data location not recorded in the sources --> |
| Cloudflare (R2) | Servidor de archivos de las traducciones de la Biblia | Tu dirección IP y el archivo solicitado (sección 4.6) | Puede estar fuera del EEE <!-- REVIEW: R2 bucket location not recorded --> |
| Google (Firebase Cloud Messaging) | Entrega de notificaciones push en Android | ID de instalación de Firebase, identificadores de la app, token push, texto del recordatorio | Puede estar fuera del EEE |
| Apple (servicio de notificaciones push) | Entrega de notificaciones push en iPhone | Token del dispositivo, texto del recordatorio | Puede estar fuera del EEE |
| Apple y Google, como tiendas y proveedores de inicio de sesión | Responsables independientes | Tus compras, tu ID de Apple o cuenta de Google y tu inicio de sesión, según sus propias políticas de privacidad | Sus propios términos |

También podemos comunicar datos cuando la ley lo exija, por ejemplo a un tribunal o a una autoridad con una orden válida.

## 8. Transferencias internacionales

Nuestro servidor y nuestra base de datos están alojados en la UE (Fráncfort), y Sentry y PostHog reciben datos en sus regiones de la UE. Algunos proveedores, como RevenueCat, Cloudflare, AppsFlyer, Apple y Google, pueden tratar datos fuera del Espacio Económico Europeo, incluso en Estados Unidos. Cuando lo hacen, nos basamos en las decisiones de adecuación de la Comisión Europea (incluido el Marco de Privacidad de Datos UE-EE. UU. para las empresas certificadas) o en las Cláusulas Contractuales Tipo aprobadas por la Comisión. Puedes pedirnos una copia de las garantías correspondientes.

<!-- REVIEW: confirm, per provider, which mechanism applies (DPF certification or SCCs in its DPA) and that a DPA is signed with each processor. Not recorded in the sources. -->

## 9. Permisos del teléfono

| Permiso | Plataforma | Por qué |
| --- | --- | --- |
| Tiempo de uso (Family Controls) | iPhone | Para pausar las apps que eliges. Apple oculta a la app cuáles elegiste. |
| Acceso a datos de uso | Android | Para ver, en el teléfono, qué app está abierta y cuánto tiempo usaste cada app hoy. |
| Mostrar sobre otras apps | Android | Para mostrar tus versículos sobre una app en pausa. |
| Seguir en marcha en segundo plano (batería) | Android | Para que los bloqueos sigan funcionando. Un servicio en segundo plano vigila las apps en pausa mientras la pantalla está encendida. |
| Notificaciones | Ambas | Recordatorios y avisos de desbloqueo. Opcional. |
| Seguimiento (App Tracking Transparency) | iPhone | Solo se pregunta si activas el Seguimiento. |

La app no pide tus contactos, tu ubicación ni tus fotos.

## 10. Decisiones automatizadas

No tomamos decisiones sobre ti basadas únicamente en un tratamiento automatizado que tengan efectos jurídicos o que te afecten de forma similar.

## 11. Menores

BibleGuard está pensada para personas de 13 años o más. No recogemos a sabiendas datos personales de menores de 13 años. Si crees que un menor de 13 años nos ha dado datos, escríbenos y los borraremos.

Si tienes menos de 16 años, o menos de la edad de consentimiento digital de tu país, pide permiso a tu madre, padre o tutor antes de activar la sincronización o cualquier uso compartido opcional de datos.

<!-- REVIEW: age 13+ is decided (T7). Poland and several EU countries set 16 as the age for consent to online services (Art. 8 GDPR); confirm how consent-based features should be described for 13–15-year-olds. -->

## 12. Seguridad

- Todo el tráfico entre la app y nuestro servidor usa HTTPS.
- El secreto de tu teléfono y los tokens de sesión se guardan en el llavero de iOS (Keychain) o en el Keystore de Android.
- Nuestro servidor guarda solo hashes de secretos y tokens, y el token de actualización de Apple cifrado.
- Los cuerpos de las peticiones, los tokens y los secretos nunca se escriben en los registros.
- El acceso a los servidores y a los paneles de los proveedores está limitado a las personas que gestionan el servicio.

Ningún sistema es perfectamente seguro. Si una brecha pone en riesgo tus derechos, te lo diremos a ti y a la autoridad de control, como exige la ley.

## 13. Cuánto tiempo conservamos los datos

| Datos | Se conservan |
| --- | --- |
| Cuenta (ID de usuario aleatorio, hash del secreto), ID de la cuenta de Apple o Google vinculada, estado de la suscripción | Mientras exista tu cuenta |
| Datos de lectura sincronizados (versículos guardados, días de lectura, ajustes) | Hasta que desactives la sincronización o elimines tu cuenta |
| Versículos abiertos dentro del límite diario gratuito (sincronizados) | De 32 a 33 días; se borran al instante si desactivas la sincronización |
| Marcas de eliminación de versículos guardados | Hasta que desactives la sincronización o elimines tu cuenta, y como máximo 400 días |
| Sesiones | Hasta 30 días después de que la sesión termine o se revoque |
| Tokens de renovación usados (con hash) | 60 días después de crearse |
| Registro de la instalación y del token push | Instalación: mientras exista la cuenta. Token push: hasta que cierres sesión, desactives el recordatorio o la sincronización, o termine la sesión |
| Registro de cada recordatorio enviado desde el servidor | 8 días |
| Registro de seguridad | 1 año, también después de eliminar una cuenta |
| Registros de peticiones y de tareas (Render) | 7 días |
| Informes de errores (Sentry) | 30 días |
| Estadísticas de uso (PostHog) | Hasta 1 año, salvo que se borren antes a petición tuya |
| Datos de seguimiento (AppsFlyer) | Según lo establecido en nuestra cuenta de AppsFlyer, salvo que se borren a petición tuya |
| Registro de cliente de RevenueCat | Hasta que se elimine tu cuenta |
| Eventos de suscripción de RevenueCat | Los detalles hasta que se procesan; el registro, sin tu ID de usuario, 90 días |
| Copias de seguridad de la base de datos | Hasta 3 días |
| E-mails de soporte | El tiempo necesario para atender tu solicitud; después se borran, salvo que los necesitemos para demostrar cómo la atendimos |

Si nunca inicias sesión y dejas de usar la app, nuestro servidor conserva el registro de tu ID de usuario aleatorio, pero no el registro de tu teléfono, que se elimina unos 90 días después del último uso de la app. Eliminar tu cuenta (sección 14) lo borra.

<!-- REVIEW: Render log retention (7 days) and backup window (3 days) assume the Hobby plan; the plan in the Render account was not verified (T10). Sentry 30 days assumes the Developer plan; PostHog "1 year" is the organisation setting checked on 22.11 (T10). AppsFlyer retention and support e-mail retention are not recorded in any source. -->

## 14. Eliminar tu cuenta

Puedes eliminar tu cuenta en la app en cualquier momento: **Tú → Cuenta → Eliminar cuenta**. Los pasos completos, y la opción por e-mail, están en la página [Elimina tu cuenta]({{base}}/delete-account).

La eliminación borra tu cuenta y, en un solo paso, tus sesiones, la cuenta de Apple o Google vinculada, los datos de lectura sincronizados, las instalaciones y el estado de la suscripción en nuestro servidor. A partir de unos minutos más tarde, borramos tu registro de cliente de RevenueCat y revocamos el acceso de la app a tu ID de Apple. Eliminar la cuenta también desactiva el uso compartido opcional de datos en el teléfono y pide a PostHog y AppsFlyer que borren lo que recibieron.

Algunos registros se conservan durante un tiempo limitado: el registro de seguridad (1 año), un registro de que se llevó a cabo la eliminación (1 año después de terminar), tareas breves en segundo plano (hasta 14 días), y los registros y las copias de seguridad hasta que caducan, y un hash unidireccional de tu ID de usuario eliminado, que se conserva para que nadie más pueda tomar nunca ese ID. El hash no se puede vincular de nuevo contigo.

Eliminar tu cuenta no cancela una suscripción. Cancélala antes en la App Store o en Google Play (mira [Soporte]({{base}}/support)).

## 15. Tus derechos

Según el RGPD, tienes derecho a:

- **acceder** a tus datos y obtener una copia;
- **rectificar** los datos inexactos;
- **suprimir** tus datos;
- **limitar** el tratamiento;
- **la portabilidad** de los datos que nos diste por contrato o por consentimiento;
- **oponerte** al tratamiento basado en nuestro interés legítimo;
- **retirar el consentimiento** en cualquier momento, en la app o escribiéndonos;
- **presentar una reclamación** ante una autoridad de control (sección 17).

Para ejercer un derecho, escribe a [{{email}}](mailto:{{email}}) con el asunto «Privacy». Como no conocemos tu nombre ni tu e-mail, incluye tu **ID de soporte** (mira [Soporte]({{base}}/support)) para que podamos encontrar tu cuenta, y es posible que te pidamos más pruebas de que la cuenta es tuya, como el número de pedido de una compra. Respondemos en un mes; si la solicitud es compleja, podemos ampliar el plazo dos meses más y te explicaremos por qué. <!-- REVIEW: contact e-mail pending -->

<!-- REVIEW: the internal support procedure (support-data-requests.md) currently sends no copy of account data until the app offers one, and binds a person to an account only by a store order ID plus a reply from the Apple or Google account's e-mail. The one-month answer is the GDPR Art. 12(3) duty; align the procedure or this text before publishing. -->

## 16. Cambios en esta política

Podemos actualizar esta política cuando cambien la app o la ley. La fecha de arriba indica la última versión. Si un cambio te afecta, por ejemplo un nuevo tipo de datos o un nuevo destinatario, te lo diremos en la app antes de que entre en vigor, y volveremos a pedirte el consentimiento cuando la ley lo exija.

## 17. Contacto y reclamaciones

Escribe a [{{email}}](mailto:{{email}}) (asunto «Privacy»), o por correo postal a Oleksandr Yashchuk, ul. Na Zjeździe 11/5, 30-527 Kraków, Polonia. <!-- REVIEW: contact e-mail pending -->

También puedes reclamar ante la autoridad de control polaca, el Presidente de la Oficina de Protección de Datos Personales (Prezes Urzędu Ochrony Danych Osobowych, UODO), ul. Stawki 2, 00-193 Warszawa, [uodo.gov.pl](https://uodo.gov.pl), o ante la autoridad del país de la UE donde vives o trabajas.

<!-- REVIEW: UODO street address (ul. Stawki 2, 00-193 Warszawa) is general knowledge, not from the brief; verify or remove. -->

Mira también: [Términos de uso]({{base}}/terms) · [Soporte]({{base}}/support) · [Elimina tu cuenta]({{base}}/delete-account)
