---
title: "Delete your BibleGuard account"
description: "How to delete your BibleGuard account and data, in the app or by e-mail, what is deleted, what is kept and for how long."
updated: 2026-12-09
draft: true
---

This page explains how to delete your account in **BibleGuard**, the Bible reading and app-pausing app published by **Oleksandr Yashchuk, sole proprietor** (Kraków, Poland), and what happens to your data.

You can delete your account in two ways: in the app, which works at once, or by e-mail.

## 1. Before you start: cancel your subscription

**Deleting your account does not cancel BibleGuard Premium.** Subscriptions are billed by Apple or Google, so if yours renews, cancel it first:

- iPhone: [Cancel a subscription from Apple](https://support.apple.com/en-us/118428)
- Android: [Cancel, pause, or change a subscription on Google Play](https://support.google.com/googleplay/answer/7018481)

Uninstalling the app does not cancel a subscription either, and it does not delete your account.

## 2. Delete your account in the app

1. Open BibleGuard and go to the **You** tab.
2. Scroll down to the **Account** section and tap **Delete account**.
3. Read the message and tap **Delete account** to confirm. If you have Premium, the dialog also offers **Manage subscription**, so you can cancel billing first.

Your account is deleted at once and the app starts fresh. If the app says **"Couldn't delete account"**, check your connection and try again; nothing was erased. If it says **"Couldn't confirm deletion"**, it shows your Support ID: send it to us and we will check and finish the deletion.

This works whether you are signed in or using BibleGuard as a guest.

## 3. Delete your account by e-mail

If you no longer have the app, you can ask us by e-mail.

1. In the app, if you still can, find your **Support ID**: open the **You** tab, scroll to the bottom and tap the line with the app's name and version. Your phone's share sheet opens with the ID.
2. E-mail **[{{email}}](mailto:{{email}})** with the subject **"Delete account"**. Include your Support ID and tell us whether you used iPhone or Android. <!-- REVIEW: contact e-mail pending -->
3. We do not know your name or e-mail address, so we may ask you for proof that the account is yours, for example the order number from your App Store or Google Play receipt, or a reply from the e-mail address of the Apple or Google account you signed in with.
4. We confirm by e-mail once the account is deleted.

We complete deletion requests by e-mail **within 30 days, usually within a few days**. We reply to every e-mail within 2 working days.

<!-- REVIEW: decision T9 says e-mail deletion needs the Support ID and confirmation from the same address; the internal support procedure (support-data-requests.md) requires both a matching store order ID and a reply from the Apple/Google account's e-mail, and says a person with no purchase cannot be verified by e-mail. The text names both as examples; align the procedure and this page. -->

## 4. What is deleted

When your account is deleted, the following is erased from our servers at once, in one step:

- your account: its random user ID and the hash of your phone's secret;
- your sessions and sign-in tokens;
- your linked Apple or Google account ID;
- your synced reading data: saved verses, reading days, verses opened under the free daily limit, your translation choice and best streak, and your sync choice;
- your registered phones and push tokens, and the record of reminders sent;
- your subscription status.

Then, starting a few minutes later:

- your customer record at **RevenueCat**, our subscription provider, is deleted (retried automatically until it succeeds);
- if you signed in with Apple, the app's access to your Apple ID is revoked;
- optional data sharing is turned off on your phone, and we ask **PostHog** and **AppsFlyer** to delete what they received from this app under the IDs your phone used (only if you had turned on Usage statistics or Tracking). PostHog completes deletion within about two weeks and keeps backups about two weeks more; AppsFlyer works on its own timeline.

On the phone you deleted from, the app erases your saved verses, reading record, streak and settings and starts fresh as a new guest.

## 5. What is kept, and for how long

| What | Why | How long |
| --- | --- | --- |
| Security log entries (your user ID, session ID, the type and time of security events) | To investigate account takeover or abuse | 1 year from the event |
| Record of the deletion (your user ID, when it was requested and finished) | To complete and prove the deletion | 1 year after the deletion is finished |
| A one-way hash of your deleted user ID, with nothing else | So no one else can ever take that ID | Permanently; it cannot be linked back to you |
| Background jobs that carry out the deletion | To finish the steps above | Up to 14 days |
| The encrypted Apple sign-in token | To revoke the app's access to your Apple ID | Until Apple confirms the revocation, then 1 day |
| Server logs (IP address, user agent, user ID) | Logs are not edited after they are written | Until they expire, 7 days |
| Error reports (Sentry) | Reports already sent | Until they expire, 30 days |
| Database backups | Backups cannot be edited | Until they expire, up to 3 days |
| Records of subscription events from RevenueCat | Already processed; they no longer hold your user ID | 90 days |

Apple and Google keep their own records of your purchases and your Apple ID or Google account under their own terms. Deleting your BibleGuard account does not delete them.

<!-- REVIEW: log (7 days) and backup (up to 3 days) periods assume the Render Hobby plan and Sentry 30 days the Developer plan; the Render plan was not verified (T10). Re-check after the production plans are fixed. -->

## 6. Data that is only on your phone

Some data never leaves your phone, so we cannot delete it for you: for example the apps you chose to pause, your Screen Time or app-usage data, your blocking settings and the Bible translations you downloaded. It goes away when you **uninstall the app**.

- On iPhone, a copy of the app's data may be in your phone's own backup (for example iCloud Backup). It is removed when you delete those backups.
- On another phone that is still signed in to the deleted account, the data stays on that phone and stops syncing. Uninstall the app there too if you want it gone.

## 7. Only some of your data?

You do not have to delete your account to remove some data:

- **Synced reading data:** turn sync off in **You → Privacy**. This deletes the copy on our servers; your data stays on your phone.
- **Optional data sharing:** turn off Error reports, Usage statistics or Tracking in **You → Privacy → Data sharing**. Turning off Usage statistics or Tracking also asks PostHog or AppsFlyer to delete what they received; you can write to us too, with the IDs shown on that screen.

## 8. Questions

Write to [{{email}}](mailto:{{email}}). If you are not satisfied with our answer, you can complain to the Polish data protection authority (UODO, [uodo.gov.pl](https://uodo.gov.pl)) or to the authority in your EU country. <!-- REVIEW: contact e-mail pending -->

See also: [Privacy Policy]({{base}}/privacy) · [Support]({{base}}/support) · [Terms of Use]({{base}}/terms)
