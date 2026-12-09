---
title: "Zasady prywatności"
description: "Co aplikacja BibleGuard przechowuje o tobie, co zostaje na telefonie, kto jeszcze otrzymuje dane, jak długo i jak skorzystać z twoich praw."
updated: 2026-12-09
draft: true
---

Te zasady wyjaśniają, jakie dane osobowe przetwarzają aplikacja BibleGuard i jej serwery, w jakim celu, kto je otrzymuje, jak długo są przechowywane i jakie prawa ci przysługują. Obejmują aplikację BibleGuard na iPhone’a i Androida oraz strony pomocy i usuwania konta na tej witrynie.

W skrócie:

- **Wiele z tego, co BibleGuard wie, nigdy nie opuszcza twojego telefonu.** Wybrane aplikacje do wstrzymania, dane z funkcji Czas przed ekranem lub o użyciu aplikacji, odpowiedzi z quizu na początku i miejsce, w którym czytasz, zostają na urządzeniu.
- **Nie prosimy o imię ani adres e-mail**, by założyć konto.
- **Twoja historia czytania trafia na nasze serwery tylko wtedy, gdy się zalogujesz i włączysz synchronizację.** Najpierw pytamy o zgodę, bo w aplikacji z Biblią takie dane mogą pokazywać twoją wiarę.
- **Raporty o błędach, statystyki użytkowania i śledzenie są opcjonalne.** Każda z tych opcji jest wyłączona, dopóki jej nie włączysz, i możesz ją wyłączyć w każdej chwili.

## 1. Kim jesteśmy

Administratorem twoich danych osobowych jest:

**Oleksandr Yashchuk, jednoosobowa działalność gospodarcza**
NIP: 6793258161; REGON: 524238339
ul. Na Zjeździe 11/5, 30-527 Kraków, Polska

BibleGuard jest prowadzony z Polski, w Unii Europejskiej. W tych zasadach „my” i „nas” oznaczają administratora wskazanego powyżej.

Kontakt: [{{email}}](mailto:{{email}}). W sprawach prywatności i w swoich wnioskach wpisz w temacie „Privacy”. <!-- REVIEW: contact e-mail pending -->

<!-- REVIEW: no data protection officer is named. The earlier draft (T7) says one is probably not required for this scale; confirm. No Art. 27 representative is needed while the controller is established in the EU. -->

## 2. Czego dotyczą te zasady

- Aplikacji BibleGuard (identyfikator pakietu `com.bibleguard.app`) w [App Store](https://apps.apple.com/app/id6832543963) i [Google Play](https://play.google.com/store/apps/details?id=com.bibleguard.app).
- Naszych serwerów, które obsługują twoje konto, synchronizację i status subskrypcji.
- E-maili, które wysyłasz na nasz adres pomocy.

Apple i Google prowadzą własne sklepy, logowanie i systemy płatności. To, co robią z twoimi danymi, opisują ich własne zasady prywatności, a nie ten dokument.

## 3. Dane, które zostają na twoim telefonie

Poniższe dane są przechowywane wyłącznie na twoim urządzeniu. Żadne żądanie aplikacji nie przekazuje ich nam i żadna usługa analityczna, raportowania błędów ani atrybucji ich nie otrzymuje.

| Co | Szczegóły |
| --- | --- |
| Aplikacje, które wybierasz do wstrzymania, i aktywność blokowania | Pory blokowania, status i zdarzenia bloków oraz wszelkie zliczenia z nich wynikające (na przykład jak często otwarto wstrzymaną aplikację) zostają na telefonie. |
| iPhone: Czas przed ekranem | BibleGuard korzysta z mechanizmu Czas przed ekranem od Apple. Aplikacje wybierasz we własnym selektorze Apple, a Apple ukrywa przed BibleGuard, które to są aplikacje. Wybór nigdy nie opuszcza twojego telefonu. |
| Android: dostęp do danych o użyciu | Aby wstrzymywać wybrane aplikacje, aplikacja odczytuje na twoim telefonie, która aplikacja jest otwarta i jak długo dziś używasz każdej z nich. Jak informuje aplikacja, zanim na to zezwolisz: „Dane o użyciu zostają na tym telefonie i nigdy nie są udostępniane”. |
| Android: wyświetlanie nad innymi aplikacjami | Służy tylko do pokazywania wersetów nad otwartą aplikacją. Nic nie jest przez to zbierane ani udostępniane. |
| Twoje odpowiedzi na pytania na początku | Na przykład czas przed ekranem, cele, znajomość Biblii i przedział wiekowy. Są przechowywane w pamięci, gdy odpowiadasz, i nigdy nie są zapisywane ani wysyłane. |
| Miejsce, w którym czytasz, i ostatnie przekłady | Zapisane w bazie danych aplikacji na telefonie. |
| Treść powiadomień | Przypomnienia takie jak „Czytaj przed przewijaniem” tworzy i wyświetla telefon. |
| Teksty Biblii | World English Bible jest wbudowana w aplikację. Inne pobrane przekłady są przechowywane na telefonie. |

Jeśli korzystasz jako gość (bez logowania), zapisane wersety i seria również zostają na telefonie.

**Kopie zapasowe telefonu.** Na iPhonie lokalne bazy danych aplikacji są częścią kopii zapasowej telefonu (na przykład kopii w iCloud), która podlega twojemu kontu Apple, a nie naszemu. Dane blokowania są z tej kopii wyłączone. Na Androidzie bazy danych aplikacji i bezpieczny magazyn są wyłączone z kopii zapasowych i przenoszenia na nowe urządzenie.

## 4. Dane, które przetwarzamy, gdy korzystasz z aplikacji

### 4.1 Twoje anonimowe konto

Gdy aplikacja po raz pierwszy łączy się z naszym serwerem, rejestruje losowe ID użytkownika, które tworzy twój telefon, razem z sekretem, który telefon trzyma w bezpiecznym magazynie. Przechowujemy:

- losowe ID użytkownika, które nie jest ani twoim imieniem, ani adresem e-mail;
- jednokierunkowy skrót (SHA-256) tego sekretu oraz datę utworzenia konta;
- sesje, które utrzymują zalogowany telefon (kiedy się rozpoczęły, zakończyły lub zostały unieważnione), oraz skróty tokenów, które je odnawiają;
- ID instalacji, które tworzy twój telefon, oraz twoją platformę (iOS lub Android).

Każde żądanie do naszego serwera zawiera też wersję aplikacji.

### 4.2 Logowanie przez Apple lub Google

Logowanie jest opcjonalne. Możesz zalogować się przez Apple (na iPhonie) albo przez Google (na iPhonie i Androidzie).

- **Apple.** Aplikacja nie prosi Apple o imię ani adres e-mail. Otrzymujemy i przechowujemy ID konta, które Apple nadaje aplikacji (jego „sub”), oraz datę powiązania. Aby po usunięciu konta móc cofnąć dostęp aplikacji do twojego Apple ID, przechowujemy też token odświeżania wydany przez Apple, w postaci zaszyfrowanej (AES-256-GCM). Na iPhonie system co do zasady raz przy każdym uruchomieniu aplikacji sprawdza też u Apple, czy twoje Apple ID nadal na to zezwala, aby cię wylogować, jeśli cofnięto tę zgodę.
- **Google.** Logowanie przez Google daje aplikacji token zawierający ID twojego konta Google, imię i adres e-mail. Nasz serwer sprawdza token i zachowuje tylko ID konta („sub”) oraz datę powiązania. Nie przechowujemy twojego imienia ani adresu e-mail.

### 4.3 Synchronizacja danych o czytaniu (dane wrażliwe, tylko za twoją zgodą)

Jeśli się zalogujesz, aplikacja zapyta, czy synchronizować twoją lekturę. Synchronizacja jest wyłączona, dopóki jej nie włączysz. Jak informuje aplikacja: „Te dane mogą pokazać twoje przekonania”. Dlatego przetwarzamy je tylko za twoją wyraźną zgodą (art. 9 ust. 2 lit. a RODO).

Gdy synchronizacja jest włączona, przechowujemy przy twoim koncie:

- zapisane wersety wraz z przekładem oraz wersety, które usuwasz (jako znacznik usunięcia, by twoje inne telefony się o tym dowiedziały);
- dni czytania: dla każdego dnia i telefonu liczbę przeczytanych wersetów, czas czytania w sekundach, informację, czy osiągnięto dzienny cel, i czy ten dzień był przerwą;
- strefę czasową telefonu, wysyłaną z każdym dniem czytania. Pokazuje ona z grubsza, gdzie jesteś;
- wersety otwarte tego dnia w ramach darmowego dziennego limitu;
- wybrany przekład i twój najlepszy wynik serii;
- twój wybór dotyczący synchronizacji: czy jest włączona, na jaki tekst wyrażono zgodę i kiedy.

Synchronizację możesz wyłączyć w każdej chwili w sekcji **Ty → Prywatność**. Wyłączenie od razu usuwa kopię z naszych serwerów (kopie w backupach znikają, gdy backupy wygasają, patrz punkt 13). Dane na twoim telefonie zostają.

### 4.4 Subskrypcje i zakupy

BibleGuard Premium jest sprzedawany przez App Store i Google Play. Płatność pobiera Apple lub Google; nigdy nie widzimy danych twojej karty ani konta bankowego.

Zakupami zarządza nasz dostawca usług **RevenueCat**. Aplikacja przekazuje RevenueCat twoje losowe ID użytkownika, a oprogramowanie RevenueCat wysyła mu historię zakupów wraz z ustawieniami regionalnymi i walutą oraz potwierdzenie ze sklepu lub token zakupu każdego zakupu, które RevenueCat weryfikuje w sklepie. Aplikacja nie pozwala RevenueCat zbierać identyfikatorów urządzenia. RevenueCat prowadzi rekord klienta dla każdej instalacji, w której działa aplikacja, także dla gości.

Na naszym serwerze przechowujemy status twojej subskrypcji: uprawnienie, produkt, datę wygaśnięcia i moment, w którym RevenueCat je potwierdził, aby twoje inne telefony wiedziały, że masz Premium. Otrzymujemy też powiadomienia RevenueCat o zdarzeniach subskrypcji i przetwarzamy każde z nich jednokrotnie.

### 4.5 Przypomnienia i powiadomienia

Przypomnienia są tworzone na twoim telefonie. Jeśli się zalogujesz, włączysz synchronizację i przypomnienie o serii oraz zezwolisz na powiadomienia, aplikacja może też zarejestrować twój telefon tak, by nasz serwer wysyłał przypomnienie o serii. Wysyła wtedy na nasz serwer token push i ustawienia przypomnień: ID instalacji, platformę, strefę czasową, język, porę przypomnienia, cel serii, zaplanowane przerwy i datę wznowienia blokowania.

Aby uzyskać token push, telefon rejestruje aplikację w **Apple Push Notification service** (iPhone) lub **Google Firebase Cloud Messaging** (Android). Na Androidzie Firebase tworzy losowe ID instalacji i wysyła je do Google razem z identyfikatorami Firebase aplikacji, pakietem i wersją. Przypomnienie z serwera zawiera wyłącznie ogólny tekst.

<!-- REVIEW: per the inventory, server-sent reminders are not switched on yet; until they are, our server keeps no push token and reminders are local only. The text describes the feature as it will run. -->

### 4.6 Pobieranie przekładów Biblii

World English Bible jest wbudowana w aplikację. Inne przekłady są pobierane z hostingu plików, z którego korzystamy, **Cloudflare R2**: gdy wybierzesz przekład oraz raz po świeżej instalacji, jeśli język telefonu odpowiada przekładowi, którego nie ma w aplikacji. Każde pobranie to zwykłe żądanie jednego pliku. Nie zawiera konta, ID urządzenia ani instalacji, ani pliku cookie. Jak każdy serwer WWW, host widzi twój adres IP i żądany plik, z którego wynika, jaki przekład (a więc jaki język) wybrano.

<!-- REVIEW: Cloudflare R2 request-log retention for the edition host is not recorded in the inventory ("Unknown until the production host is chosen"). The host currently configured is an r2.dev address. -->

### 4.7 Logi naszego serwera, rejestry bezpieczeństwa i raporty o błędach

- **Logi żądań.** Dla każdego żądania nasz serwer zapisuje twój adres IP, user agenta, metodę i trasę (nigdy pełnego adresu URL ani treści żądania), ID żądania i twoje ID użytkownika. Wykorzystujemy je do wyjaśniania awarii i nadużyć.
- **Rejestr bezpieczeństwa.** Zdarzenia związane z bezpieczeństwem (na przykład logowanie, powiązanie konta lub usunięcie) z twoim ID użytkownika, ID sesji i czasem, aby badać przejęcia kont i nadużycia.
- **Raporty o błędach serwera** trafiają do **Sentry**, do regionu UE: twoje ID użytkownika, ID żądania, metoda i trasa oraz komunikat błędu i stos wywołań. Bez adresu IP, nagłówków, plików cookie, treści żądań i parametrów zapytania.
- **Rejestry usunięcia** i skrót usuniętego ID użytkownika, patrz punkt 14.

### 4.8 Gdy się z nami kontaktujesz

Jeśli do nas napiszesz, przetwarzamy twój adres e-mail, wiadomość i wszystko, co do niej dołączysz, na przykład ID pomocy, model telefonu lub wersję aplikacji, aby ci odpowiedzieć.

<!-- REVIEW: retention of support e-mails is not set in any source. The text below (section 13) uses a conservative general statement. -->

## 5. Opcjonalne udostępnianie danych

Aplikacja oferuje trzy opcjonalne wybory. Każdy jest wyłączony, dopóki go nie włączysz, w każdym kraju, a aplikacja pyta, zanim którakolwiek z tych usług się uruchomi. Telefon, który nigdy nie odpowie, nic nie wysyła. Każdy wybór możesz zmienić w dowolnym momencie w sekcji **Ty → Prywatność → Udostępnianie**, gdzie jest też przycisk **Wyłącz wszystko**.

Jak mówi aplikacja: „BibleGuard to aplikacja z Biblią, więc dane udostępniane przez »Statystyki użytkowania« lub »Śledzenie« mogą wskazywać na twoją wiarę. Włącz je tylko, jeśli się zgadzasz”. Żaden z tych wyborów nie obejmuje odpowiedzi z quizu na początku, tego, co czytasz lub zapisujesz, ani aplikacji, które blokujesz.

<!-- REVIEW: the store-answers file says a store build ships these purposes only after a release-build test shows each can be granted and withdrawn independently. Confirm the shipping build offers them before publishing. -->

| Wybór | Usługa | Co jest wysyłane | Co nie jest wysyłane |
| --- | --- | --- | --- |
| **Raporty o błędach** | Sentry (region UE) | Oczyszczony raport o błędzie w aplikacji: typ błędu, własne miejsca w kodzie aplikacji, wersja i numer kompilacji aplikacji, platforma oraz ID i czas raportu. | Komunikat błędu, jakiekolwiek ID użytkownika, dane urządzenia ani twój adres IP (Sentry ma polecone go nie zachowywać). |
| **Statystyki użytkowania** | PostHog, region UE | Pięć zdarzeń: otwarcie aplikacji, wyświetlenie ekranu subskrypcji, rozpoczęcie zakupu, wynik zakupu (dokonany, anulowany, oczekujący, nieudany) i wynik przywracania; wersja aplikacji i systemu; losowe ID, które oprogramowanie PostHog tworzy dla tej instalacji. | Jakiekolwiek ID konta, profil osoby, ustalanie lokalizacji, nagrywanie ekranu ani tekst wpisany przez ciebie. |
| **Śledzenie** (atrybucja instalacji) | AppsFlyer | Informacja, że aplikację zainstalowano i otwarto, wraz z ID tej instalacji nadanym przez AppsFlyer, danymi aplikacji i urządzenia, typem sieci i, na Androidzie, referrerem instalacji z Google Play. AppsFlyer ustala przybliżoną lokalizację na podstawie twojego adresu IP. Na iPhonie, tylko jeśli dodatkowo stukniesz „Zezwól” w prośbie Apple o śledzenie: identyfikator reklamowy (IDFA) i identyfikator dostawcy (IDFV). | Na Androidzie ID reklamowe, Android ID ani dane karty SIM. Aplikacja nie wysyła do AppsFlyer zakupów, ID konta ani danych o czytaniu. |

Każda z tych usług widzi też adres IP twojego telefonu, jak przy każdym żądaniu w internecie.

**Śledzenie i RevenueCat.** Gdy Śledzenie jest włączone, aplikacja przekazuje RevenueCat ID instalacji z AppsFlyer, aby zdarzenia okresu próbnego i subskrypcji można było przypisać do instalacji. Tam, gdzie to połączenie jest włączone w RevenueCat, RevenueCat może wysyłać te zdarzenia do AppsFlyer razem z tym ID i twoim losowym ID użytkownika. Wyłączenie Śledzenia czyści to ID.

<!-- REVIEW: per the inventory, the RevenueCat-to-AppsFlyer integration stays off until a device test passes, and whether AppsFlyer passes attribution data to ad networks is an open point for the owner. Disclosed here as the more complete statement. -->

**Raporty instalacji od Apple.** Dla instalacji, które pochodzą z reklamy, Apple samo wysyła do AppsFlyer kopie swoich raportów instalacji (SKAdNetwork i AdAttributionKit). Wysyła je iOS, a nie aplikacja; nie zawierają one identyfikatora ciebie ani twojego telefonu i nie zależą od twoich wyborów w aplikacji.

**Wyłączenie wyboru.** Usługa przestaje działać. W przypadku Statystyk użytkowania i Śledzenia aplikacja prosi też nasz serwer, by PostHog lub AppsFlyer usunęły to, co otrzymały pod użytym ID. Dostawcy kończą usuwanie we własnym czasie, a danych już ujętych w raportach nie da się cofnąć. Możesz też poprosić nas e-mailem; ekran Udostępnianie pokazuje twoje ID z przyciskiem Udostępnij, który pomaga nam je znaleźć.

## 6. Cele i podstawy prawne

| Cel | Dane | Podstawa prawna (RODO) |
| --- | --- | --- |
| Prowadzenie konta, utrzymanie logowania, logowanie przez Apple lub Google | Punkty 4.1, 4.2 | Wykonanie umowy z tobą (art. 6 ust. 1 lit. b) |
| Synchronizacja historii czytania między telefonami | Punkt 4.3 | Twoja wyraźna zgoda (art. 9 ust. 2 lit. a i art. 6 ust. 1 lit. a) |
| Sprzedaż i przywracanie Premium, pokazywanie statusu subskrypcji | Punkt 4.4 | Umowa (art. 6 ust. 1 lit. b) |
| Przypomnienia o serii wysyłane z serwera | Punkt 4.5 | Umowa (art. 6 ust. 1 lit. b), tylko dopóki twoja zgoda na synchronizację jest włączona |
| Dostarczanie wybranego przekładu | Punkt 4.6 | Umowa (art. 6 ust. 1 lit. b) |
| Rejestr bezpieczeństwa, logi żądań, raporty o błędach serwera | Punkt 4.7 | Nasz prawnie uzasadniony interes w zapewnieniu bezpieczeństwa i działania usługi (art. 6 ust. 1 lit. f) |
| Niedopuszczenie do ponownego użycia usuniętego ID użytkownika | Punkt 14 | Prawnie uzasadniony interes (art. 6 ust. 1 lit. f) |
| Odnotowanie, że usunięcie konta zostało wykonane | Punkt 14 | Obowiązek prawny rozpatrzenia i udokumentowania twojego wniosku (art. 6 ust. 1 lit. c, art. 12 ust. 3) |
| Odpowiadanie na twoje wiadomości | Punkt 4.8 | Umowa lub nasz prawnie uzasadniony interes w udzieleniu odpowiedzi (art. 6 ust. 1 lit. b lub f) |
| Raporty o błędach, statystyki użytkowania, śledzenie | Punkt 5 | Twoja zgoda (art. 6 ust. 1 lit. a); ponieważ dane z aplikacji z Biblią mogą wskazywać na twoją wiarę, prosimy o nią jako o zgodę wyraźną (art. 9 ust. 2 lit. a) |

Zgodę możesz wycofać w każdej chwili, równie łatwo, jak ją wyrażasz. Wycofanie nie wpływa na przetwarzanie, które odbyło się wcześniej.

<!-- REVIEW: legal bases follow decision T7 and the inventory; needs the customer's legal review, including whether the Art. 9(2)(a) framing for usage statistics and tracking is the chosen position (store-answers "Open" item) and the basis for Apple's install postbacks, which the inventory leaves unsettled. -->

## 7. Kto otrzymuje dane

Nie sprzedajemy twoich danych osobowych. Udostępniamy je tylko wymienionym niżej dostawcom, którzy działają w naszym imieniu (podmioty przetwarzające), chyba że napisano inaczej.

| Odbiorca | Rola | Co otrzymuje | Lokalizacja |
| --- | --- | --- | --- |
| Render | Hosting naszego serwera, workera i bazy danych | Wszystko z punktów od 4.1 do 4.5 i 4.7, co jest przechowywane na naszym serwerze | Frankfurt, Niemcy (UE) |
| RevenueCat | Zarządzanie subskrypcjami | Twoje losowe ID użytkownika, historia zakupów i potwierdzenia ze sklepów; twoje ID z AppsFlyer, gdy Śledzenie jest włączone | Stany Zjednoczone |
| Sentry | Raporty o błędach (serwera i aplikacji, jeśli na to zezwolisz) | Punkt 4.7 i punkt 5 | Region UE |
| PostHog | Statystyki użytkowania, tylko jeśli na nie zezwolisz | Punkt 5 | Region UE |
| AppsFlyer | Atrybucja instalacji, tylko jeśli zezwolisz na Śledzenie | Punkt 5 | Może być poza EOG <!-- REVIEW: AppsFlyer data location not recorded in the sources --> |
| Cloudflare (R2) | Hosting plików z przekładami Biblii | Twój adres IP i żądany plik (punkt 4.6) | Może być poza EOG <!-- REVIEW: R2 bucket location not recorded --> |
| Google (Firebase Cloud Messaging) | Dostarczanie powiadomień push na Androidzie | ID instalacji Firebase, identyfikatory aplikacji, token push, tekst przypomnienia | Może być poza EOG |
| Apple (Push Notification service) | Dostarczanie powiadomień push na iPhonie | Token urządzenia, tekst przypomnienia | Może być poza EOG |
| Apple i Google, jako sklepy i dostawcy logowania | Niezależni administratorzy | Twoje zakupy, twoje Apple ID lub konto Google i twoje logowanie, według ich własnych zasad prywatności | Ich własne warunki |

Możemy też ujawnić dane, gdy wymaga tego prawo, na przykład sądowi lub organowi na podstawie ważnego nakazu.

## 8. Przekazywanie danych za granicę

Nasz serwer i baza danych są hostowane w UE (Frankfurt), a Sentry i PostHog otrzymują dane w swoich regionach UE. Niektórzy dostawcy, tacy jak RevenueCat, Cloudflare, AppsFlyer, Apple i Google, mogą przetwarzać dane poza Europejskim Obszarem Gospodarczym, w tym w Stanach Zjednoczonych. Gdy tak jest, opieramy się na decyzjach Komisji Europejskiej stwierdzających odpowiedni stopień ochrony (w tym na unijno-amerykańskich Ramach Ochrony Danych dla certyfikowanych firm) lub na standardowych klauzulach umownych zatwierdzonych przez Komisję. Możesz poprosić nas o kopię odpowiednich zabezpieczeń.

<!-- REVIEW: confirm, per provider, which mechanism applies (DPF certification or SCCs in its DPA) and that a DPA is signed with each processor. Not recorded in the sources. -->

## 9. Uprawnienia telefonu

| Uprawnienie | Platforma | Po co |
| --- | --- | --- |
| Czas przed ekranem (Family Controls) | iPhone | Aby wstrzymywać wybrane aplikacje. Apple ukrywa przed aplikacją, które aplikacje zostały wybrane. |
| Dostęp do danych o użyciu | Android | Aby widzieć na telefonie, która aplikacja jest otwarta i jak długo dziś używasz każdej z nich. |
| Wyświetlanie nad innymi aplikacjami | Android | Aby pokazywać wersety nad wstrzymaną aplikacją. |
| Działanie w tle (bateria) | Android | Aby bloki nadal działały. Usługa w tle czuwa nad wstrzymanymi aplikacjami, gdy ekran jest włączony. |
| Powiadomienia | Obie | Przypomnienia i informacje o odblokowaniu. Opcjonalne. |
| Śledzenie (App Tracking Transparency) | iPhone | Pytamy tylko wtedy, gdy włączysz Śledzenie. |

Aplikacja nie prosi o dostęp do kontaktów, lokalizacji ani zdjęć.

## 10. Zautomatyzowane decyzje

Nie podejmujemy wobec ciebie decyzji opartych wyłącznie na zautomatyzowanym przetwarzaniu, które wywoływałyby skutki prawne lub w podobny sposób istotnie na ciebie wpływały.

## 11. Dzieci

BibleGuard jest przeznaczony dla osób w wieku 13 lat i starszych. Świadomie nie zbieramy danych osobowych od dzieci poniżej 13. roku życia. Jeśli uważasz, że dziecko poniżej 13 lat przekazało nam dane, napisz do nas, a je usuniemy.

Jeśli masz mniej niż 16 lat lub jesteś poniżej wieku zgody cyfrowej w swoim kraju, poproś rodzica lub opiekuna o zgodę, zanim włączysz synchronizację lub opcjonalne udostępnianie danych.

<!-- REVIEW: age 13+ is decided (T7). Poland and several EU countries set 16 as the age for consent to online services (Art. 8 GDPR); confirm how consent-based features should be described for 13–15-year-olds. -->

## 12. Bezpieczeństwo

- Cały ruch między aplikacją a naszym serwerem korzysta z HTTPS.
- Sekret twojego telefonu i tokeny sesji są przechowywane w iOS Keychain lub Android Keystore.
- Nasz serwer przechowuje tylko skróty sekretów i tokenów oraz token odświeżania Apple w postaci zaszyfrowanej.
- Treść żądań, tokeny i sekrety nigdy nie są zapisywane w logach.
- Dostęp do serwerów i paneli dostawców mają tylko osoby prowadzące usługę.

Żaden system nie jest w pełni bezpieczny. Jeśli naruszenie zagrozi twoim prawom, powiadomimy ciebie i organ nadzorczy zgodnie z prawem.

## 13. Jak długo przechowujemy dane

| Dane | Okres przechowywania |
| --- | --- |
| Konto (losowe ID użytkownika, skrót sekretu), powiązane ID konta Apple lub Google, status subskrypcji | Dopóki istnieje twoje konto |
| Zsynchronizowane dane o czytaniu (zapisane wersety, dni czytania, ustawienia) | Do wyłączenia synchronizacji lub usunięcia konta |
| Wersety otwarte w ramach darmowego dziennego limitu (zsynchronizowane) | 32 do 33 dni; usuwane od razu po wyłączeniu synchronizacji |
| Znaczniki usunięcia zapisanych wersetów | Do wyłączenia synchronizacji lub usunięcia konta, najwyżej 400 dni |
| Sesje | Do 30 dni po zakończeniu lub unieważnieniu sesji |
| Zużyte tokeny odnowienia (w postaci skrótów) | 60 dni od ich utworzenia |
| Rejestracja instalacji i tokenu push | Instalacja: dopóki istnieje konto. Token push: do wylogowania, wyłączenia przypomnienia lub synchronizacji albo zakończenia sesji |
| Zapis każdego przypomnienia wysłanego z serwera | 8 dni |
| Rejestr bezpieczeństwa | 1 rok, także po usunięciu konta |
| Logi żądań i zadań (Render) | 7 dni |
| Raporty o błędach (Sentry) | 30 dni |
| Statystyki użytkowania (PostHog) | Do 1 roku, chyba że usunięto je wcześniej na wniosek |
| Dane śledzenia (AppsFlyer) | Zgodnie z ustawieniami naszego konta AppsFlyer, chyba że usunięto je na wniosek |
| Rekord klienta w RevenueCat | Do usunięcia twojego konta |
| Zdarzenia subskrypcji z RevenueCat | Szczegóły do czasu przetworzenia; sam zapis, bez twojego ID użytkownika, 90 dni |
| Kopie zapasowe bazy danych | Do 3 dni |
| E-maile do pomocy | Tak długo, jak potrzeba do rozpatrzenia sprawy, a potem usuwane, chyba że potrzebujemy ich, by wykazać, jak ją załatwiliśmy |

Jeśli nigdy się nie zalogujesz i przestaniesz korzystać z aplikacji, nasz serwer zachowa rekord twojego losowego ID użytkownika, ale nie rejestrację twojego telefonu, która jest usuwana około 90 dni po ostatnim użyciu aplikacji. Usunięcie konta (punkt 14) usuwa też ten rekord.

<!-- REVIEW: Render log retention (7 days) and backup window (3 days) assume the Hobby plan; the plan in the Render account was not verified (T10). Sentry 30 days assumes the Developer plan; PostHog "1 year" is the organisation setting checked on 22.11 (T10). AppsFlyer retention and support e-mail retention are not recorded in any source. -->

## 14. Usuwanie konta

Konto możesz w każdej chwili usunąć w aplikacji: **Ty → Konto → Usuń konto**. Pełne kroki i możliwość usunięcia e-mailem znajdziesz na stronie [Usuń swoje konto]({{base}}/delete-account).

Usunięcie kasuje twoje konto i, w jednym kroku, sesje, powiązane konto Apple lub Google, zsynchronizowane dane o czytaniu, instalacje i status subskrypcji na naszym serwerze. Po kilku minutach usuwamy twój rekord klienta w RevenueCat i cofamy dostęp aplikacji do twojego Apple ID. Usunięcie konta wyłącza też opcjonalne udostępnianie danych na telefonie i prosi PostHog oraz AppsFlyer o usunięcie tego, co otrzymały.

Niektóre zapisy zostają na ograniczony czas: rejestr bezpieczeństwa (1 rok), zapis, że usunięcie zostało wykonane (1 rok po jego zakończeniu), krótkotrwałe zadania w tle (do 14 dni), logi i kopie zapasowe do czasu ich wygaśnięcia oraz jednokierunkowy skrót usuniętego ID użytkownika, zachowany po to, by nikt inny nigdy nie mógł przejąć tego ID. Skrót nie może zostać z tobą powiązany.

Usunięcie konta nie anuluje subskrypcji. Najpierw anuluj ją w App Store lub Google Play (zobacz [Pomoc]({{base}}/support)).

## 15. Twoje prawa

Na mocy RODO masz prawo do:

- **dostępu** do swoich danych i otrzymania kopii;
- **sprostowania** nieprawidłowych danych;
- **usunięcia** swoich danych;
- **ograniczenia** przetwarzania;
- **przenoszenia danych**, które nam przekazujesz na podstawie umowy lub zgody;
- **sprzeciwu** wobec przetwarzania opartego na naszym prawnie uzasadnionym interesie;
- **wycofania zgody** w każdej chwili, w aplikacji lub pisząc do nas;
- **wniesienia skargi** do organu nadzorczego (punkt 17).

Aby skorzystać z prawa, napisz na [{{email}}](mailto:{{email}}) z tematem „Privacy”. Ponieważ nie znamy twojego imienia ani adresu e-mail, podaj swoje **ID pomocy** (zobacz [Pomoc]({{base}}/support)), byśmy mogli znaleźć twoje konto; możemy też poprosić o dalszy dowód, że konto jest twoje, na przykład numer zamówienia zakupu. Odpowiadamy w ciągu miesiąca; jeśli wniosek jest złożony, możemy ten termin przedłużyć o kolejne dwa miesiące i wyjaśnimy dlaczego. <!-- REVIEW: contact e-mail pending -->

<!-- REVIEW: the internal support procedure (support-data-requests.md) currently sends no copy of account data until the app offers one, and binds a person to an account only by a store order ID plus a reply from the Apple or Google account's e-mail. The one-month answer is the GDPR Art. 12(3) duty; align the procedure or this text before publishing. -->

## 16. Zmiany tych zasad

Możemy zaktualizować te zasady, gdy zmieni się aplikacja lub prawo. Data na górze pokazuje najnowszą wersję. Jeśli zmiana jest dla ciebie istotna, na przykład nowy rodzaj danych lub nowy odbiorca, poinformujemy cię o niej w aplikacji, zanim wejdzie w życie, i poprosimy ponownie o zgodę tam, gdzie wymaga tego prawo.

## 17. Kontakt i skargi

Napisz na [{{email}}](mailto:{{email}}) (temat „Privacy”) lub listownie na adres: Oleksandr Yashchuk, ul. Na Zjeździe 11/5, 30-527 Kraków, Polska. <!-- REVIEW: contact e-mail pending -->

Możesz też złożyć skargę do polskiego organu nadzorczego, Prezesa Urzędu Ochrony Danych Osobowych (UODO), ul. Stawki 2, 00-193 Warszawa, [uodo.gov.pl](https://uodo.gov.pl), lub do organu w kraju UE, w którym mieszkasz lub pracujesz.

<!-- REVIEW: UODO street address (ul. Stawki 2, 00-193 Warszawa) is general knowledge, not from the brief; verify or remove. -->

Zobacz też: [Regulamin]({{base}}/terms) · [Pomoc]({{base}}/support) · [Usuń swoje konto]({{base}}/delete-account)
