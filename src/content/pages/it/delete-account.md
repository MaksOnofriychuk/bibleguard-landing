---
title: "Elimina il tuo account BibleGuard"
description: "Come eliminare il tuo account BibleGuard e i tuoi dati, nell’app o via e-mail: cosa viene eliminato, cosa viene conservato e per quanto tempo."
updated: 2026-12-09
draft: true
---

Questa pagina spiega come eliminare il tuo account in **BibleGuard**, l’app per leggere la Bibbia e sospendere le app, pubblicata da **Oleksandr Yashchuk, ditta individuale** (Kraków, Polonia), e cosa succede ai tuoi dati.

Puoi eliminare il tuo account in due modi: nell’app, con effetto immediato, oppure via e-mail.

## 1. Prima di iniziare: disdici l’abbonamento

**Eliminare il tuo account non disdice BibleGuard Premium.** Gli abbonamenti sono fatturati da Apple o Google, quindi se il tuo si rinnova, disdicilo prima:

- iPhone: [Annulla un abbonamento da Apple](https://support.apple.com/en-us/118428)
- Android: [Annulla, sospendi o modifica un abbonamento su Google Play](https://support.google.com/googleplay/answer/7018481)

Nemmeno disinstallare l’app disdice un abbonamento, e non elimina il tuo account.

## 2. Elimina il tuo account nell’app

1. Apri BibleGuard e vai alla scheda **Tu**.
2. Scorri fino alla sezione **Account** e tocca **Elimina account**.
3. Leggi il messaggio e tocca **Elimina account** per confermare. Se hai Premium, la finestra offre anche **Gestisci abbonamento**, così puoi prima disdire gli addebiti.

Il tuo account viene eliminato subito e l’app riparte da zero. Se l’app dice **«Account non eliminato»**, controlla la connessione e riprova: non è stato cancellato nulla. Se dice **«Eliminazione non confermata»**, mostra il tuo ID assistenza: inviacelo e controlleremo e completeremo l’eliminazione.

Funziona sia se hai effettuato l’accesso sia se usi BibleGuard come ospite.

## 3. Elimina il tuo account via e-mail

Se non hai più l’app, puoi chiederlo a noi via e-mail.

1. Nell’app, se ancora puoi, trova il tuo **ID assistenza**: apri la scheda **Tu**, scorri fino in fondo e tocca la riga con il nome e la versione dell’app. Si apre il foglio di condivisione del telefono con l’ID.
2. Scrivi a **[{{email}}](mailto:{{email}})** con oggetto **«Elimina account»**. Includi il tuo ID assistenza e dicci se usavi iPhone o Android. <!-- REVIEW: contact e-mail pending -->
3. Non conosciamo il tuo nome né il tuo indirizzo e-mail, quindi potremmo chiederti una prova che l’account sia tuo, per esempio il numero d’ordine della ricevuta di App Store o Google Play, oppure una risposta dall’indirizzo e-mail dell’account Apple o Google con cui hai effettuato l’accesso.
4. Ti confermiamo via e-mail quando l’account è stato eliminato.

Completiamo le richieste di eliminazione via e-mail **entro 30 giorni, di solito in pochi giorni**. Rispondiamo a ogni e-mail entro 2 giorni lavorativi.

<!-- REVIEW: decision T9 says e-mail deletion needs the Support ID and confirmation from the same address; the internal support procedure (support-data-requests.md) requires both a matching store order ID and a reply from the Apple/Google account's e-mail, and says a person with no purchase cannot be verified by e-mail. The text names both as examples; align the procedure and this page. -->

## 4. Cosa viene eliminato

Quando il tuo account viene eliminato, quanto segue viene cancellato subito dai nostri server, in un solo passaggio:

- il tuo account: il suo ID utente casuale e l’hash del segreto del tuo telefono;
- le tue sessioni e i token di accesso;
- l’ID del tuo account Apple o Google collegato;
- i tuoi dati di lettura sincronizzati: versetti salvati, giorni di lettura, versetti aperti entro il limite giornaliero gratuito, la tua scelta di traduzione e la serie migliore, e la tua scelta sulla sincronizzazione;
- i tuoi telefoni registrati e i token push, e il registro dei promemoria inviati;
- lo stato del tuo abbonamento.

Poi, a partire da qualche minuto dopo:

- il tuo record cliente presso **RevenueCat**, il nostro fornitore di abbonamenti, viene eliminato (con tentativi automatici finché non riesce);
- se hai effettuato l’accesso con Apple, l’accesso dell’app al tuo ID Apple viene revocato;
- la condivisione facoltativa dei dati viene disattivata sul tuo telefono e chiediamo a **PostHog** e **AppsFlyer** di eliminare ciò che hanno ricevuto da questa app con gli ID usati dal tuo telefono (solo se avevi attivato Statistiche di utilizzo o Tracciamento). PostHog completa l’eliminazione in circa due settimane e conserva i backup per altre due settimane circa; AppsFlyer procede con i suoi tempi.

Sul telefono da cui elimini, l’app cancella i tuoi versetti salvati, la cronologia di lettura, la serie e le impostazioni, e riparte da zero come nuovo ospite.

## 5. Cosa viene conservato, e per quanto tempo

| Cosa | Perché | Per quanto tempo |
| --- | --- | --- |
| Voci del registro di sicurezza (il tuo ID utente, l’ID sessione, il tipo e l’ora degli eventi di sicurezza) | Per indagare su furti di account o abusi | 1 anno dall’evento |
| Registro dell’eliminazione (il tuo ID utente, quando è stata richiesta e completata) | Per completare e dimostrare l’eliminazione | 1 anno dopo il completamento dell’eliminazione |
| Un hash unidirezionale del tuo ID utente eliminato, e nient’altro | Perché nessun altro possa mai prendere quell’ID | Per sempre; non può essere ricollegato a te |
| Processi in background che eseguono l’eliminazione | Per completare i passaggi sopra | Fino a 14 giorni |
| Il token di accesso con Apple, cifrato | Per revocare l’accesso dell’app al tuo ID Apple | Finché Apple non conferma la revoca, poi 1 giorno |
| Log del server (indirizzo IP, user agent, ID utente) | I log non vengono modificati dopo la scrittura | Finché non scadono, 7 giorni |
| Segnalazioni di errori (Sentry) | Segnalazioni già inviate | Finché non scadono, 30 giorni |
| Backup del database | I backup non si possono modificare | Finché non scadono, fino a 3 giorni |
| Registri degli eventi di abbonamento di RevenueCat | Già elaborati; non contengono più il tuo ID utente | 90 giorni |

Apple e Google conservano i propri registri dei tuoi acquisti e del tuo ID Apple o account Google secondo i loro termini. Eliminare il tuo account BibleGuard non li elimina.

<!-- REVIEW: log (7 days) and backup (up to 3 days) periods assume the Render Hobby plan and Sentry 30 days the Developer plan; the Render plan was not verified (T10). Re-check after the production plans are fixed. -->

## 6. Dati che si trovano solo sul tuo telefono

Alcuni dati non lasciano mai il tuo telefono, quindi non possiamo eliminarli per te: per esempio le app che hai scelto di sospendere, i tuoi dati di Tempo di utilizzo o di uso delle app, le impostazioni di blocco e le traduzioni della Bibbia che hai scaricato. Spariscono quando **disinstalli l’app**.

- Su iPhone, una copia dei dati dell’app può trovarsi nel backup del telefono (per esempio il backup di iCloud). Viene rimossa quando elimini quei backup.
- Su un altro telefono che ha ancora l’accesso all’account eliminato, i dati restano su quel telefono e smettono di sincronizzarsi. Disinstalla l’app anche lì se vuoi rimuoverli.

## 7. Solo una parte dei tuoi dati?

Non devi eliminare il tuo account per rimuovere una parte dei dati:

- **Dati di lettura sincronizzati:** disattiva la sincronizzazione in **Tu → Privacy**. Così si elimina la copia sui nostri server; i tuoi dati restano sul telefono.
- **Condivisione facoltativa dei dati:** disattiva Segnalazioni di errori, Statistiche di utilizzo o Tracciamento in **Tu → Privacy → Condivisione**. Disattivando Statistiche di utilizzo o Tracciamento si chiede anche a PostHog o AppsFlyer di eliminare ciò che hanno ricevuto; puoi anche scriverci, con gli ID mostrati in quella schermata.

## 8. Domande

Scrivi a [{{email}}](mailto:{{email}}). Se la nostra risposta non ti soddisfa, puoi presentare un reclamo all’autorità polacca per la protezione dei dati (UODO, [uodo.gov.pl](https://uodo.gov.pl)) o all’autorità del tuo paese dell’UE. <!-- REVIEW: contact e-mail pending -->

Vedi anche: [Informativa sulla privacy]({{base}}/privacy) · [Assistenza]({{base}}/support) · [Termini d’uso]({{base}}/terms)
