---
title: "BibleGuard-Konto löschen"
description: "So löschst du dein BibleGuard-Konto und deine Daten in der App oder per E-Mail: was gelöscht wird, was aufbewahrt wird und wie lange."
updated: 2026-12-09
draft: true
---

Diese Seite erklärt, wie du dein Konto in **BibleGuard** löschst, der Bibellese-App mit Pausenfunktion für Apps, herausgegeben von **Oleksandr Yashchuk, Einzelunternehmer** (Kraków, Polen), und was mit deinen Daten passiert.

Du kannst dein Konto auf zwei Wegen löschen: in der App, was sofort wirkt, oder per E-Mail.

## 1. Bevor du beginnst: Kündige dein Abonnement

**Das Löschen deines Kontos kündigt BibleGuard Premium nicht.** Abonnements werden von Apple oder Google abgerechnet. Verlängert sich deines, kündige es zuerst:

- iPhone: [Abonnement bei Apple kündigen](https://support.apple.com/en-us/118428)
- Android: [Abo bei Google Play kündigen, pausieren oder ändern](https://support.google.com/googleplay/answer/7018481)

Auch das Deinstallieren der App kündigt kein Abonnement und löscht dein Konto nicht.

## 2. Konto in der App löschen

1. Öffne BibleGuard und geh zum Tab **Du**.
2. Scrolle nach unten zum Bereich **Konto** und tippe auf **Konto löschen**.
3. Lies den Hinweis und tippe zur Bestätigung auf **Konto löschen**. Hast du Premium, bietet dir der Dialog auch **Abonnement verwalten** an, damit du die Abrechnung zuerst beenden kannst.

Dein Konto wird sofort gelöscht, und die App fängt von vorn an. Sagt die App **„Konto ließ sich nicht löschen“**, prüfe deine Verbindung und versuche es erneut. Es wurde nichts gelöscht. Sagt sie **„Löschung nicht bestätigt“**, zeigt sie deine Support-ID an: Schick sie uns, dann prüfen wir die Löschung und schließen sie ab.

Das funktioniert, ob du angemeldet bist oder BibleGuard als Gast nutzt.

## 3. Konto per E-Mail löschen

Hast du die App nicht mehr, kannst du uns per E-Mail darum bitten.

1. Such in der App, wenn du noch kannst, deine **Support-ID**: Öffne den Tab **Du**, scrolle ganz nach unten und tippe auf die Zeile mit dem Namen und der Version der App. Das Teilen-Menü deines Handys öffnet sich mit der ID.
2. Schreib eine E-Mail an **[{{email}}](mailto:{{email}})** mit dem Betreff **„Delete account“**. Gib deine Support-ID an und sag uns, ob du ein iPhone oder Android genutzt hast. <!-- REVIEW: contact e-mail pending -->
3. Wir kennen weder deinen Namen noch deine E-Mail-Adresse. Deshalb bitten wir dich eventuell um einen Nachweis, dass das Konto dir gehört, zum Beispiel die Bestellnummer von deinem App-Store- oder Google-Play-Beleg oder eine Antwort von der E-Mail-Adresse des Apple- oder Google-Kontos, mit dem du angemeldet warst.
4. Wir bestätigen dir per E-Mail, sobald das Konto gelöscht ist.

Wir erledigen Löschanfragen per E-Mail **innerhalb von 30 Tagen, meist innerhalb weniger Tage**. Jede E-Mail beantworten wir innerhalb von 2 Werktagen.

<!-- REVIEW: decision T9 says e-mail deletion needs the Support ID and confirmation from the same address; the internal support procedure (support-data-requests.md) requires both a matching store order ID and a reply from the Apple/Google account's e-mail, and says a person with no purchase cannot be verified by e-mail. The text names both as examples; align the procedure and this page. -->

## 4. Was gelöscht wird

Wird dein Konto gelöscht, wird Folgendes auf einmal von unseren Servern gelöscht:

- dein Konto: die zufällige Nutzer-ID und der Hash des Geheimnisses deines Handys;
- deine Sitzungen und Anmelde-Token;
- die ID deines verknüpften Apple- oder Google-Kontos;
- deine synchronisierten Lesedaten: gemerkte Verse, Lesetage, unter dem kostenlosen Tageslimit geöffnete Verse, deine Übersetzungswahl und dein Serienrekord sowie deine Entscheidung zur Synchronisierung;
- deine registrierten Handys und Push-Token sowie das Protokoll gesendeter Erinnerungen;
- dein Abo-Status.

Danach, ab einigen Minuten später:

- dein Kundendatensatz bei **RevenueCat**, unserem Anbieter für Abonnements, wird gelöscht (automatisch so lange wiederholt, bis es klappt);
- hast du dich mit Apple angemeldet, wird der Zugriff der App auf deine Apple-ID widerrufen;
- die optionale Datenweitergabe wird auf deinem Handy ausgeschaltet, und wir bitten **PostHog** und **AppsFlyer**, zu löschen, was sie von dieser App unter den IDs deines Handys erhalten haben (nur, wenn du Nutzungsstatistik oder Werbe-Tracking eingeschaltet hattest). PostHog schließt die Löschung in etwa zwei Wochen ab und behält Backups etwa zwei Wochen länger. AppsFlyer arbeitet nach eigenem Zeitplan.

Auf dem Handy, von dem aus du gelöscht hast, löscht die App deine gemerkten Verse, deinen Leseverlauf, deine Serie und deine Einstellungen und fängt neu als Gast an.

## 5. Was aufbewahrt wird und wie lange

| Was | Warum | Wie lange |
| --- | --- | --- |
| Einträge im Sicherheitsprotokoll (deine Nutzer-ID, Sitzungs-ID, Art und Zeitpunkt von Sicherheitsereignissen) | Um Kontoübernahme oder Missbrauch zu untersuchen | 1 Jahr ab dem Ereignis |
| Protokoll der Löschung (deine Nutzer-ID, wann sie angefragt und abgeschlossen wurde) | Um die Löschung abzuschließen und nachzuweisen | 1 Jahr nach Abschluss der Löschung |
| Ein Einweg-Hash deiner gelöschten Nutzer-ID, sonst nichts | Damit niemand sonst diese ID je übernehmen kann | Dauerhaft, er lässt sich nicht mit dir verknüpfen |
| Hintergrundaufgaben, die die Löschung ausführen | Um die obigen Schritte abzuschließen | Bis zu 14 Tage |
| Das verschlüsselte Apple-Anmelde-Token | Um den Zugriff der App auf deine Apple-ID zu widerrufen | Bis Apple den Widerruf bestätigt, dann 1 Tag |
| Server-Logs (IP-Adresse, User-Agent, Nutzer-ID) | Logs werden nach dem Schreiben nicht bearbeitet | Bis sie ablaufen, 7 Tage |
| Fehlerberichte (Sentry) | Bereits gesendete Berichte | Bis sie ablaufen, 30 Tage |
| Datenbank-Backups | Backups lassen sich nicht bearbeiten | Bis sie ablaufen, bis zu 3 Tage |
| Protokolle von Abo-Ereignissen von RevenueCat | Bereits verarbeitet, sie enthalten deine Nutzer-ID nicht mehr | 90 Tage |

Apple und Google führen eigene Aufzeichnungen über deine Käufe und deine Apple-ID oder dein Google-Konto, nach ihren eigenen Bedingungen. Das Löschen deines BibleGuard-Kontos löscht sie nicht.

<!-- REVIEW: log (7 days) and backup (up to 3 days) periods assume the Render Hobby plan and Sentry 30 days the Developer plan; the Render plan was not verified (T10). Re-check after the production plans are fixed. -->

## 6. Daten, die nur auf deinem Handy sind

Manche Daten verlassen dein Handy nie, deshalb können wir sie nicht für dich löschen: zum Beispiel die Apps, die du pausieren wolltest, deine Bildschirmzeit- oder App-Nutzungsdaten, deine Sperreinstellungen und die Bibelübersetzungen, die du geladen hast. Sie verschwinden, wenn du **die App deinstallierst**.

- Auf dem iPhone kann eine Kopie der App-Daten in der eigenen Sicherung deines Handys liegen (zum Beispiel im iCloud-Backup). Sie wird entfernt, wenn du diese Backups löschst.
- Auf einem anderen Handy, das noch im gelöschten Konto angemeldet ist, bleiben die Daten auf diesem Handy und werden nicht mehr synchronisiert. Deinstalliere die App auch dort, wenn du sie loswerden willst.

## 7. Nur einen Teil deiner Daten entfernen?

Du musst dein Konto nicht löschen, um einzelne Daten zu entfernen:

- **Synchronisierte Lesedaten:** Schalte die Synchronisierung unter **Du → Datenschutz** aus. Dabei wird die Kopie auf unseren Servern gelöscht, und deine Daten bleiben auf deinem Handy.
- **Optionale Datenweitergabe:** Schalte Fehlerberichte, Nutzungsstatistik oder Werbe-Tracking unter **Du → Datenschutz → Datenweitergabe** aus. Schaltest du Nutzungsstatistik oder Werbe-Tracking aus, werden PostHog oder AppsFlyer außerdem gebeten, zu löschen, was sie erhalten haben. Du kannst uns auch schreiben, mit den IDs, die auf diesem Bildschirm stehen.

## 8. Fragen

Schreib an [{{email}}](mailto:{{email}}). Bist du mit unserer Antwort nicht zufrieden, kannst du dich bei der polnischen Datenschutzbehörde beschweren (UODO, [uodo.gov.pl](https://uodo.gov.pl)) oder bei der Behörde in deinem EU-Land. <!-- REVIEW: contact e-mail pending -->

Siehe auch: [Datenschutzhinweis]({{base}}/privacy) · [Support]({{base}}/support) · [Nutzungsbedingungen]({{base}}/terms)
