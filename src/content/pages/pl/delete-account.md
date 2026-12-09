---
title: "Usuń swoje konto BibleGuard"
description: "Jak usunąć konto BibleGuard i dane w aplikacji lub e-mailem, co jest usuwane, co zostaje i na jak długo."
updated: 2026-12-09
draft: true
---

Ta strona wyjaśnia, jak usunąć konto w **BibleGuard**, aplikacji do czytania Biblii i wstrzymywania aplikacji, którą publikuje **Oleksandr Yashchuk, jednoosobowa działalność gospodarcza** (Kraków, Polska), oraz co dzieje się z twoimi danymi.

Konto możesz usunąć na dwa sposoby: w aplikacji, co działa od razu, albo e-mailem.

## 1. Zanim zaczniesz: anuluj subskrypcję

**Usunięcie konta nie anuluje BibleGuard Premium.** Subskrypcje rozlicza Apple lub Google, więc jeśli twoja się odnawia, najpierw ją anuluj:

- iPhone: [Cancel a subscription from Apple](https://support.apple.com/en-us/118428)
- Android: [Cancel, pause, or change a subscription on Google Play](https://support.google.com/googleplay/answer/7018481)

Odinstalowanie aplikacji też nie anuluje subskrypcji i nie usuwa konta.

## 2. Usuń konto w aplikacji

1. Otwórz BibleGuard i przejdź do zakładki **Ty**.
2. Przewiń do sekcji **Konto** i stuknij **Usuń konto**.
3. Przeczytaj komunikat i stuknij **Usuń konto**, by potwierdzić. Jeśli masz Premium, okno oferuje też **Zarządzaj subskrypcją**, by można było najpierw anulować płatności.

Konto zostaje usunięte od razu, a aplikacja zaczyna od nowa. Jeśli aplikacja pokaże komunikat **„Nie udało się usunąć konta”**, sprawdź połączenie i spróbuj ponownie; nic nie zostało usunięte. Jeśli pokaże **„Nie potwierdzono usunięcia”**, wyświetli twoje ID pomocy: prześlij je nam, a sprawdzimy i dokończymy usuwanie.

Działa to niezależnie od tego, czy się zalogowano, czy korzystasz z BibleGuard jako gość.

## 3. Usuń konto e-mailem

Jeśli nie masz już aplikacji, możesz poprosić nas o to e-mailem.

1. W aplikacji, jeśli jeszcze możesz, znajdź swoje **ID pomocy**: otwórz zakładkę **Ty**, przewiń na dół i stuknij wiersz z nazwą aplikacji i wersją. Otworzy się arkusz udostępniania z ID.
2. Napisz na **[{{email}}](mailto:{{email}})** z tematem **„Delete account”**. Podaj swoje ID pomocy i napisz, czy korzystano z iPhone’a, czy z Androida. <!-- REVIEW: contact e-mail pending -->
3. Nie znamy twojego imienia ani adresu e-mail, więc możemy poprosić o dowód, że konto jest twoje, na przykład numer zamówienia z potwierdzenia z App Store lub Google Play albo odpowiedź z adresu e-mail konta Apple lub Google, przez które się logowano.
4. Gdy konto zostanie usunięte, potwierdzimy to e-mailem.

Prośby o usunięcie e-mailem realizujemy **w ciągu 30 dni, zwykle w ciągu kilku dni**. Na każdy e-mail odpowiadamy w ciągu 2 dni roboczych.

<!-- REVIEW: decision T9 says e-mail deletion needs the Support ID and confirmation from the same address; the internal support procedure (support-data-requests.md) requires both a matching store order ID and a reply from the Apple/Google account's e-mail, and says a person with no purchase cannot be verified by e-mail. The text names both as examples; align the procedure and this page. -->

## 4. Co jest usuwane

Gdy twoje konto zostaje usunięte, z naszych serwerów od razu, w jednym kroku, kasowane jest:

- twoje konto: jego losowe ID użytkownika i skrót sekretu twojego telefonu;
- twoje sesje i tokeny logowania;
- ID powiązanego konta Apple lub Google;
- zsynchronizowane dane o czytaniu: zapisane wersety, dni czytania, wersety otwarte w ramach darmowego dziennego limitu, wybrany przekład i najlepszy wynik serii oraz wybór dotyczący synchronizacji;
- zarejestrowane telefony i tokeny push oraz zapis wysłanych przypomnień;
- status twojej subskrypcji.

Następnie, po kilku minutach:

- usuwany jest twój rekord klienta w **RevenueCat**, naszym dostawcy subskrypcji (z automatycznymi ponowieniami aż do skutku);
- jeśli logowano się przez Apple, cofany jest dostęp aplikacji do twojego Apple ID;
- opcjonalne udostępnianie danych zostaje wyłączone na telefonie, a my prosimy **PostHog** i **AppsFlyer** o usunięcie tego, co otrzymały z tej aplikacji pod ID używanymi przez twój telefon (tylko jeśli włączono Statystyki użytkowania lub Śledzenie). PostHog kończy usuwanie w ciągu około dwóch tygodni i przechowuje kopie zapasowe jeszcze około dwóch tygodni; AppsFlyer działa we własnym tempie.

Na telefonie, z którego usunięto konto, aplikacja kasuje zapisane wersety, historię czytania, serię i ustawienia i zaczyna od nowa jako nowy gość.

## 5. Co zostaje i na jak długo

| Co | Dlaczego | Jak długo |
| --- | --- | --- |
| Wpisy rejestru bezpieczeństwa (twoje ID użytkownika, ID sesji, typ i czas zdarzeń bezpieczeństwa) | Aby badać przejęcia kont i nadużycia | 1 rok od zdarzenia |
| Zapis usunięcia (twoje ID użytkownika, kiedy o nie poproszono i kiedy zakończono) | Aby dokończyć i udowodnić usunięcie | 1 rok po zakończeniu usunięcia |
| Jednokierunkowy skrót usuniętego ID użytkownika, bez niczego więcej | Aby nikt inny nie mógł nigdy przejąć tego ID | Bezterminowo; nie da się go powiązać z tobą |
| Zadania w tle, które przeprowadzają usunięcie | Aby dokończyć powyższe kroki | Do 14 dni |
| Zaszyfrowany token logowania Apple | Aby cofnąć dostęp aplikacji do twojego Apple ID | Do potwierdzenia cofnięcia przez Apple, a potem 1 dzień |
| Logi serwera (adres IP, user agent, ID użytkownika) | Logów nie edytuje się po zapisaniu | Do wygaśnięcia, 7 dni |
| Raporty o błędach (Sentry) | Raporty już wysłane | Do wygaśnięcia, 30 dni |
| Kopie zapasowe bazy danych | Kopii zapasowych nie da się edytować | Do wygaśnięcia, do 3 dni |
| Zapisy zdarzeń subskrypcji z RevenueCat | Już przetworzone; nie zawierają już twojego ID użytkownika | 90 dni |

Apple i Google przechowują własne zapisy twoich zakupów oraz twojego Apple ID lub konta Google według własnych warunków. Usunięcie konta BibleGuard ich nie usuwa.

<!-- REVIEW: log (7 days) and backup (up to 3 days) periods assume the Render Hobby plan and Sentry 30 days the Developer plan; the Render plan was not verified (T10). Re-check after the production plans are fixed. -->

## 6. Dane, które są tylko na telefonie

Część danych nigdy nie opuszcza twojego telefonu, więc nie możemy ich usunąć za ciebie: na przykład wybrane do wstrzymania aplikacje, dane z funkcji Czas przed ekranem lub o użyciu aplikacji, ustawienia blokowania i pobrane przekłady Biblii. Znikają, gdy **odinstalujesz aplikację**.

- Na iPhonie kopia danych aplikacji może znajdować się w kopii zapasowej telefonu (na przykład w iCloud). Zniknie, gdy usuniesz te kopie.
- Na innym telefonie, który nadal jest zalogowany na usunięte konto, dane zostają na tym telefonie i przestają się synchronizować. Odinstaluj tam aplikację, jeśli chcesz, by zniknęły.

## 7. Tylko część danych?

Nie musisz usuwać konta, by usunąć część danych:

- **Zsynchronizowane dane o czytaniu:** wyłącz synchronizację w **Ty → Prywatność**. Usuwa to kopię z naszych serwerów; dane zostają na twoim telefonie.
- **Opcjonalne udostępnianie danych:** wyłącz Raporty o błędach, Statystyki użytkowania lub Śledzenie w **Ty → Prywatność → Udostępnianie**. Wyłączenie Statystyk użytkowania lub Śledzenia prosi też PostHog lub AppsFlyer o usunięcie tego, co otrzymały; możesz też napisać do nas, podając ID widoczne na tym ekranie.

## 8. Pytania

Napisz na [{{email}}](mailto:{{email}}). Jeśli nie satysfakcjonuje cię nasza odpowiedź, możesz złożyć skargę do polskiego organu ochrony danych (UODO, [uodo.gov.pl](https://uodo.gov.pl)) lub do organu w swoim kraju UE. <!-- REVIEW: contact e-mail pending -->

Zobacz też: [Zasady prywatności]({{base}}/privacy) · [Pomoc]({{base}}/support) · [Regulamin]({{base}}/terms)
