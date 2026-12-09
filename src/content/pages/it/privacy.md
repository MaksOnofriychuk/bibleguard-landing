---
title: "Informativa sulla privacy"
description: "Cosa conserva su di te l’app BibleGuard, cosa resta sul tuo telefono, chi altro riceve dati, per quanto tempo e come esercitare i tuoi diritti."
updated: 2026-12-09
draft: true
---

Questa informativa spiega quali dati personali trattano l’app BibleGuard e i suoi server, perché, chi li riceve, per quanto tempo sono conservati e quali diritti hai. Riguarda l’app BibleGuard per iPhone e Android e le pagine di assistenza ed eliminazione di questo sito.

In breve:

- **Gran parte di ciò che BibleGuard sa non lascia mai il tuo telefono.** Le app che scegli di sospendere, i tuoi dati di Tempo di utilizzo o di uso delle app, le tue risposte all’introduzione e il punto in cui sei arrivato a leggere restano sul dispositivo.
- **Non ti chiediamo il nome né l’indirizzo e-mail** per creare un account.
- **La tua cronologia di lettura arriva ai nostri server solo se accedi e attivi la sincronizzazione.** Te lo chiediamo prima, perché in un’app della Bibbia può mostrare la tua fede.
- **Segnalazioni di errori, statistiche di utilizzo e tracciamento sono facoltativi.** Ciascuno è disattivato finché non lo attivi e puoi disattivarlo in qualsiasi momento.

## 1. Chi siamo

Il titolare del trattamento dei tuoi dati personali è:

**Oleksandr Yashchuk, ditta individuale**
NIP: 6793258161; REGON: 524238339
ul. Na Zjeździe 11/5, 30-527 Kraków, Polonia

BibleGuard è gestita dalla Polonia, nell’Unione europea. In questa informativa, «noi» indica il titolare sopra indicato.

Contatto: [{{email}}](mailto:{{email}}). Per domande e richieste sulla privacy, usa come oggetto «Privacy». <!-- REVIEW: contact e-mail pending -->

<!-- REVIEW: no data protection officer is named. The earlier draft (T7) says one is probably not required for this scale; confirm. No Art. 27 representative is needed while the controller is established in the EU. -->

## 2. Cosa copre questa informativa

- L’app BibleGuard (bundle e package id `com.bibleguard.app`), su [App Store](https://apps.apple.com/app/id6832543963) e [Google Play](https://play.google.com/store/apps/details?id=com.bibleguard.app).
- I nostri server, che gestiscono il tuo account, la sincronizzazione e lo stato dell’abbonamento.
- Le e-mail che invii al nostro indirizzo di assistenza.

Apple e Google gestiscono i propri store, i sistemi di accesso e di pagamento. Cosa fanno con i tuoi dati è descritto nelle loro informative sulla privacy, non qui.

## 3. Dati che restano sul tuo telefono

Quanto segue è conservato solo sul tuo dispositivo. Nessuna richiesta dell’app lo porta a noi e nessun servizio di analisi, di segnalazione degli errori o di attribuzione lo riceve.

| Cosa | Dettagli |
| --- | --- |
| Le app che scegli di sospendere e l’attività di blocco | I tuoi orari di blocco, lo stato e gli eventi dei blocchi, e i conteggi ricavati da essi (per esempio quante volte è stata aperta un’app sospesa) restano sul telefono. |
| iPhone: Tempo di utilizzo | BibleGuard usa il framework Tempo di utilizzo di Apple. Scegli le app nel selettore di Apple, e Apple nasconde a BibleGuard quali app hai scelto. La selezione non lascia mai il tuo telefono. |
| Android: accesso ai dati di utilizzo | Per sospendere le app che scegli, l’app legge, sul tuo telefono, quale app è aperta e per quanto tempo hai usato ciascuna app oggi. Come ti dice l’app prima che tu lo consenta: «I dati di utilizzo restano su questo telefono e non vengono mai condivisi.» |
| Android: visualizzazione su altre app | Usata solo per mostrare i tuoi versetti sopra l’app che hai aperto. Attraverso di essa non viene raccolto né condiviso nulla. |
| Le tue risposte alle domande dell’introduzione | Per esempio il tempo che passi sullo schermo, i tuoi obiettivi, quanto conosci la Bibbia e la tua fascia d’età. Sono tenute in memoria mentre rispondi e non vengono mai salvate né inviate. |
| Il punto in cui sei arrivato a leggere e le traduzioni recenti | Conservati nel database dell’app sul telefono. |
| Il testo delle notifiche | I promemoria come «Leggi prima di scorrere» sono creati e mostrati dal telefono. |
| Testi biblici | La World English Bible è inclusa nell’app. Le altre traduzioni che scarichi sono salvate sul telefono. |

Se sei un ospite (non hai effettuato l’accesso), anche i tuoi versetti salvati e la tua serie restano sul telefono.

**Backup del telefono.** Su iPhone, i database dell’app sul dispositivo sono inclusi nel backup del telefono (per esempio il backup di iCloud), che dipende dal tuo account Apple, non dal nostro. I dati di blocco sono esclusi da quel backup. Su Android, i database e l’archivio protetto dell’app sono esclusi dai backup e dai trasferimenti tra dispositivi.

## 4. Dati che trattiamo quando usi l’app

### 4.1 Il tuo account anonimo

Quando l’app si collega per la prima volta al nostro server, registra un ID utente casuale creato dal tuo telefono, insieme a un segreto che il telefono tiene nel suo archivio protetto. Conserviamo:

- l’ID utente casuale, che non è il tuo nome né il tuo indirizzo e-mail;
- un hash unidirezionale (SHA-256) di quel segreto e la data di creazione dell’account;
- le sessioni che mantengono il tuo telefono connesso (quando sono iniziate, terminate o revocate) e gli hash dei token che le rinnovano;
- un ID di installazione creato dal tuo telefono e la tua piattaforma (iOS o Android).

Ogni richiesta al nostro server porta anche la versione dell’app.

### 4.2 Accesso con Apple o Google

L’accesso è facoltativo. Puoi accedere con Apple (su iPhone) o con Google (su iPhone e Android).

- **Apple.** L’app non chiede ad Apple né il nome né l’indirizzo e-mail. Riceviamo e conserviamo l’ID account che Apple dà all’app (il suo «sub») e quando è stato collegato. Per poter revocare l’accesso dell’app al tuo ID Apple quando elimini l’account, conserviamo anche il refresh token emesso da Apple, cifrato (AES-256-GCM). Su iPhone, il sistema controlla anche con Apple, circa una volta a ogni avvio dell’app, se il tuo ID Apple consente ancora l’app, così da disconnetterti se hai ritirato quel permesso.
- **Google.** L’accesso di Google dà all’app un token che contiene l’ID, il nome e l’indirizzo e-mail del tuo account Google. Il nostro server verifica il token e conserva solo l’ID account («sub») e quando è stato collegato. Non conserviamo il tuo nome né il tuo indirizzo e-mail.

### 4.3 Sincronizzazione dei tuoi dati di lettura (dati sensibili, solo con il tuo consenso)

Se accedi, l’app ti chiede se sincronizzare la tua lettura. La sincronizzazione è disattivata finché non la attivi. Come ti dice l’app: «Questi dati possono mostrare le tue convinzioni.» Per questo li trattiamo solo con il tuo consenso esplicito (art. 9, par. 2, lett. a, GDPR).

Con la sincronizzazione attiva, conserviamo insieme al tuo account:

- i versetti che salvi, con la loro traduzione, e quelli che rimuovi (come indicatore di rimozione, così gli altri tuoi telefoni lo sanno);
- i tuoi giorni di lettura: per ogni giorno e telefono, quanti versetti hai letto, per quanti secondi, se hai raggiunto l’obiettivo giornaliero e se il giorno era una pausa;
- il fuso orario del tuo telefono, inviato con ogni giorno di lettura. Indica approssimativamente dove ti trovavi;
- i versetti che hai aperto quel giorno entro il limite giornaliero gratuito;
- la traduzione che hai scelto e la tua serie migliore;
- la tua scelta sulla sincronizzazione: se è attiva, quale testo hai accettato e quando.

Puoi disattivare la sincronizzazione in qualsiasi momento in **Tu → Privacy**. Disattivandola, la copia sui nostri server viene eliminata subito (le copie nei backup vengono cancellate quando i backup scadono, vedi la sezione 13). I dati sul tuo telefono restano lì.

### 4.4 Abbonamenti e acquisti

BibleGuard Premium è venduto tramite App Store e Google Play. Il pagamento lo riceve Apple o Google; non vediamo mai i dati della tua carta o del tuo conto.

Gli acquisti sono gestiti dal nostro fornitore di servizi **RevenueCat**. L’app dà a RevenueCat il tuo ID utente casuale e il software di RevenueCat gli invia la cronologia dei tuoi acquisti, con la tua impostazione locale e la valuta, e la ricevuta dello store o il token di acquisto di ogni acquisto, che RevenueCat verifica con lo store. L’app non permette a RevenueCat di raccogliere identificativi del dispositivo. RevenueCat conserva un record cliente per ogni installazione in cui l’app funziona, compresi gli ospiti.

Sul nostro server conserviamo lo stato del tuo abbonamento: il diritto d’accesso, il prodotto, la scadenza e quando RevenueCat li ha confermati, così gli altri tuoi telefoni sanno che hai Premium. Riceviamo anche le notifiche di RevenueCat sugli eventi di abbonamento e le elaboriamo una sola volta.

### 4.5 Promemoria e notifiche

I promemoria sono creati sul tuo telefono. Se hai effettuato l’accesso, hai la sincronizzazione attiva, hai attivato il promemoria della serie e consenti le notifiche, l’app può anche registrare il tuo telefono perché il nostro server invii il promemoria della serie. In quel caso invia al nostro server un token push e le impostazioni dei promemoria: ID di installazione, piattaforma, fuso orario, lingua, orario del promemoria, obiettivo della serie, pause programmate e data di ripresa del blocco.

Per ottenere un token push, il telefono registra l’app presso l’**Apple Push Notification service** (iPhone) o **Google Firebase Cloud Messaging** (Android). Su Android, Firebase crea un ID di installazione casuale e lo invia a Google insieme agli identificativi Firebase dell’app, al package e alla versione. Un promemoria inviato dal server contiene solo un testo generico.

<!-- REVIEW: per the inventory, server-sent reminders are not switched on yet; until they are, our server keeps no push token and reminders are local only. The text describes the feature as it will run. -->

### 4.6 Download delle traduzioni della Bibbia

La World English Bible è inclusa nell’app. Le altre traduzioni vengono scaricate da un host di file che usiamo, **Cloudflare R2**: quando scegli una traduzione, e una volta su una nuova installazione se la lingua del tuo telefono corrisponde a una traduzione non inclusa. Ogni download è una semplice richiesta di un file. Non porta alcun ID di account, dispositivo o installazione né cookie. Come ogni server web, l’host vede il tuo indirizzo IP e il file richiesto, da cui si capisce quale traduzione (e quindi quale lingua) hai chiesto.

<!-- REVIEW: Cloudflare R2 request-log retention for the edition host is not recorded in the inventory ("Unknown until the production host is chosen"). The host currently configured is an r2.dev address. -->

### 4.7 I log del nostro server, i registri di sicurezza e le segnalazioni di errori

- **Log delle richieste.** Per ogni richiesta, il nostro server registra il tuo indirizzo IP, lo user agent, il metodo e il percorso (mai l’URL completo né il corpo della richiesta), un ID della richiesta e il tuo ID utente. Li usiamo per ricostruire guasti e abusi.
- **Registro di sicurezza.** Gli eventi di sicurezza (per esempio un accesso, un account collegato o un’eliminazione) con il tuo ID utente, l’ID sessione e l’ora, per indagare su furti di account o abusi.
- **Le segnalazioni di errori del server** vanno a **Sentry**, nella sua regione UE: il tuo ID utente, l’ID della richiesta, il metodo e il percorso, e il messaggio e lo stack dell’errore. Nessun indirizzo IP, header, cookie, corpo della richiesta o stringa di query.
- **Registri di eliminazione** e un hash di un ID utente eliminato, vedi la sezione 14.

### 4.8 Quando ci contatti

Se ci scrivi, trattiamo il tuo indirizzo e-mail, il tuo messaggio e quanto includi, come l’ID assistenza, il modello del telefono o la versione dell’app, per risponderti.

<!-- REVIEW: retention of support e-mails is not set in any source. The text below (section 13) uses a conservative general statement. -->

## 5. Condivisione facoltativa dei dati

L’app offre tre scelte facoltative. Ciascuna è disattivata finché non la attivi, in ogni paese, e l’app te lo chiede prima che uno di questi servizi si avvii. Un telefono che non risponde non invia nulla. Puoi cambiare ogni scelta in qualsiasi momento in **Tu → Privacy → Condivisione**, dove trovi anche **Disattiva tutto**.

Come dice l’app: «BibleGuard è un’app della Bibbia, quindi i dati condivisi tramite “Statistiche di utilizzo” o “Tracciamento” possono far intuire la tua fede. Attivali solo se sei d’accordo.» Nessuna di queste scelte comprende le risposte dell’introduzione, ciò che leggi o salvi, né le app che blocchi.

<!-- REVIEW: the store-answers file says a store build ships these purposes only after a release-build test shows each can be granted and withdrawn independently. Confirm the shipping build offers them before publishing. -->

| Scelta | Servizio | Cosa viene inviato | Cosa non viene inviato |
| --- | --- | --- | --- |
| **Segnalazioni di errori** | Sentry (regione UE) | Una segnalazione ripulita di un errore nell’app: il tipo di errore, le posizioni nel codice dell’app, la versione e la build dell’app, la piattaforma, e l’ID e l’ora della segnalazione. | Il messaggio di errore, qualsiasi ID utente, i dettagli del dispositivo o il tuo indirizzo IP (a Sentry è detto di non conservarlo). |
| **Statistiche di utilizzo** | PostHog, regione UE | Cinque eventi: app aperta, paywall visualizzato, acquisto avviato, esito dell’acquisto (acquistato, annullato, in sospeso, non riuscito) ed esito del ripristino; la versione dell’app e del sistema; un ID casuale creato dal software di PostHog per questa installazione. | Qualsiasi ID account, profilo personale, ricerca della posizione, registrazione dello schermo o testo che hai scritto. |
| **Tracciamento** (attribuzione delle installazioni) | AppsFlyer | Che l’app è stata installata e aperta, con l’ID di AppsFlyer per questa installazione, i metadati dell’app e del dispositivo, il tipo di rete e, su Android, l’install referrer di Google Play. AppsFlyer ricava una posizione approssimativa dal tuo indirizzo IP. Su iPhone, solo se tocchi anche «Consenti» nella richiesta di tracciamento di Apple: l’identificativo pubblicitario (IDFA) e l’identificativo del fornitore (IDFV). | Su Android, nessun ID pubblicitario, Android ID o dettaglio della SIM. L’app non invia ad AppsFlyer alcun acquisto, ID account o dato di lettura. |

Ogni servizio vede anche l’indirizzo IP del tuo telefono, come per qualsiasi richiesta su internet.

**Tracciamento e RevenueCat.** Finché il Tracciamento è attivo, l’app dà a RevenueCat l’ID di installazione di AppsFlyer, così che gli eventi di prova e di abbonamento possano essere attribuiti all’installazione. Dove questa connessione è attivata in RevenueCat, RevenueCat può inviare quegli eventi ad AppsFlyer insieme a quell’ID e al tuo ID utente casuale. Disattivando il Tracciamento l’ID viene cancellato.

<!-- REVIEW: per the inventory, the RevenueCat-to-AppsFlyer integration stays off until a device test passes, and whether AppsFlyer passes attribution data to ad networks is an open point for the owner. Disclosed here as the more complete statement. -->

**I report di installazione di Apple.** Per le installazioni arrivate da un annuncio, Apple stessa invia ad AppsFlyer copie dei propri postback di installazione (SKAdNetwork e AdAttributionKit). Sono inviati da iOS, non dall’app, non contengono alcun identificativo tuo o del tuo telefono e non sono toccati dalle scelte che fai nell’app.

**Disattivare una scelta.** Il servizio si ferma. Per Statistiche di utilizzo e Tracciamento, l’app chiede anche al nostro server di far eliminare a PostHog o AppsFlyer ciò che hanno ricevuto con l’ID usato. I fornitori completano l’eliminazione con i propri tempi e i dati già inclusi nei report non possono essere richiamati. Puoi anche chiederlo a noi via e-mail; la schermata Condivisione elenca i tuoi ID con un pulsante Invia per aiutarci a trovarli.

## 6. Finalità e basi giuridiche

| Finalità | Dati | Base giuridica (GDPR) |
| --- | --- | --- |
| Gestire il tuo account, mantenerti connesso, accesso con Apple o Google | Sezioni 4.1, 4.2 | Esecuzione del nostro contratto con te (art. 6, par. 1, lett. b) |
| Sincronizzare la tua cronologia di lettura tra i telefoni | Sezione 4.3 | Il tuo consenso esplicito (art. 9, par. 2, lett. a, e art. 6, par. 1, lett. a) |
| Vendere e ripristinare Premium, mostrare lo stato del tuo abbonamento | Sezione 4.4 | Contratto (art. 6, par. 1, lett. b) |
| Promemoria della serie inviati dal server | Sezione 4.5 | Contratto (art. 6, par. 1, lett. b), solo finché il tuo consenso alla sincronizzazione è attivo |
| Consegnare la traduzione che scegli | Sezione 4.6 | Contratto (art. 6, par. 1, lett. b) |
| Registro di sicurezza, log delle richieste, segnalazioni di errori del server | Sezione 4.7 | Il nostro legittimo interesse a mantenere il servizio sicuro e funzionante (art. 6, par. 1, lett. f) |
| Impedire che un ID utente eliminato sia riutilizzato | Sezione 14 | Legittimo interesse (art. 6, par. 1, lett. f) |
| Registrare che un’eliminazione dell’account è stata eseguita | Sezione 14 | Obbligo legale di gestire e documentare la tua richiesta (art. 6, par. 1, lett. c, art. 12, par. 3) |
| Rispondere ai tuoi messaggi | Sezione 4.8 | Contratto, o nostro legittimo interesse a risponderti (art. 6, par. 1, lett. b o f) |
| Segnalazioni di errori, statistiche di utilizzo, tracciamento | Sezione 5 | Il tuo consenso (art. 6, par. 1, lett. a); poiché i dati di un’app della Bibbia possono far intuire la tua fede, lo chiediamo come consenso esplicito (art. 9, par. 2, lett. a) |

Puoi ritirare un consenso in qualsiasi momento, con la stessa facilità con cui l’hai dato. Il ritiro non pregiudica i trattamenti avvenuti prima.

<!-- REVIEW: legal bases follow decision T7 and the inventory; needs the customer's legal review, including whether the Art. 9(2)(a) framing for usage statistics and tracking is the chosen position (store-answers "Open" item) and the basis for Apple's install postbacks, which the inventory leaves unsettled. -->

## 7. Chi riceve i dati

Non vendiamo i tuoi dati personali. Li condividiamo solo con i fornitori indicati sotto, che agiscono per nostro conto (responsabili del trattamento), salvo diversa indicazione.

| Destinatario | Ruolo | Cosa riceve | Luogo |
| --- | --- | --- | --- |
| Render | Hosting del nostro server, worker e database | Tutto ciò che nelle sezioni da 4.1 a 4.5 e 4.7 è conservato sul nostro server | Francoforte, Germania (UE) |
| RevenueCat | Gestione degli abbonamenti | Il tuo ID utente casuale, la cronologia degli acquisti e le ricevute dello store; il tuo ID AppsFlyer finché il Tracciamento è attivo | Stati Uniti |
| Sentry | Segnalazioni di errori (server, e app se lo consenti) | Sezione 4.7 e sezione 5 | Regione UE |
| PostHog | Statistiche di utilizzo, solo se le consenti | Sezione 5 | Regione UE |
| AppsFlyer | Attribuzione delle installazioni, solo se consenti il Tracciamento | Sezione 5 | Può essere fuori dallo SEE <!-- REVIEW: AppsFlyer data location not recorded in the sources --> |
| Cloudflare (R2) | Host di file per le traduzioni della Bibbia | Il tuo indirizzo IP e il file richiesto (sezione 4.6) | Può essere fuori dallo SEE <!-- REVIEW: R2 bucket location not recorded --> |
| Google (Firebase Cloud Messaging) | Consegna delle notifiche push su Android | ID di installazione Firebase, identificativi dell’app, token push, testo del promemoria | Può essere fuori dallo SEE |
| Apple (Push Notification service) | Consegna delle notifiche push su iPhone | Token del dispositivo, testo del promemoria | Può essere fuori dallo SEE |
| Apple e Google, come store e fornitori di accesso | Titolari autonomi del trattamento | I tuoi acquisti, il tuo ID Apple o account Google e il tuo accesso, secondo le loro informative sulla privacy | Secondo i loro termini |

Possiamo anche comunicare dati quando la legge lo richiede, per esempio a un tribunale o a un’autorità con un ordine valido.

## 8. Trasferimenti internazionali

Il nostro server e il database sono ospitati nell’UE (Francoforte), e Sentry e PostHog ricevono i dati nelle loro regioni UE. Alcuni fornitori, come RevenueCat, Cloudflare, AppsFlyer, Apple e Google, possono trattare dati fuori dallo Spazio economico europeo, anche negli Stati Uniti. In tal caso ci basiamo sulle decisioni di adeguatezza della Commissione europea (compreso il quadro UE-USA per la protezione dei dati per le aziende certificate) o sulle clausole contrattuali tipo approvate dalla Commissione. Puoi chiederci una copia delle garanzie pertinenti.

<!-- REVIEW: confirm, per provider, which mechanism applies (DPF certification or SCCs in its DPA) and that a DPA is signed with each processor. Not recorded in the sources. -->

## 9. Permessi del telefono

| Permesso | Piattaforma | Perché |
| --- | --- | --- |
| Tempo di utilizzo (Family Controls) | iPhone | Per sospendere le app che scegli. Apple nasconde all’app quali app hai scelto. |
| Accesso ai dati di utilizzo | Android | Per vedere, sul telefono, quale app è aperta e per quanto tempo hai usato ciascuna app oggi. |
| Visualizzazione su altre app | Android | Per mostrare i tuoi versetti sopra un’app sospesa. |
| Esecuzione in background (batteria) | Android | Perché i blocchi continuino a funzionare. Un servizio in background controlla le app sospese mentre lo schermo è acceso. |
| Notifiche | Entrambe | Promemoria e avvisi di sblocco. Facoltative. |
| Tracciamento (App Tracking Transparency) | iPhone | Richiesto solo se attivi il Tracciamento. |

L’app non chiede i tuoi contatti, la posizione o le foto.

## 10. Decisioni automatizzate

Non prendiamo decisioni su di te basate unicamente su un trattamento automatizzato che producano effetti giuridici o incidano in modo analogo significativamente su di te.

## 11. Minori

BibleGuard è pensata per persone dai 13 anni in su. Non raccogliamo consapevolmente dati personali di minori di 13 anni. Se ritieni che un minore di 13 anni ci abbia dato dei dati, scrivici e li elimineremo.

Se hai meno di 16 anni, o meno dell’età del consenso digitale nel tuo paese, chiedi a un genitore o tutore prima di attivare la sincronizzazione o qualsiasi condivisione facoltativa dei dati.

<!-- REVIEW: age 13+ is decided (T7). Poland and several EU countries set 16 as the age for consent to online services (Art. 8 GDPR); confirm how consent-based features should be described for 13–15-year-olds. -->

## 12. Sicurezza

- Tutto il traffico tra l’app e il nostro server usa HTTPS.
- Il segreto del tuo telefono e i token di sessione sono conservati nel Keychain di iOS o nel Keystore di Android.
- Il nostro server conserva solo gli hash dei segreti e dei token, e il refresh token di Apple cifrato.
- I corpi delle richieste, i token e i segreti non sono mai scritti nei log.
- L’accesso ai server e ai pannelli dei fornitori è limitato alle persone che gestiscono il servizio.

Nessun sistema è perfettamente sicuro. Se una violazione mette a rischio i tuoi diritti, informeremo te e l’autorità di controllo come richiede la legge.

## 13. Per quanto tempo conserviamo i dati

| Dati | Conservati |
| --- | --- |
| Account (ID utente casuale, hash del segreto), ID dell’account Apple o Google collegato, stato dell’abbonamento | Finché il tuo account esiste |
| Dati di lettura sincronizzati (versetti salvati, giorni di lettura, impostazioni) | Finché non disattivi la sincronizzazione o elimini il tuo account |
| Versetti aperti entro il limite giornaliero gratuito (sincronizzati) | Da 32 a 33 giorni; eliminati subito se disattivi la sincronizzazione |
| Indicatori di rimozione dei versetti salvati | Finché non disattivi la sincronizzazione o elimini il tuo account, e al massimo 400 giorni |
| Sessioni | Fino a 30 giorni dopo la fine o la revoca della sessione |
| Token di rinnovo usati (con hash) | 60 giorni dalla loro creazione |
| Registrazione dell’installazione e del token push | Installazione: finché l’account esiste. Token push: finché non esci, disattivi il promemoria o la sincronizzazione, o la sessione termina |
| Registro di ogni promemoria inviato dal server | 8 giorni |
| Registro di sicurezza | 1 anno, anche dopo l’eliminazione di un account |
| Log delle richieste e dei processi (Render) | 7 giorni |
| Segnalazioni di errori (Sentry) | 30 giorni |
| Statistiche di utilizzo (PostHog) | Fino a 1 anno, salvo eliminazione anticipata su richiesta |
| Dati di tracciamento (AppsFlyer) | Come impostato nel nostro account AppsFlyer, salvo eliminazione su richiesta |
| Record cliente di RevenueCat | Finché il tuo account non viene eliminato |
| Eventi di abbonamento di RevenueCat | I dettagli finché non sono elaborati; il registro, senza il tuo ID utente, 90 giorni |
| Backup del database | Fino a 3 giorni |
| E-mail di assistenza | Per il tempo necessario a gestire la tua richiesta, poi eliminate, salvo che ci servano per dimostrare come l’abbiamo gestita |

Se non accedi mai e smetti di usare l’app, il nostro server conserva il record del tuo ID utente casuale, ma non la registrazione del tuo telefono, che viene rimossa circa 90 giorni dopo l’ultimo uso dell’app. L’eliminazione del tuo account (sezione 14) lo rimuove.

<!-- REVIEW: Render log retention (7 days) and backup window (3 days) assume the Hobby plan; the plan in the Render account was not verified (T10). Sentry 30 days assumes the Developer plan; PostHog "1 year" is the organisation setting checked on 22.11 (T10). AppsFlyer retention and support e-mail retention are not recorded in any source. -->

## 14. Eliminare il tuo account

Puoi eliminare il tuo account nell’app in qualsiasi momento: **Tu → Account → Elimina account**. I passaggi completi, e l’opzione via e-mail, sono nella pagina [Elimina il tuo account]({{base}}/delete-account).

L’eliminazione cancella il tuo account e, in un solo passaggio, le tue sessioni, l’account Apple o Google collegato, i dati di lettura sincronizzati, le installazioni e lo stato dell’abbonamento sul nostro server. A partire da qualche minuto dopo, eliminiamo il tuo record cliente su RevenueCat e revochiamo l’accesso dell’app al tuo ID Apple. Eliminare l’account disattiva anche la condivisione facoltativa dei dati sul telefono e chiede a PostHog e AppsFlyer di eliminare ciò che hanno ricevuto.

Alcuni record restano per un tempo limitato: il registro di sicurezza (1 anno), un record che attesta l’avvenuta eliminazione (1 anno dopo il suo completamento), i processi in background di breve durata (fino a 14 giorni), i log e i backup finché non scadono, e un hash unidirezionale del tuo ID utente eliminato, conservato perché nessun altro possa mai prendere quell’ID. L’hash non può essere ricollegato a te.

Eliminare il tuo account non disdice un abbonamento. Disdicilo prima nell’App Store o su Google Play (vedi [Assistenza]({{base}}/support)).

## 15. I tuoi diritti

Ai sensi del GDPR hai il diritto di:

- **accedere** ai tuoi dati e ottenerne una copia;
- **rettificare** i dati inesatti;
- **cancellare** i tuoi dati;
- **limitare** il trattamento;
- **portabilità dei dati** per i dati che ci hai fornito sulla base di un contratto o del consenso;
- **opporti** al trattamento basato sul nostro legittimo interesse;
- **ritirare il consenso** in qualsiasi momento, nell’app o scrivendoci;
- **proporre reclamo** a un’autorità di controllo (sezione 17).

Per esercitare un diritto, scrivi a [{{email}}](mailto:{{email}}) con oggetto «Privacy». Poiché non conosciamo il tuo nome né il tuo indirizzo e-mail, includi il tuo **ID assistenza** (vedi [Assistenza]({{base}}/support)) così possiamo trovare il tuo account, e potremmo chiederti ulteriori prove che l’account sia tuo, come il numero d’ordine di un acquisto. Rispondiamo entro un mese; se la richiesta è complessa, possiamo prorogare di altri due mesi e te ne spiegheremo il motivo. <!-- REVIEW: contact e-mail pending -->

<!-- REVIEW: the internal support procedure (support-data-requests.md) currently sends no copy of account data until the app offers one, and binds a person to an account only by a store order ID plus a reply from the Apple or Google account's e-mail. The one-month answer is the GDPR Art. 12(3) duty; align the procedure or this text before publishing. -->

## 16. Modifiche a questa informativa

Possiamo aggiornare questa informativa quando cambiano l’app o la legge. La data in alto mostra l’ultima versione. Se una modifica è importante per te, per esempio un nuovo tipo di dati o un nuovo destinatario, te lo diremo nell’app prima che abbia effetto e chiederemo di nuovo il consenso dove la legge lo richiede.

## 17. Contatti e reclami

Scrivi a [{{email}}](mailto:{{email}}) (oggetto «Privacy»), oppure per posta a Oleksandr Yashchuk, ul. Na Zjeździe 11/5, 30-527 Kraków, Polonia. <!-- REVIEW: contact e-mail pending -->

Puoi anche presentare reclamo all’autorità di controllo polacca, il Presidente dell’Ufficio per la protezione dei dati personali (Prezes Urzędu Ochrony Danych Osobowych, UODO), ul. Stawki 2, 00-193 Warszawa, [uodo.gov.pl](https://uodo.gov.pl), o all’autorità del paese dell’UE in cui vivi o lavori.

<!-- REVIEW: UODO street address (ul. Stawki 2, 00-193 Warszawa) is general knowledge, not from the brief; verify or remove. -->

Vedi anche: [Termini d’uso]({{base}}/terms) · [Assistenza]({{base}}/support) · [Elimina il tuo account]({{base}}/delete-account)
