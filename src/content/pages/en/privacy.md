---
title: "Privacy Policy"
description: "What the BibleGuard app keeps about you, what stays on your phone, who else receives data, for how long, and how to use your rights."
updated: 2026-12-09
draft: true
---

This policy explains what personal data the BibleGuard app and its servers process, why, who receives it, how long it is kept and what rights you have. It covers the BibleGuard app for iPhone and Android and this website's support and deletion pages.

The short version:

- **Much of what BibleGuard knows never leaves your phone.** The apps you choose to pause, your Screen Time or app-usage data, your onboarding answers and your reading place stay on the device.
- **We do not ask for your name or e-mail address** to create an account.
- **Your reading record goes to our servers only if you sign in and turn on sync.** We ask first, because in a Bible app it can show your faith.
- **Error reports, usage statistics and tracking are optional.** Each is off until you turn it on, and you can turn it off at any time.

## 1. Who we are

The controller of your personal data is:

**Oleksandr Yashchuk, sole proprietor**
NIP: 6793258161; REGON: 524238339
ul. Na Zjeździe 11/5, 30-527 Kraków, Poland

BibleGuard is operated from Poland, in the European Union. In this policy, "we" and "us" mean the controller above.

Contact: [{{email}}](mailto:{{email}}). For privacy questions and requests, please use the subject "Privacy". <!-- REVIEW: contact e-mail pending -->

<!-- REVIEW: no data protection officer is named. The earlier draft (T7) says one is probably not required for this scale; confirm. No Art. 27 representative is needed while the controller is established in the EU. -->

## 2. What this policy covers

- The BibleGuard app (bundle and package id `com.bibleguard.app`), on [the App Store](https://apps.apple.com/app/id6832543963) and [Google Play](https://play.google.com/store/apps/details?id=com.bibleguard.app).
- Our servers, which run your account, sync and subscription status.
- E-mail you send to our support address.

Apple and Google run their own stores, sign-in and payment systems. What they do with your data is described in their own privacy policies, not here.

## 3. Data that stays on your phone

The following is kept on your device only. No request of the app carries it to us, and no analytics, error-report or attribution service receives it.

| What | Details |
| --- | --- |
| The apps you choose to pause, and blocking activity | Your block times, block status and events, and any counts drawn from them (for example how often a paused app was opened) stay on the phone. |
| iPhone: Screen Time | BibleGuard uses Apple's Screen Time framework. You choose apps in Apple's own picker, and Apple hides from BibleGuard which apps you chose. The selection never leaves your phone. |
| Android: usage access | To pause the apps you choose, the app reads, on your phone, which app is open and how long you used each app today. As the app tells you before you allow it: "Usage data stays on this phone and is never shared." |
| Android: display over other apps | Used only to show your verses over an app you opened. Nothing is collected or shared through it. |
| Your answers in the onboarding questions | For example your screen time, goals, familiarity with the Bible and age range. They are held in memory while you answer and are never stored or sent. |
| Your reading place and recent translations | Kept in the app's database on the phone. |
| The text of notifications | Reminders such as "Read before you scroll" are created and shown by the phone. |
| Bible texts | The World English Bible is built into the app. Other translations you download are stored on the phone. |

If you are a guest (you have not signed in), your saved verses and your streak also stay on the phone.

**Phone backups.** On iPhone, the app's on-device databases are included in your phone's own backup (for example iCloud Backup), which is under your Apple account, not ours. The blocking data is excluded from that backup. On Android, the app's databases and secure storage are excluded from backups and device transfers.

## 4. Data we process when you use the app

### 4.1 Your anonymous account

When the app first connects to our server, it registers a random user ID that your phone creates, together with a secret your phone keeps in its secure storage. We store:

- the random user ID, which is not your name or e-mail address;
- a one-way hash (SHA-256) of that secret, and when the account was created;
- sessions that keep your phone signed in (when they opened, end or were revoked), and hashes of the tokens that renew them;
- an install ID your phone creates, and your platform (iOS or Android).

Each request to our server also carries the app's version.

### 4.2 Signing in with Apple or Google

Signing in is optional. You can sign in with Apple (on iPhone) or with Google (on iPhone and Android).

- **Apple.** The app asks Apple for no name and no e-mail address. We receive and keep the account ID Apple gives the app (its "sub") and when it was linked. To be able to revoke the app's access to your Apple ID when you delete your account, we also keep the refresh token Apple issues, encrypted (AES-256-GCM). On iPhone, the system also checks with Apple, about once per app start, whether your Apple ID still allows the app, so that you are signed out if you withdrew that permission.
- **Google.** Google's sign-in gives the app a token that contains your Google account ID, name and e-mail address. Our server checks the token and keeps only the account ID ("sub") and when it was linked. We do not store your name or e-mail address.

### 4.3 Sync of your reading data (sensitive data, only with your consent)

If you sign in, the app asks whether to sync your reading. Sync is off unless you turn it on. As the app tells you: "This data can show your beliefs." We therefore process it only with your explicit consent (Article 9(2)(a) GDPR).

With sync on, we store with your account:

- the verses you save, with their translation, and verses you remove (as a removal marker, so your other phones learn of it);
- your reading days: for each day and phone, how many verses you read, for how many seconds, whether you met your daily goal and whether the day was a break;
- the time zone of your phone, sent with each reading day. It tells roughly where you were;
- the verses you opened that day under the free daily limit;
- the translation you chose and your best streak;
- your sync choice: whether it is on, which text you agreed to and when.

You can turn sync off at any time in **You → Privacy**. Turning it off deletes the copy on our servers at once (copies in backups clear when the backups expire, see section 13). The data on your phone stays there.

### 4.4 Subscriptions and purchases

BibleGuard Premium is sold through the App Store and Google Play. Apple or Google takes your payment; we never see your card or bank details.

Purchases are managed by our service provider **RevenueCat**. The app gives RevenueCat your random user ID and RevenueCat's software sends it your purchase history, with your locale and currency, and the store receipt or purchase token of each purchase, which RevenueCat checks with the store. The app does not let RevenueCat collect device identifiers. RevenueCat keeps a customer record for each install where the app runs, including guests.

On our server we keep your subscription status: the entitlement, the product, its expiry and when RevenueCat confirmed them, so your other phones know you have Premium. We also receive RevenueCat's notifications about subscription events and process each once.

### 4.5 Reminders and notifications

Reminders are created on your phone. If you are signed in, have sync on, have the streak reminder on and allow notifications, the app can also register your phone so that our server sends the streak reminder. It then sends our server a push token and your reminder settings: install ID, platform, time zone, language, reminder time, streak goal, planned breaks and the date blocking resumes.

To get a push token, the phone registers the app with **Apple Push Notification service** (iPhone) or **Google Firebase Cloud Messaging** (Android). On Android, Firebase creates a random installation ID and sends it to Google with the app's Firebase identifiers, package and version. A server reminder carries a generic text only.

<!-- REVIEW: per the inventory, server-sent reminders are not switched on yet; until they are, our server keeps no push token and reminders are local only. The text describes the feature as it will run. -->

### 4.6 Downloading Bible translations

The World English Bible is built into the app. Other translations are downloaded from a file host we use, **Cloudflare R2**: when you pick a translation, and once on a fresh install if your phone's language matches a translation that is not built in. Each download is a plain request for one file. It carries no account, device or install ID and no cookie. Like any web server, the host sees your IP address and the file requested, which shows which translation (and so which language) you asked for.

<!-- REVIEW: Cloudflare R2 request-log retention for the edition host is not recorded in the inventory ("Unknown until the production host is chosen"). The host currently configured is an r2.dev address. -->

### 4.7 Our server's logs, security records and error reports

- **Request logs.** For each request, our server logs your IP address, the user agent, the method and route (never the full URL or request body), a request ID and your user ID. We use them to trace failures and abuse.
- **Security log.** Security events (for example a sign-in, a linked account or a deletion) with your user ID, session ID and the time, to investigate account takeover or abuse.
- **Server error reports** go to **Sentry**, in its EU region: your user ID, the request ID, method and route, and the error message and stack. No IP address, headers, cookies, bodies or query strings.
- **Deletion records** and a hash of a deleted user ID, see section 14.

### 4.8 When you contact us

If you write to us, we process your e-mail address, your message and anything you include, such as your Support ID, phone model or app version, to answer you.

<!-- REVIEW: retention of support e-mails is not set in any source. The text below (section 13) uses a conservative general statement. -->

## 5. Optional data sharing

The app offers three optional choices. Each is off until you turn it on, in every country, and the app asks before any of these services starts. A phone that never answers sends nothing. You can change each choice at any time in **You → Privacy → Data sharing**, which also has **Turn off all**.

As the app says: "BibleGuard is a Bible app, so data shared through Usage statistics or Tracking can suggest your faith. Turn them on only if you agree." None of these choices includes your onboarding answers, what you read or save, or the apps you block.

<!-- REVIEW: the store-answers file says a store build ships these purposes only after a release-build test shows each can be granted and withdrawn independently. Confirm the shipping build offers them before publishing. -->

| Choice | Service | What is sent | What is not sent |
| --- | --- | --- | --- |
| **Error reports** | Sentry (EU region) | A cleaned report of an error in the app: the error type, the app's own code locations, app version and build, platform, and the report's ID and time. | The error message, any user ID, device details, or your IP address (Sentry is told not to keep it). |
| **Usage statistics** | PostHog, EU region | Five events: app opened, paywall viewed, purchase started, purchase result (purchased, cancelled, pending, failed) and restore result; the app and system version; a random ID that PostHog's software makes for this install. | Any account ID, person profile, location lookup, screen recording or text you wrote. |
| **Tracking** (install attribution) | AppsFlyer | That the app was installed and opened, with AppsFlyer's ID for this install, app and device metadata, network type and, on Android, the Google Play install referrer. AppsFlyer derives an approximate location from your IP address. On iPhone, only if you also tap "Allow" on Apple's tracking prompt: the advertising identifier (IDFA) and vendor identifier (IDFV). | On Android, no advertising ID, Android ID or SIM details. The app sends no purchase, account ID or reading data to AppsFlyer. |

Each service also sees your phone's IP address, as with any internet request.

**Tracking and RevenueCat.** While Tracking is on, the app gives RevenueCat your AppsFlyer install ID, so that trial and subscription events can be attributed to the install. Where this connection is switched on in RevenueCat, RevenueCat may send those events to AppsFlyer together with that ID and your random user ID. Turning Tracking off clears the ID.

<!-- REVIEW: per the inventory, the RevenueCat-to-AppsFlyer integration stays off until a device test passes, and whether AppsFlyer passes attribution data to ad networks is an open point for the owner. Disclosed here as the more complete statement. -->

**Apple's install reports.** For installs that came from an ad, Apple itself sends AppsFlyer copies of its install postbacks (SKAdNetwork and AdAttributionKit). These are sent by iOS, not by the app, carry no identifier of you or your phone, and are not affected by your choices in the app.

**Turning a choice off.** The service stops. For Usage statistics and Tracking, the app also asks our server to have PostHog or AppsFlyer delete what they received under the ID it used. Vendors complete deletion in their own time, and data already included in reports cannot be recalled. You can also ask us by e-mail; the Data sharing screen lists your IDs with a Share button to help us find them.

## 6. Purposes and legal bases

| Purpose | Data | Legal basis (GDPR) |
| --- | --- | --- |
| Running your account, keeping you signed in, sign-in with Apple or Google | Sections 4.1, 4.2 | Performance of our contract with you (Art. 6(1)(b)) |
| Syncing your reading record across phones | Section 4.3 | Your explicit consent (Art. 9(2)(a) and Art. 6(1)(a)) |
| Selling and restoring Premium, showing your subscription status | Section 4.4 | Contract (Art. 6(1)(b)) |
| Server-sent streak reminders | Section 4.5 | Contract (Art. 6(1)(b)), only while your sync consent is on |
| Delivering the translation you choose | Section 4.6 | Contract (Art. 6(1)(b)) |
| Security log, request logs, server error reports | Section 4.7 | Our legitimate interest in keeping the service secure and working (Art. 6(1)(f)) |
| Keeping a deleted user ID from being reused | Section 14 | Legitimate interest (Art. 6(1)(f)) |
| Recording that an account deletion was carried out | Section 14 | Legal obligation to handle and document your request (Art. 6(1)(c), Art. 12(3)) |
| Answering your messages | Section 4.8 | Contract, or our legitimate interest in answering you (Art. 6(1)(b) or (f)) |
| Error reports, usage statistics, tracking | Section 5 | Your consent (Art. 6(1)(a)); because data from a Bible app can suggest your faith, we ask for it as explicit consent (Art. 9(2)(a)) |

You can withdraw a consent at any time, as easily as you gave it. Withdrawal does not affect processing that happened before.

<!-- REVIEW: legal bases follow decision T7 and the inventory; needs the customer's legal review, including whether the Art. 9(2)(a) framing for usage statistics and tracking is the chosen position (store-answers "Open" item) and the basis for Apple's install postbacks, which the inventory leaves unsettled. -->

## 7. Who receives data

We do not sell your personal data. We share it only with the providers below, who act on our behalf (processors) unless stated otherwise.

| Recipient | Role | What they receive | Location |
| --- | --- | --- | --- |
| Render | Hosting of our server, worker and database | Everything in sections 4.1 to 4.5 and 4.7 that is stored on our server | Frankfurt, Germany (EU) |
| RevenueCat | Subscription management | Your random user ID, purchase history and store receipts; your AppsFlyer ID while Tracking is on | United States |
| Sentry | Error reports (server, and the app if you allow it) | Section 4.7 and section 5 | EU region |
| PostHog | Usage statistics, only if you allow them | Section 5 | EU region |
| AppsFlyer | Install attribution, only if you allow Tracking | Section 5 | May be outside the EEA <!-- REVIEW: AppsFlyer data location not recorded in the sources --> |
| Cloudflare (R2) | File host for Bible translations | Your IP address and the file requested (section 4.6) | May be outside the EEA <!-- REVIEW: R2 bucket location not recorded --> |
| Google (Firebase Cloud Messaging) | Delivery of push notifications on Android | Firebase installation ID, app identifiers, push token, reminder text | May be outside the EEA |
| Apple (Push Notification service) | Delivery of push notifications on iPhone | Device token, reminder text | May be outside the EEA |
| Apple and Google, as stores and sign-in providers | Independent controllers | Your purchases, your Apple ID or Google account and your sign-in, under their own privacy policies | Their own terms |

We may also disclose data where the law requires it, for example to a court or authority with a valid order.

## 8. International transfers

Our server and database are hosted in the EU (Frankfurt), and Sentry and PostHog receive data in their EU regions. Some providers, such as RevenueCat, Cloudflare, AppsFlyer, Apple and Google, may process data outside the European Economic Area, including in the United States. Where they do, we rely on the European Commission's adequacy decisions (including the EU-U.S. Data Privacy Framework for certified companies) or on the Standard Contractual Clauses approved by the Commission. You can ask us for a copy of the relevant safeguards.

<!-- REVIEW: confirm, per provider, which mechanism applies (DPF certification or SCCs in its DPA) and that a DPA is signed with each processor. Not recorded in the sources. -->

## 9. Phone permissions

| Permission | Platform | Why |
| --- | --- | --- |
| Screen Time (Family Controls) | iPhone | To pause the apps you choose. Apple hides which apps you chose from the app. |
| Usage access | Android | To see, on the phone, which app is open and how long you used each app today. |
| Display over other apps | Android | To show your verses over a paused app. |
| Run in the background (battery) | Android | So blocks keep working. A background service watches for paused apps while your screen is on. |
| Notifications | Both | Reminders and unlock notices. Optional. |
| Tracking (App Tracking Transparency) | iPhone | Asked only if you turn on Tracking. |

The app does not ask for your contacts, location or photos.

## 10. Automated decisions

We do not make decisions about you based solely on automated processing that have legal or similarly significant effects.

## 11. Children

BibleGuard is meant for people aged 13 and over. We do not knowingly collect personal data from children under 13. If you believe a child under 13 has given us data, write to us and we will delete it.

If you are under 16, or under the age of digital consent in your country, please ask a parent or guardian before you turn on sync or any optional data sharing.

<!-- REVIEW: age 13+ is decided (T7). Poland and several EU countries set 16 as the age for consent to online services (Art. 8 GDPR); confirm how consent-based features should be described for 13–15-year-olds. -->

## 12. Security

- All traffic between the app and our server uses HTTPS.
- Your phone's secret and session tokens are kept in the iOS Keychain or the Android Keystore.
- Our server stores only hashes of secrets and tokens, and the Apple refresh token encrypted.
- Request bodies, tokens and secrets are never written to logs.
- Access to the servers and provider dashboards is limited to the people who run the service.

No system is perfectly secure. If a breach puts your rights at risk, we will tell you and the supervisory authority as the law requires.

## 13. How long we keep data

| Data | Kept |
| --- | --- |
| Account (random user ID, secret hash), linked Apple or Google account ID, subscription status | While your account exists |
| Synced reading data (saved verses, reading days, settings) | Until you turn sync off or delete your account |
| Verses opened under the free daily limit (synced) | 32 to 33 days; deleted at once if you turn sync off |
| Removal markers of saved verses | Until you turn sync off or delete your account, and at most 400 days |
| Sessions | Until 30 days after the session ends or is revoked |
| Used renewal tokens (hashed) | 60 days after they were created |
| Install and push-token registration | Install: while the account exists. Push token: until you sign out, turn the reminder or sync off, or the session ends |
| Record of each server reminder sent | 8 days |
| Security log | 1 year, also after an account is deleted |
| Request and job logs (Render) | 7 days |
| Error reports (Sentry) | 30 days |
| Usage statistics (PostHog) | Up to 1 year, unless deleted earlier on request |
| Tracking data (AppsFlyer) | As set in our AppsFlyer account, unless deleted on request |
| RevenueCat customer record | Until your account is deleted |
| Subscription events from RevenueCat | Details until processed; the record, without your user ID, 90 days |
| Database backups | Up to 3 days |
| Support e-mails | As long as needed to handle your request, then deleted unless we need them to show how we handled it |

If you never sign in and stop using the app, our server keeps your random user ID record, but not your phone's registration, which is removed about 90 days after the app was last used. Deleting your account (section 14) removes it.

<!-- REVIEW: Render log retention (7 days) and backup window (3 days) assume the Hobby plan; the plan in the Render account was not verified (T10). Sentry 30 days assumes the Developer plan; PostHog "1 year" is the organisation setting checked on 22.11 (T10). AppsFlyer retention and support e-mail retention are not recorded in any source. -->

## 14. Deleting your account

You can delete your account in the app at any time: **You → Account → Delete account**. Full steps, and the e-mail option, are on the [Delete your account]({{base}}/delete-account) page.

Deletion erases your account and, in one step, your sessions, linked Apple or Google account, synced reading data, installs and subscription status on our server. Starting a few minutes later, we delete your RevenueCat customer record and revoke the app's access to your Apple ID. Deleting the account also turns off optional data sharing on the phone and asks PostHog and AppsFlyer to delete what they received.

A few records stay for a limited time: the security log (1 year), a record that the deletion was carried out (1 year after it finished), short-lived background jobs (up to 14 days), logs and backups until they expire, and a one-way hash of your deleted user ID, kept so that no one else can ever take that ID. The hash cannot be linked back to you.

Deleting your account does not cancel a subscription. Cancel it in the App Store or Google Play first (see [Support]({{base}}/support)).

## 15. Your rights

Under the GDPR you have the right to:

- **access** your data and get a copy;
- **correct** inaccurate data;
- **erase** your data;
- **restrict** processing;
- **data portability** for data you gave us on the basis of contract or consent;
- **object** to processing based on our legitimate interest;
- **withdraw consent** at any time, in the app or by writing to us;
- **lodge a complaint** with a supervisory authority (section 17).

To use a right, write to [{{email}}](mailto:{{email}}) with the subject "Privacy". Because we do not know your name or e-mail address, please include your **Support ID** (see [Support]({{base}}/support)) so we can find your account, and we may ask for further proof that the account is yours, such as the order number of a purchase. We answer within one month; if a request is complex, we may extend this by two more months and will tell you why. <!-- REVIEW: contact e-mail pending -->

<!-- REVIEW: the internal support procedure (support-data-requests.md) currently sends no copy of account data until the app offers one, and binds a person to an account only by a store order ID plus a reply from the Apple or Google account's e-mail. The one-month answer is the GDPR Art. 12(3) duty; align the procedure or this text before publishing. -->

## 16. Changes to this policy

We may update this policy when the app or the law changes. The date at the top shows the latest version. If a change matters to you, for example a new kind of data or a new recipient, we will tell you in the app before it takes effect, and ask again for consent where the law requires it.

## 17. Contact and complaints

Write to [{{email}}](mailto:{{email}}) (subject "Privacy"), or by post to Oleksandr Yashchuk, ul. Na Zjeździe 11/5, 30-527 Kraków, Poland. <!-- REVIEW: contact e-mail pending -->

You can also complain to the Polish supervisory authority, the President of the Personal Data Protection Office (Prezes Urzędu Ochrony Danych Osobowych, UODO), ul. Stawki 2, 00-193 Warszawa, [uodo.gov.pl](https://uodo.gov.pl), or to the authority in the EU country where you live or work.

<!-- REVIEW: UODO street address (ul. Stawki 2, 00-193 Warszawa) is general knowledge, not from the brief; verify or remove. -->

See also: [Terms of Use]({{base}}/terms) · [Support]({{base}}/support) · [Delete your account]({{base}}/delete-account)
