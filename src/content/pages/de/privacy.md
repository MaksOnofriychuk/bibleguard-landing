---
title: "Datenschutzhinweis"
description: "Was die BibleGuard-App über dich speichert, was auf deinem Handy bleibt, wer sonst Daten erhält, wie lange und wie du deine Rechte nutzt."
updated: 2026-12-09
draft: true
---

Dieser Hinweis erklärt, welche personenbezogenen Daten die BibleGuard-App und ihre Server verarbeiten, warum, wer sie erhält, wie lange sie aufbewahrt werden und welche Rechte du hast. Er gilt für die BibleGuard-App für iPhone und Android sowie für die Support- und Löschseiten dieser Website.

Die Kurzfassung:

- **Vieles von dem, was BibleGuard weiß, verlässt dein Handy nie.** Die Apps, die du pausieren willst, deine Bildschirmzeit- oder App-Nutzungsdaten, deine Antworten im Onboarding und deine Leseposition bleiben auf dem Gerät.
- **Wir fragen nicht nach deinem Namen oder deiner E-Mail-Adresse**, um ein Konto anzulegen.
- **Dein Leseverlauf geht nur auf unsere Server, wenn du dich anmeldest und die Synchronisierung einschaltest.** Wir fragen vorher, denn in einer Bibel-App kann er deinen Glauben zeigen.
- **Fehlerberichte, Nutzungsstatistik und Tracking sind optional.** Jedes ist aus, bis du es einschaltest, und du kannst es jederzeit ausschalten.

## 1. Wer wir sind

Verantwortlich für deine personenbezogenen Daten ist:

**Oleksandr Yashchuk, Einzelunternehmer**
NIP: 6793258161; REGON: 524238339
ul. Na Zjeździe 11/5, 30-527 Kraków, Poland

BibleGuard wird von Polen aus betrieben, in der Europäischen Union. In diesem Hinweis stehen „wir“ und „uns“ für den oben genannten Verantwortlichen.

Kontakt: [{{email}}](mailto:{{email}}). Für Fragen und Anfragen zum Datenschutz verwende bitte den Betreff „Privacy“. <!-- REVIEW: contact e-mail pending -->

<!-- REVIEW: no data protection officer is named. The earlier draft (T7) says one is probably not required for this scale; confirm. No Art. 27 representative is needed while the controller is established in the EU. -->

## 2. Was dieser Hinweis abdeckt

- Die BibleGuard-App (Bundle- und Paket-ID `com.bibleguard.app`) im [App Store](https://apps.apple.com/app/id6832543963) und bei [Google Play](https://play.google.com/store/apps/details?id=com.bibleguard.app).
- Unsere Server, die dein Konto, die Synchronisierung und den Abo-Status verwalten.
- E-Mails, die du an unsere Support-Adresse sendest.

Apple und Google betreiben ihre eigenen Stores, Anmeldungen und Zahlungssysteme. Was sie mit deinen Daten tun, steht in ihren eigenen Datenschutzerklärungen, nicht hier.

## 3. Daten, die auf deinem Handy bleiben

Das Folgende wird nur auf deinem Gerät gespeichert. Keine Anfrage der App überträgt es an uns, und kein Analyse-, Fehlerbericht- oder Attributionsdienst erhält es.

| Was | Einzelheiten |
| --- | --- |
| Die Apps, die du pausieren willst, und die Sperraktivität | Deine Sperrzeiten, der Sperrstatus und Ereignisse sowie Zahlen, die daraus abgeleitet werden (zum Beispiel wie oft eine pausierte App geöffnet wurde), bleiben auf dem Handy. |
| iPhone: Bildschirmzeit | BibleGuard nutzt das Framework Bildschirmzeit von Apple. Du wählst Apps in Apples eigener Auswahl, und Apple verbirgt vor BibleGuard, welche Apps du gewählt hast. Die Auswahl verlässt dein Handy nie. |
| Android: Nutzungsdatenzugriff | Um die Apps zu pausieren, die du wählst, liest die App auf deinem Handy, welche App offen ist und wie lange du jede App heute genutzt hast. Wie die App dir vor der Erlaubnis sagt: „Nutzungsdaten bleiben auf diesem Handy und werden nie geteilt.“ |
| Android: Über anderen Apps einblenden | Wird nur genutzt, um deine Verse über einer App zu zeigen, die du geöffnet hast. Darüber wird nichts erfasst oder geteilt. |
| Deine Antworten auf die Fragen im Onboarding | Zum Beispiel deine Bildschirmzeit, Ziele, Vertrautheit mit der Bibel und Altersgruppe. Sie werden im Speicher gehalten, während du antwortest, und nie gespeichert oder gesendet. |
| Deine Leseposition und zuletzt genutzte Übersetzungen | Werden in der Datenbank der App auf dem Handy gespeichert. |
| Der Text von Mitteilungen | Erinnerungen wie „Lies, bevor du scrollst“ werden vom Handy erstellt und angezeigt. |
| Bibeltexte | Die World English Bible ist in die App eingebaut. Andere Übersetzungen, die du lädst, werden auf dem Handy gespeichert. |

Bist du Gast (hast dich nicht angemeldet), bleiben auch deine gemerkten Verse und deine Serie auf dem Handy.

**Handy-Backups.** Auf dem iPhone sind die Datenbanken der App auf dem Gerät in der eigenen Sicherung deines Handys enthalten (zum Beispiel im iCloud-Backup), die unter deinem Apple-Konto liegt, nicht unter unserem. Die Sperrdaten sind von dieser Sicherung ausgenommen. Auf Android sind die Datenbanken und der sichere Speicher der App von Backups und Geräteübertragungen ausgenommen.

## 4. Daten, die wir verarbeiten, wenn du die App nutzt

### 4.1 Dein anonymes Konto

Verbindet sich die App zum ersten Mal mit unserem Server, registriert sie eine zufällige Nutzer-ID, die dein Handy erzeugt, zusammen mit einem Geheimnis, das dein Handy im sicheren Speicher aufbewahrt. Wir speichern:

- die zufällige Nutzer-ID, die weder dein Name noch deine E-Mail-Adresse ist;
- einen Einweg-Hash (SHA-256) dieses Geheimnisses und den Zeitpunkt der Kontoerstellung;
- Sitzungen, die dein Handy angemeldet halten (wann sie begannen, endeten oder widerrufen wurden), und Hashes der Token, die sie erneuern;
- eine Installations-ID, die dein Handy erzeugt, und deine Plattform (iOS oder Android).

Jede Anfrage an unseren Server enthält außerdem die Version der App.

### 4.2 Anmeldung mit Apple oder Google

Die Anmeldung ist optional. Du kannst dich mit Apple (auf dem iPhone) oder mit Google (auf iPhone und Android) anmelden.

- **Apple.** Die App fragt Apple weder nach einem Namen noch nach einer E-Mail-Adresse. Wir erhalten und speichern die Konto-ID, die Apple der App gibt (ihr „sub“), und den Zeitpunkt der Verknüpfung. Um den Zugriff der App auf deine Apple-ID widerrufen zu können, wenn du dein Konto löschst, speichern wir außerdem das Refresh-Token, das Apple ausstellt, verschlüsselt (AES-256-GCM). Auf dem iPhone fragt das System außerdem etwa einmal pro App-Start bei Apple nach, ob deine Apple-ID die App noch zulässt, damit du abgemeldet wirst, wenn du diese Erlaubnis entzogen hast.
- **Google.** Die Google-Anmeldung gibt der App ein Token, das die ID deines Google-Kontos, deinen Namen und deine E-Mail-Adresse enthält. Unser Server prüft das Token und speichert nur die Konto-ID („sub“) und den Zeitpunkt der Verknüpfung. Deinen Namen und deine E-Mail-Adresse speichern wir nicht.

### 4.3 Synchronisierung deiner Lesedaten (sensible Daten, nur mit deiner Einwilligung)

Meldest du dich an, fragt die App, ob dein Lesen synchronisiert werden soll. Die Synchronisierung ist aus, wenn du sie nicht einschaltest. Wie die App dir sagt: „Diese Daten können deine Überzeugungen zeigen.“ Deshalb verarbeiten wir sie nur mit deiner ausdrücklichen Einwilligung (Art. 9 Abs. 2 Buchst. a DSGVO).

Ist die Synchronisierung an, speichern wir zu deinem Konto:

- die Verse, die du merkst, mit ihrer Übersetzung, und Verse, die du entfernst (als Löschmarkierung, damit deine anderen Handys es erfahren);
- deine Lesetage: für jeden Tag und jedes Handy, wie viele Verse du gelesen hast, wie viele Sekunden lang, ob du dein Tagesziel erreicht hast und ob der Tag eine Pause war;
- die Zeitzone deines Handys, die mit jedem Lesetag gesendet wird. Sie verrät ungefähr, wo du warst;
- die Verse, die du an diesem Tag unter dem kostenlosen Tageslimit geöffnet hast;
- die Übersetzung, die du gewählt hast, und deinen Serienrekord;
- deine Entscheidung zur Synchronisierung: ob sie an ist, welchem Text du zugestimmt hast und wann.

Du kannst die Synchronisierung jederzeit unter **Du → Datenschutz** ausschalten. Dabei wird die Kopie auf unseren Servern sofort gelöscht (Kopien in Backups verschwinden, wenn die Backups ablaufen, siehe Abschnitt 13). Die Daten auf deinem Handy bleiben dort.

### 4.4 Abonnements und Käufe

BibleGuard Premium wird über den App Store und Google Play verkauft. Apple oder Google zieht deine Zahlung ein. Deine Karten- oder Bankdaten sehen wir nie.

Käufe verwaltet unser Dienstleister **RevenueCat**. Die App gibt RevenueCat deine zufällige Nutzer-ID, und die Software von RevenueCat sendet ihm deinen Kaufverlauf mit deiner Sprache und Währung sowie den Store-Beleg oder das Kauf-Token jedes Kaufs, den RevenueCat beim Store prüft. Die App lässt RevenueCat keine Gerätekennungen erfassen. RevenueCat führt für jede Installation, auf der die App läuft, einen Kundendatensatz, auch für Gäste.

Auf unserem Server speichern wir deinen Abo-Status: die Berechtigung, das Produkt, sein Ablaufdatum und wann RevenueCat sie bestätigt hat, damit deine anderen Handys wissen, dass du Premium hast. Wir erhalten außerdem die Benachrichtigungen von RevenueCat über Abo-Ereignisse und verarbeiten jede einmal.

### 4.5 Erinnerungen und Mitteilungen

Erinnerungen werden auf deinem Handy erstellt. Bist du angemeldet, hast die Synchronisierung und die Serienerinnerung eingeschaltet und Mitteilungen erlaubt, kann die App dein Handy auch registrieren, damit unser Server die Serienerinnerung sendet. Sie sendet dann ein Push-Token und deine Erinnerungseinstellungen an unseren Server: Installations-ID, Plattform, Zeitzone, Sprache, Erinnerungszeit, Serienziel, geplante Pausen und das Datum, an dem die Sperre wieder greift.

Für ein Push-Token registriert das Handy die App beim **Apple Push Notification Service** (iPhone) oder bei **Google Firebase Cloud Messaging** (Android). Auf Android erzeugt Firebase eine zufällige Installations-ID und sendet sie mit den Firebase-Kennungen, dem Paket und der Version der App an Google. Eine Erinnerung vom Server enthält nur einen allgemeinen Text.

<!-- REVIEW: per the inventory, server-sent reminders are not switched on yet; until they are, our server keeps no push token and reminders are local only. The text describes the feature as it will run. -->

### 4.6 Bibelübersetzungen laden

Die World English Bible ist in die App eingebaut. Andere Übersetzungen werden von einem Datei-Host geladen, den wir nutzen, **Cloudflare R2**: wenn du eine Übersetzung auswählst und einmal bei einer frischen Installation, wenn die Sprache deines Handys zu einer Übersetzung passt, die nicht eingebaut ist. Jeder Download ist eine einfache Anfrage nach einer Datei. Sie enthält keine Konto-, Geräte- oder Installations-ID und kein Cookie. Wie jeder Webserver sieht der Host deine IP-Adresse und die angeforderte Datei, woran man erkennt, welche Übersetzung (und damit welche Sprache) du angefordert hast.

<!-- REVIEW: Cloudflare R2 request-log retention for the edition host is not recorded in the inventory ("Unknown until the production host is chosen"). The host currently configured is an r2.dev address. -->

### 4.7 Logs, Sicherheitsprotokolle und Fehlerberichte unseres Servers

- **Anfrage-Logs.** Für jede Anfrage protokolliert unser Server deine IP-Adresse, den User-Agent, die Methode und die Route (nie die vollständige URL oder den Inhalt der Anfrage), eine Anfrage-ID und deine Nutzer-ID. Wir nutzen sie, um Ausfälle und Missbrauch nachzuverfolgen.
- **Sicherheitsprotokoll.** Sicherheitsereignisse (zum Beispiel eine Anmeldung, ein verknüpftes Konto oder eine Löschung) mit deiner Nutzer-ID, Sitzungs-ID und der Zeit, um Kontoübernahme oder Missbrauch zu untersuchen.
- **Fehlerberichte des Servers** gehen an **Sentry** in der EU-Region: deine Nutzer-ID, die Anfrage-ID, Methode und Route sowie die Fehlermeldung und der Stack. Keine IP-Adresse, keine Header, Cookies, Inhalte oder Abfragezeichenfolgen.
- **Löschprotokolle** und der Hash einer gelöschten Nutzer-ID, siehe Abschnitt 14.

### 4.8 Wenn du uns schreibst

Schreibst du uns, verarbeiten wir deine E-Mail-Adresse, deine Nachricht und alles, was du beifügst, etwa deine Support-ID, das Handymodell oder die App-Version, um dir zu antworten.

<!-- REVIEW: retention of support e-mails is not set in any source. The text below (section 13) uses a conservative general statement. -->

## 5. Optionale Datenweitergabe

Die App bietet drei optionale Möglichkeiten. Jede ist aus, bis du sie einschaltest, in jedem Land, und die App fragt, bevor einer dieser Dienste startet. Ein Handy, das nie antwortet, sendet nichts. Du kannst jede Auswahl jederzeit unter **Du → Datenschutz → Datenweitergabe** ändern, wo es auch **Alle ausschalten** gibt.

Wie die App sagt: „BibleGuard ist eine Bibel-App, daher können über ‚Nutzungsstatistik‘ oder ‚Werbe-Tracking‘ geteilte Daten auf deinen Glauben hinweisen. Schalte sie nur ein, wenn du zustimmst.“ Keine dieser Möglichkeiten umfasst deine Antworten im Onboarding, was du liest oder merkst oder welche Apps du sperrst.

<!-- REVIEW: the store-answers file says a store build ships these purposes only after a release-build test shows each can be granted and withdrawn independently. Confirm the shipping build offers them before publishing. -->

| Auswahl | Dienst | Was gesendet wird | Was nicht gesendet wird |
| --- | --- | --- | --- |
| **Fehlerberichte** | Sentry (EU-Region) | Ein bereinigter Bericht über einen Fehler in der App: die Fehlerart, die eigenen Code-Stellen der App, App-Version und Build, Plattform sowie die ID und Zeit des Berichts. | Die Fehlermeldung, eine Nutzer-ID, Gerätedetails oder deine IP-Adresse (Sentry wird angewiesen, sie nicht zu speichern). |
| **Nutzungsstatistik** | PostHog, EU-Region | Fünf Ereignisse: App geöffnet, Abo-Bildschirm angesehen, Kauf gestartet, Kaufergebnis (gekauft, abgebrochen, ausstehend, fehlgeschlagen) und Ergebnis der Wiederherstellung; die App- und Systemversion; eine zufällige ID, die die Software von PostHog für diese Installation erzeugt. | Eine Konto-ID, ein Personenprofil, eine Standortabfrage, Bildschirmaufzeichnungen oder von dir geschriebener Text. |
| **Werbe-Tracking** (Installationszuordnung) | AppsFlyer | Dass die App installiert und geöffnet wurde, mit der ID von AppsFlyer für diese Installation, App- und Gerätemetadaten, Netzwerktyp und auf Android der Install Referrer von Google Play. AppsFlyer leitet aus deiner IP-Adresse einen ungefähren Standort ab. Auf dem iPhone, nur wenn du auch bei Apples Tracking-Abfrage auf „Erlauben“ tippst: die Werbe-ID (IDFA) und die Hersteller-ID (IDFV). | Auf Android keine Werbe-ID, Android-ID oder SIM-Angaben. Die App sendet keine Käufe, Konto-ID oder Lesedaten an AppsFlyer. |

Jeder Dienst sieht außerdem die IP-Adresse deines Handys, wie bei jeder Internetanfrage.

**Tracking und RevenueCat.** Solange Werbe-Tracking an ist, gibt die App RevenueCat die Installations-ID von AppsFlyer, damit Ereignisse zu Testphase und Abo der Installation zugeordnet werden können. Wo diese Verbindung in RevenueCat eingeschaltet ist, kann RevenueCat diese Ereignisse zusammen mit dieser ID und deiner zufälligen Nutzer-ID an AppsFlyer senden. Schaltest du Werbe-Tracking aus, wird die ID gelöscht.

<!-- REVIEW: per the inventory, the RevenueCat-to-AppsFlyer integration stays off until a device test passes, and whether AppsFlyer passes attribution data to ad networks is an open point for the owner. Disclosed here as the more complete statement. -->

**Install-Berichte von Apple.** Bei Installationen, die von einer Anzeige kamen, sendet Apple selbst AppsFlyer Kopien seiner Install-Postbacks (SKAdNetwork und AdAttributionKit). Sie werden von iOS gesendet, nicht von der App, enthalten keine Kennung von dir oder deinem Handy und werden von deinen Einstellungen in der App nicht beeinflusst.

**Eine Auswahl ausschalten.** Der Dienst hört auf. Bei Nutzungsstatistik und Werbe-Tracking bittet die App außerdem unseren Server, PostHog oder AppsFlyer zu veranlassen, zu löschen, was sie unter der verwendeten ID erhalten haben. Die Anbieter schließen die Löschung in eigener Zeit ab, und Daten, die schon in Berichte eingeflossen sind, lassen sich nicht zurückholen. Du kannst uns auch per E-Mail darum bitten. Der Bildschirm Datenweitergabe listet deine IDs mit einer Schaltfläche „Teilen“, damit wir sie finden.

## 6. Zwecke und Rechtsgrundlagen

| Zweck | Daten | Rechtsgrundlage (DSGVO) |
| --- | --- | --- |
| Dein Konto betreiben, dich angemeldet halten, Anmeldung mit Apple oder Google | Abschnitte 4.1, 4.2 | Erfüllung unseres Vertrags mit dir (Art. 6 Abs. 1 Buchst. b) |
| Deinen Leseverlauf zwischen Handys synchronisieren | Abschnitt 4.3 | Deine ausdrückliche Einwilligung (Art. 9 Abs. 2 Buchst. a und Art. 6 Abs. 1 Buchst. a) |
| Premium verkaufen und wiederherstellen, deinen Abo-Status anzeigen | Abschnitt 4.4 | Vertrag (Art. 6 Abs. 1 Buchst. b) |
| Serienerinnerungen vom Server | Abschnitt 4.5 | Vertrag (Art. 6 Abs. 1 Buchst. b), nur solange deine Einwilligung zur Synchronisierung gilt |
| Die von dir gewählte Übersetzung liefern | Abschnitt 4.6 | Vertrag (Art. 6 Abs. 1 Buchst. b) |
| Sicherheitsprotokoll, Anfrage-Logs, Fehlerberichte des Servers | Abschnitt 4.7 | Unser berechtigtes Interesse, den Dienst sicher und funktionsfähig zu halten (Art. 6 Abs. 1 Buchst. f) |
| Verhindern, dass eine gelöschte Nutzer-ID erneut vergeben wird | Abschnitt 14 | Berechtigtes Interesse (Art. 6 Abs. 1 Buchst. f) |
| Festhalten, dass eine Kontolöschung durchgeführt wurde | Abschnitt 14 | Rechtliche Verpflichtung, deine Anfrage zu bearbeiten und zu dokumentieren (Art. 6 Abs. 1 Buchst. c, Art. 12 Abs. 3) |
| Deine Nachrichten beantworten | Abschnitt 4.8 | Vertrag oder unser berechtigtes Interesse, dir zu antworten (Art. 6 Abs. 1 Buchst. b oder f) |
| Fehlerberichte, Nutzungsstatistik, Tracking | Abschnitt 5 | Deine Einwilligung (Art. 6 Abs. 1 Buchst. a); weil Daten aus einer Bibel-App auf deinen Glauben hindeuten können, holen wir sie als ausdrückliche Einwilligung ein (Art. 9 Abs. 2 Buchst. a) |

Du kannst eine Einwilligung jederzeit widerrufen, so einfach, wie du sie erteilt hast. Der Widerruf berührt nicht die Verarbeitung, die vorher stattgefunden hat.

<!-- REVIEW: legal bases follow decision T7 and the inventory; needs the customer's legal review, including whether the Art. 9(2)(a) framing for usage statistics and tracking is the chosen position (store-answers "Open" item) and the basis for Apple's install postbacks, which the inventory leaves unsettled. -->

## 7. Wer Daten erhält

Wir verkaufen deine personenbezogenen Daten nicht. Wir teilen sie nur mit den folgenden Anbietern, die in unserem Auftrag handeln (Auftragsverarbeiter), sofern nichts anderes steht.

| Empfänger | Rolle | Was sie erhalten | Ort |
| --- | --- | --- | --- |
| Render | Hosting unseres Servers, Workers und der Datenbank | Alles aus den Abschnitten 4.1 bis 4.5 und 4.7, was auf unserem Server gespeichert wird | Frankfurt, Deutschland (EU) |
| RevenueCat | Abo-Verwaltung | Deine zufällige Nutzer-ID, Kaufverlauf und Store-Belege; deine AppsFlyer-ID, solange Werbe-Tracking an ist | Vereinigte Staaten |
| Sentry | Fehlerberichte (Server, und die App, wenn du sie erlaubst) | Abschnitt 4.7 und Abschnitt 5 | EU-Region |
| PostHog | Nutzungsstatistik, nur wenn du sie erlaubst | Abschnitt 5 | EU-Region |
| AppsFlyer | Installationszuordnung, nur wenn du Werbe-Tracking erlaubst | Abschnitt 5 | Möglicherweise außerhalb des EWR <!-- REVIEW: AppsFlyer data location not recorded in the sources --> |
| Cloudflare (R2) | Datei-Host für Bibelübersetzungen | Deine IP-Adresse und die angeforderte Datei (Abschnitt 4.6) | Möglicherweise außerhalb des EWR <!-- REVIEW: R2 bucket location not recorded --> |
| Google (Firebase Cloud Messaging) | Zustellung von Push-Mitteilungen auf Android | Firebase-Installations-ID, App-Kennungen, Push-Token, Erinnerungstext | Möglicherweise außerhalb des EWR |
| Apple (Push Notification Service) | Zustellung von Push-Mitteilungen auf dem iPhone | Geräte-Token, Erinnerungstext | Möglicherweise außerhalb des EWR |
| Apple und Google als Stores und Anmeldeanbieter | Eigenständig Verantwortliche | Deine Käufe, deine Apple-ID oder dein Google-Konto und deine Anmeldung, nach ihren eigenen Datenschutzerklärungen | Nach ihren eigenen Bedingungen |

Wir können Daten außerdem offenlegen, wenn das Gesetz es verlangt, zum Beispiel gegenüber einem Gericht oder einer Behörde mit gültiger Anordnung.

## 8. Übermittlungen in Drittländer

Unser Server und unsere Datenbank werden in der EU gehostet (Frankfurt), und Sentry und PostHog erhalten Daten in ihren EU-Regionen. Einige Anbieter, etwa RevenueCat, Cloudflare, AppsFlyer, Apple und Google, können Daten außerhalb des Europäischen Wirtschaftsraums verarbeiten, auch in den Vereinigten Staaten. Wo sie das tun, stützen wir uns auf die Angemessenheitsbeschlüsse der Europäischen Kommission (einschließlich des EU-U.S. Data Privacy Framework für zertifizierte Unternehmen) oder auf die von der Kommission genehmigten Standardvertragsklauseln. Du kannst bei uns eine Kopie der jeweiligen Garantien anfordern.

<!-- REVIEW: confirm, per provider, which mechanism applies (DPF certification or SCCs in its DPA) and that a DPA is signed with each processor. Not recorded in the sources. -->

## 9. Berechtigungen auf dem Handy

| Berechtigung | Plattform | Warum |
| --- | --- | --- |
| Bildschirmzeit (Family Controls) | iPhone | Um die Apps zu pausieren, die du wählst. Apple verbirgt vor der App, welche Apps du gewählt hast. |
| Nutzungsdatenzugriff | Android | Um auf dem Handy zu sehen, welche App offen ist und wie lange du jede App heute genutzt hast. |
| Über anderen Apps einblenden | Android | Um deine Verse über einer pausierten App zu zeigen. |
| Im Hintergrund laufen (Akku) | Android | Damit die Sperren weiter funktionieren. Ein Hintergrunddienst achtet auf pausierte Apps, während dein Bildschirm an ist. |
| Mitteilungen | Beide | Erinnerungen und Hinweise zum Entsperren. Optional. |
| Tracking (App Tracking Transparency) | iPhone | Wird nur abgefragt, wenn du Werbe-Tracking einschaltest. |

Die App fragt nicht nach deinen Kontakten, deinem Standort oder deinen Fotos.

## 10. Automatisierte Entscheidungen

Wir treffen keine Entscheidungen über dich, die allein auf einer automatisierten Verarbeitung beruhen und rechtliche oder ähnlich erhebliche Wirkung haben.

## 11. Kinder

BibleGuard richtet sich an Menschen ab 13 Jahren. Wir erheben nicht wissentlich personenbezogene Daten von Kindern unter 13. Glaubst du, dass ein Kind unter 13 uns Daten gegeben hat, schreib uns, dann löschen wir sie.

Bist du unter 16 oder unter dem Alter der digitalen Einwilligung in deinem Land, frag bitte einen Elternteil oder Erziehungsberechtigten, bevor du die Synchronisierung oder eine optionale Datenweitergabe einschaltest.

<!-- REVIEW: age 13+ is decided (T7). Poland and several EU countries set 16 as the age for consent to online services (Art. 8 GDPR); confirm how consent-based features should be described for 13–15-year-olds. -->

## 12. Sicherheit

- Der gesamte Datenverkehr zwischen der App und unserem Server nutzt HTTPS.
- Das Geheimnis deines Handys und die Sitzungs-Token liegen in der iOS-Keychain oder im Android Keystore.
- Unser Server speichert nur Hashes von Geheimnissen und Token sowie das Apple-Refresh-Token verschlüsselt.
- Inhalte von Anfragen, Token und Geheimnisse werden nie in Logs geschrieben.
- Der Zugriff auf die Server und die Dashboards der Anbieter ist auf die Personen beschränkt, die den Dienst betreiben.

Kein System ist vollkommen sicher. Gefährdet eine Datenpanne deine Rechte, informieren wir dich und die Aufsichtsbehörde, wie das Gesetz es verlangt.

## 13. Wie lange wir Daten aufbewahren

| Daten | Aufbewahrung |
| --- | --- |
| Konto (zufällige Nutzer-ID, Geheimnis-Hash), ID des verknüpften Apple- oder Google-Kontos, Abo-Status | Solange dein Konto besteht |
| Synchronisierte Lesedaten (gemerkte Verse, Lesetage, Einstellungen) | Bis du die Synchronisierung ausschaltest oder dein Konto löschst |
| Unter dem kostenlosen Tageslimit geöffnete Verse (synchronisiert) | 32 bis 33 Tage; sofort gelöscht, wenn du die Synchronisierung ausschaltest |
| Löschmarkierungen gemerkter Verse | Bis du die Synchronisierung ausschaltest oder dein Konto löschst, höchstens 400 Tage |
| Sitzungen | Bis 30 Tage nach Ende oder Widerruf der Sitzung |
| Verwendete Erneuerungs-Token (gehasht) | 60 Tage nach ihrer Erstellung |
| Registrierung von Installation und Push-Token | Installation: solange das Konto besteht. Push-Token: bis du dich abmeldest, die Erinnerung oder die Synchronisierung ausschaltest oder die Sitzung endet |
| Protokoll jeder gesendeten Server-Erinnerung | 8 Tage |
| Sicherheitsprotokoll | 1 Jahr, auch nachdem ein Konto gelöscht wurde |
| Anfrage- und Job-Logs (Render) | 7 Tage |
| Fehlerberichte (Sentry) | 30 Tage |
| Nutzungsstatistik (PostHog) | Bis zu 1 Jahr, sofern nicht auf Anfrage früher gelöscht |
| Tracking-Daten (AppsFlyer) | Wie in unserem AppsFlyer-Konto eingestellt, sofern nicht auf Anfrage gelöscht |
| Kundendatensatz bei RevenueCat | Bis dein Konto gelöscht wird |
| Abo-Ereignisse von RevenueCat | Einzelheiten bis zur Verarbeitung; der Datensatz ohne deine Nutzer-ID 90 Tage |
| Datenbank-Backups | Bis zu 3 Tage |
| Support-E-Mails | Solange nötig, um deine Anfrage zu bearbeiten, danach gelöscht, außer wir brauchen sie, um zu zeigen, wie wir sie bearbeitet haben |

Meldest du dich nie an und nutzt die App nicht mehr, behält unser Server den Datensatz deiner zufälligen Nutzer-ID, aber nicht die Registrierung deines Handys, die etwa 90 Tage nach der letzten Nutzung der App entfernt wird. Die Löschung deines Kontos (Abschnitt 14) entfernt ihn.

<!-- REVIEW: Render log retention (7 days) and backup window (3 days) assume the Hobby plan; the plan in the Render account was not verified (T10). Sentry 30 days assumes the Developer plan; PostHog "1 year" is the organisation setting checked on 22.11 (T10). AppsFlyer retention and support e-mail retention are not recorded in any source. -->

## 14. Dein Konto löschen

Du kannst dein Konto jederzeit in der App löschen: **Du → Konto → Konto löschen**. Die vollständigen Schritte und die Möglichkeit per E-Mail stehen auf der Seite [Konto löschen]({{base}}/delete-account).

Die Löschung entfernt dein Konto und, in einem Schritt, deine Sitzungen, das verknüpfte Apple- oder Google-Konto, die synchronisierten Lesedaten, Installationen und den Abo-Status auf unserem Server. Ab einigen Minuten später löschen wir deinen Kundendatensatz bei RevenueCat und widerrufen den Zugriff der App auf deine Apple-ID. Das Löschen des Kontos schaltet außerdem die optionale Datenweitergabe auf dem Handy aus und bittet PostHog und AppsFlyer, zu löschen, was sie erhalten haben.

Einige Datensätze bleiben für begrenzte Zeit: das Sicherheitsprotokoll (1 Jahr), ein Protokoll, dass die Löschung durchgeführt wurde (1 Jahr nach ihrem Abschluss), kurzlebige Hintergrundaufgaben (bis zu 14 Tage), Logs und Backups bis zu ihrem Ablauf sowie ein Einweg-Hash deiner gelöschten Nutzer-ID, der aufbewahrt wird, damit niemand sonst diese ID je übernehmen kann. Der Hash lässt sich nicht mit dir verknüpfen.

Das Löschen deines Kontos kündigt kein Abonnement. Kündige es zuerst im App Store oder bei Google Play (siehe [Support]({{base}}/support)).

## 15. Deine Rechte

Nach der DSGVO hast du das Recht auf:

- **Auskunft** über deine Daten und eine Kopie;
- **Berichtigung** unrichtiger Daten;
- **Löschung** deiner Daten;
- **Einschränkung** der Verarbeitung;
- **Datenübertragbarkeit** für Daten, die du uns aufgrund eines Vertrags oder einer Einwilligung gegeben hast;
- **Widerspruch** gegen eine Verarbeitung, die auf unserem berechtigten Interesse beruht;
- **Widerruf der Einwilligung** jederzeit, in der App oder indem du uns schreibst;
- **Beschwerde** bei einer Aufsichtsbehörde (Abschnitt 17).

Um ein Recht auszuüben, schreib an [{{email}}](mailto:{{email}}) mit dem Betreff „Privacy“. Da wir deinen Namen und deine E-Mail-Adresse nicht kennen, gib bitte deine **Support-ID** an (siehe [Support]({{base}}/support)), damit wir dein Konto finden. Wir bitten dich eventuell um weitere Nachweise, dass das Konto dir gehört, etwa die Bestellnummer eines Kaufs. Wir antworten innerhalb eines Monats. Ist eine Anfrage komplex, können wir die Frist um zwei weitere Monate verlängern und sagen dir, warum. <!-- REVIEW: contact e-mail pending -->

<!-- REVIEW: the internal support procedure (support-data-requests.md) currently sends no copy of account data until the app offers one, and binds a person to an account only by a store order ID plus a reply from the Apple or Google account's e-mail. The one-month answer is the GDPR Art. 12(3) duty; align the procedure or this text before publishing. -->

## 16. Änderungen dieses Hinweises

Wir können diesen Hinweis aktualisieren, wenn sich die App oder das Recht ändert. Das Datum oben zeigt die jüngste Fassung. Ist eine Änderung für dich wichtig, zum Beispiel eine neue Art von Daten oder ein neuer Empfänger, sagen wir es dir in der App, bevor sie wirksam wird, und fragen erneut nach deiner Einwilligung, wo das Gesetz es verlangt.

## 17. Kontakt und Beschwerden

Schreib an [{{email}}](mailto:{{email}}) (Betreff „Privacy“) oder per Post an Oleksandr Yashchuk, ul. Na Zjeździe 11/5, 30-527 Kraków, Poland. <!-- REVIEW: contact e-mail pending -->

Du kannst dich auch bei der polnischen Aufsichtsbehörde beschweren, dem Präsidenten des Amtes für den Schutz personenbezogener Daten (Prezes Urzędu Ochrony Danych Osobowych, UODO), ul. Stawki 2, 00-193 Warszawa, [uodo.gov.pl](https://uodo.gov.pl), oder bei der Behörde in dem EU-Land, in dem du lebst oder arbeitest.

<!-- REVIEW: UODO street address (ul. Stawki 2, 00-193 Warszawa) is general knowledge, not from the brief; verify or remove. -->

Siehe auch: [Nutzungsbedingungen]({{base}}/terms) · [Support]({{base}}/support) · [Konto löschen]({{base}}/delete-account)
