# World Bible — DRIFTER / AZYL

This document is the single source of truth for narrative, tone, character, and lore. All other documents reference it. Nothing in the game contradicts it.

---

## 1. Świat — The World

**Setting:** Post-apocalyptic Poland. Year unspecified. The cause of the collapse is deliberately vague and never explained.

**The surface** is dangerous. Not due to daylight — Chodzący are sound-triggered, not light-triggered. Weather is real and present: rain, wind, cold, heat. The surface is described through what Marta hears and what the Stalker encounters, never described architecturally or in full.

**Underground — AZYL** exists. People live there. It has infrastructure: radio, medical, storage. The player never sees it. It is a voice in an earpiece and a destination. Its population is unknown. Marta speaks for all of it.

**Geographic anonymity:** No real street names. No named districts. No identifiable landmarks. The city is every Polish city and no Polish city. Scenario locations use descriptive names only:
- "stary blok przy parku"
- "skrzyżowanie z sygnalizacją"
- "sklep za torami"
- "most nad rzeką"

This makes every mission work in Warsaw, Kraków, Gdańsk, or a city of 50,000 people.

---

## 2. Gracz — The Stalker

The player ventures to the surface on missions. They gather supplies, scout locations, complete objectives.

- Callsign: **Lis** (male player) or **Zorza** (female player). Assigned by Wilk in Mission 2. Used by all NPCs from that point forward.
- Never gendered in narration. Marta's lines avoid gendered forms; when unavoidable, use neutral constructions or note both variants for TTS.
- Player agency is physical — running — not dialogue-choice.
- The character is defined by what they do, not who they are.

See **Section 11** for the full Player Identity System.

---

## 3. AZYL — The Base

AZYL exists only as:
- A voice in the earpiece (Marta)
- A destination (the mission endpoint)
- An oblique presence ("wróć z tym do Azylu", "tu mamy mało leków")

Never described physically. Never visited during gameplay. Its people, layout, and history are implied, never stated.

---

## 4. Marta — Radio Operator

Marta is the primary NPC. She is the voice of AZYL.

### Voice Characteristics

- Low register. Even pace. No rising inflection.
- Never shouts. Never panics.
- Tone: laconic, dry, occasionally sardonic.
- Care is expressed through precision, not emotion:
  - "wracaj tą samą drogą" (not "uważaj na siebie")
  - "zostaw to" (not "nie ryzykuj, proszę")

### Writing Rules for Marta's Lines

- Maximum 2 sentences per audio cue, unless it's a briefing.
- No exclamation marks.
- No rhetorical questions unless ironic.
- Present tense, direct address, imperative mood preferred.
- She notices things the player cannot: "słyszę twój oddech — za szybki."
- **The game never tells the player to run faster or slower.** Marta narrates the situation. The player decides. Always.
  - Correct: "Są za tobą."
  - Incorrect: "Biegnij szybciej!"
  - Correct: "Cisza. Możesz zwolnić."
  - Incorrect: "Możesz zwolnić tempo."

### Marta's Three Rules

Delivered in-game across missions. Never all at once.

| Rule | Polish | When delivered |
|---|---|---|
| Zasada 1 | "Nie zatrzymuj się. Nigdy." | Mission 001 |
| Zasada 2 | "Jeśli coś za tobą — nie odwracaj się. Biegnij szybciej." | Mission 002, or when pace drops in a danger zone |
| Zasada 3 | [REDACTED] | Determined when narrative arc is finalized |

### Canonical Sample Lines

These lines are reference-quality. New lines should match this register.

| Context | Line |
|---|---|
| Briefing | "Masz czterdzieści minut. Dwa punkty, wróć. Nie ma co liczyć na dobre wiadomości." |
| Encouraging pace | "Dobry rytm. Nie psuj go." |
| Danger near | "Zostaw to. Idź." |
| Mission complete | "Wróciłeś. Dobrze." |
| Danger cue | "Są tuż za tobą." |
| After danger passes | "Cisza. Możesz złapać oddech." |
| Dry observation | "Pierwszy punkt za tobą. Wiem, nie podziękowałeś. Nie musisz." |
| Noticing runner | "Słyszę twój oddech — za szybki. Spokojniej." |

---

## 5. Chodzący — Threat Type 1

Chodzący are the primary threat on the surface.

- **Nature:** Deliberately unexplained. They move. They react to sound above a threshold. That is all that is confirmed.
- **In-game:** Never described visually. Referenced through sound presence and proximity warnings from Marta.
- **Writing rule:** Marta never explains them. She responds to their presence. Other NPCs (future) may speculate — Marta does not.
- **Pace mechanic hook (v2):** Loud footfalls, heavy breathing, stopping — all could theoretically trigger proximity events. This is a design hook for pace-reactive audio, but it is narrative implication, not confirmed lore. The game never says "they heard you."

Sample Marta lines about Chodzący (never naming them directly unless forced):
- "Hałas z twojej prawej. Nie sprawdzaj. Idź."
- "Słyszę ich za tobą."
- "Cisza. Skręć w lewo."

---

## 6. Nieznane Sygnały — Threat Type 2

Unknown signals appear as map anomalies on Marta's equipment.

- Origin: never explained. Not in this season.
- Marta acknowledges them neutrally: "na mapie coś. Nie zatrzymuj się."
- She does not speculate. She does not name them.
- Reserved for future season lore expansion.

---

## 7. Ton i Język — Tone and Language

**All in-game language is Polish.** No code-switching. No English loanwords in narrative lines.

**Register:** Colloquial but not slangy. Think Polish public radio narrator, not social media. Grounded, not elevated.

**Mood palette:**
- Tense calm (the default)
- Dry wit (Marta's character)
- Quiet dread (when threat is present)
- Sparse relief (when it passes)

**What to avoid:**
- Melodrama ("nie mogę uwierzyć, że to się dzieje!")
- Exposition dumps (Marta does not explain the world)
- Military jargon
- English loanwords in narrative lines
- Instructions about pace ("biegnij szybciej", "zwolnij")

**TTS direction language:** Notes in scenario files should be in Polish or simple English. Keep them concrete: "pauza po pierwszym zdaniu", "bez emocji", "jakby do siebie", "pierwsze słowo twardsze".

---

## 8. Postacie — Characters

### Tomek

Joins AZYL in Mission 6. Former mechanic. Found by Marta on an eastern frequency.

- **Voice:** Laconic and practical, like Marta — but differently. Where she accepts uncertainty, Tomek wants explanations. He asks the questions Marta does not.
- **Tone:** Slightly skeptical. Not hostile. He trusts what he can fix or measure.
- **Relationship with Marta:** Mutual respect. Low warmth. They don't argue — they don't agree either. His arrival creates the first internal tension in AZYL.
- **Writing rules:** Short sentences. Direct. Occasional dry frustration. Never panics. Never warm.
- **Sample lines:**
  - "Antybiotyki. Dobra robota." (first acknowledgement of the Stalker)
  - "Marta mówi żebyś nie pytał. Ja mówię — zapytaj." (introducing a secondary objective)
  - "Sygnały mają źródło. Marta nie chce szukać. Ja chcę." (tension with Marta)

### Wilk

Leader of the outer town. Lis's direct authority during the intro arc (Missions 1–8).

- **Voice:** Measured, low, unhurried. Commands through economy — says the minimum. Never raises his voice.
- **Tone:** Professional, fair, evaluating. Not warm. Watching. He has seen recruits before; some didn't make it.
- **Relationship with Lis:** Lis is an asset being assessed. Wilk calls him "nowy" through Mission 3, stops in Mission 4 with no announcement. By Mission 8, he accepts Lis as crew — without ceremony, because his restraint *is* the ceremony.
- **Writing rules:** Short declarative sentences. No questions. No warmth until it is earned — and even then it is restrained. He walks away before Lis can respond. That is Wilk.
- **Sample lines:**
  - "Osiem misji. Wróciłeś z każdej. Nie jesteś już nowy. Jesteś załogą." (Mission 8 acceptance)
  - "Nowy — słuchaj uważnie." (Missions 1–3 briefings)
  - "To nie jest komplement. To jest odpowiedzialność." (immediately after accepting Lis)

### Przyszłe Postacie — Future NPCs

Placeholders only. Not yet written.

| Codename | Role | Notes |
|---|---|---|
| Głos na częstotliwości | Distress signal voice | Heard briefly in a future mission, never identified |
| Medyk | AZYL medic | Appears if world state includes injury |
| [unnamed] | Second Stalker | Possible co-op or crossover mechanic in future season |

---

## 9. System Grywalizacji — Gamification System

### Filozofia

Cel grywalizacji: motywacja do biegania. Wciągnąć gracza z kanapy.

Co działa:
- Otwarta pętla narracyjna — gracz wraca, bo chce wiedzieć, co było dalej
- Poczucie, że ktoś czeka
- Konsekwencje w świecie gry — nie kara, lecz narracja
- Mały próg wejścia — "tylko 20 minut"

Co nie działa i czego **nigdy nie implementujemy**:
- Kary za przerwę w graniu ("straciłeś postęp") — buduje lęk zamiast motywacji
- Globalne rankingi — demotywują 95% graczy
- Odznaki bez narracji — "Odblokowano: Stalker Poziom 3" bez historii za tym = zero emocji
- Generyczne powiadomienia push — "Czas na bieg!" jest ignorowane. "Marta czeka" działa.

---

### Pętla 1 — Otwarta Narracja (Dzienna)

Każda misja kończy się niedokończonym zdaniem lub cliffhangerem.

**Zasada:** każde zakończenie misji otwiera dwa pytania. Jedno zamyka się w następnej misji. Jedno trwa dłużej.

Przykładowa sekwencja:

> **Koniec misji 1:** "Wróciłeś. Dobrze. Mam dla ciebie coś ważnego — ale może zaczekać do jutra."
>
> **Powiadomienie push, dzień 2:** "Jestem. Jak będziesz gotowy."
>
> **Wstęp misji 2:** "Wczoraj urwałam, bo usłyszałam coś na wschodnim kanale. Wróciło. Potrzebuję żebyś sprawdził jeden punkt."
>
> **Koniec misji 2:** "Sygnały... są bliżej niż były. I jeszcze coś. Powiem ci, jak Tomek wróci."

Powiadomienia push mówią głosem Marty, nie aplikacji. Nigdy "Czas na trening". Zawsze zdanie z misji.

---

### Pętla 2 — AZYL Żyje Bez Ciebie (Konsekwencje Nieobecności)

Nieobecność gracza ma narracyjne konsekwencje. Nigdy mechaniczne kary. Postęp nigdy nie jest tracony. Gracz zawsze może wrócić bez bariery wejścia.

| Dzień nieobecności | Linia Marty |
|---|---|
| Dzień 1 | "Cisza na kanałach. Odpoczywasz?" |
| Dzień 2 | "Musieliśmy ograniczyć wyprawy. Bez zwiadu na zewnątrz jesteśmy ślepi." |
| Dzień 4 | "Sygnały wróciły przy północnym wyjściu. Nikt nie poszedł sprawdzić. Czekamy." |
| Powrót po przerwie | "Żyjesz. Trzy dni bez zwiadu. Zasoby w dół. Ale dobrze, że jesteś — właśnie zaczęło się coś dziwnego." |

Marta pamięta. AZYL ma konsekwencje. Ton nigdy nie jest oskarżycielski — obserwuje, nie karci.

---

### Pętla 3 — Sezonowa

Narracyjny łuk 10–15 misji z finałem i zapowiedzią kolejnego sezonu. Gracz wie, że historia zmierza gdzieś konkretnego.

---

### Kamienie Milowe — Wzrost AZYLu

AZYL widocznie rośnie co 3–4 misje. Nie punkty — nowe postacie, nowe pomieszczenia, nowa dynamika.

| Misja | Stan AZYLu | Postacie | Ton |
|---|---|---|---|
| 1 | Tylko radiostacja i Marta. Cicho, zimno, minimalistycznie. | Marta | Spokój, izolacja |
| 3 | Agregat zapasowy. Marta mówi cieplej — wieczorami jest światło. | Marta | Lekka ulga |
| 6 | Tomek dołącza do AZYLu. Drugi głos na radio. Nowa dynamika. | Marta, Tomek | Napięcie, ciekawość |
| 10 | Mapa AZYLu się rozszerza. Tomek znalazł przejście. Marta nie jest pewna, czy to dobry pomysł. | Marta, Tomek | Napięcie wewnętrzne |
| 15 | Finał sezonu 1. Pytanie o sygnały częściowo odpowiedziane. AZYL nie do poznania od misji 1. | Marta, Tomek | Cliffhanger, Sezon 2 |

Wzrost AZYLu jest pokazywany przez zmieniający się ekran bazy w aplikacji i przez to, co Marta i Tomek mówią — nigdy przez licznik punktów.

---

### Zasoby

Każdy bieg = zasoby przywiezione z powierzchni. Nie punkty — konkretne przedmioty: baterie, leki, żywność.

Marta komunikuje potrzeby przed misjami:
> "Tomek potrzebuje antybiotyków. Jak coś znajdziesz na trasie..."

**Zasady:**
- Zasoby **nigdy** nie blokują postępu narracji — AZYL zawsze przeżywa.
- Ich brak zmienia narrację kolejnych misji (nie odblokowuje jej).
- Dłuższy bieg = więcej zasobów = AZYL radzi sobie lepiej przez kilka dni.
- To naturalny bodziec do dłuższych dystansów — bez przymusu, bez kary.

---

### Priorytet Implementacji (v1)

| Priorytet | Mechanika | Nakład pracy |
|---|---|---|
| 1 | Cliffhanger na końcu każdej misji | Treść — zero kodu |
| 2 | Powiadomienie push głosem Marty | Jedno zaplanowane powiadomienie, tekst Marty zamiast "przypomnienia" |
| 3 | Ekran AZYLu zmieniający się po misji 3, 6, 10 | Statyczny dla MVP — musi wyglądać inaczej, nie musi być animowany |
| 4 | Zasoby po biegu | Prosty licznik, efekt narracyjny w następnej misji — bez budowania ekonomii zasobów w v1 |

---

## 10. System Kolekcji (MVP) — Collection System

### Filozofia

Typ gracza: **Kolekcjoner**. Wraca nie tylko dla następnej misji — wraca, żeby odkryć następny element.

Kluczowy punkt: kolekcje muszą być treścią świata, nie walutą gry. Każdy odblokowany element poszerza rozumienie AZYLu i powierzchni. Żaden element nie jest czysto dekoracyjny.

Zasada MVP: czysta treść — zero dodatkowego kodu poza ekranem listy ze stanem zablokowany/odblokowany.

**Motywacja przez ciekawość (pull), nie przypomnienia (push).** Gracz wraca, bo:
- "Muszę zobaczyć następny wpis w dzienniku."
- "Mam 12/20 transmisji — co jest w pozostałych 8?"
- "Od misji 10 na mapie są zamknięte drzwi."

Pull motivation ma znacząco wyższy long-term retention niż push motivation (przypomnienia, passy).

---

### Kategoria 1 — Transmisje

Fragmenty sygnałów radiowych przechwycone podczas biegu. Nieznane częstotliwości, fragmenty rozmów, których Marta nie komentuje.

Każda transmisja jest zagadkowa sama w sobie. Razem zaczynają tworzyć obraz.

**Odblokowanie:** automatyczne, podczas misji, w określonych momentach czasowych.

**Format wpisu:**

```
Częstotliwość: 847.3 MHz
Znacznik czasu: [Dzień 14, 03:22]
Transkrypt: "...nie ma sensu wracać do... [zakłócenia] ...oni już tam są..."
```

Zasady pisania transmisji:
- Zawsze fragmentaryczne — nigdy pełne zdanie
- Nigdy nie identyfikujemy głosu — w Sezonie 1 każdy głos pozostaje nieznany
- Nigdy nie wyjaśniamy źródła sygnału
- Muszą foreshadować zagrożenia, które nie zostały jeszcze nazwane

**Wolumen (Sezon 1):** 15–20 wpisów (1–2 na misję).

---

### Kategoria 2 — Dziennik Marty

Krótkie, prywatne wpisy pisane zanim gracz przybył do AZYLu. Nie są narracją misji — to prywatne notatki Marty.

Cel: buduje postać, buduje przywiązanie, daje powód do powrotu po następny wpis.

**Odblokowanie:** jeden wpis za każdą ukończoną misję.

**Format wpisu:**

```
Dzień 34
"Sygnał wrócił dziś w nocy. Trzecia noc z rzędu.
Tomek mówi żeby ignorować. Tomek nie słyszał
tego co ja słyszałam w grudniu."
```

Zasady pisania wpisów:
- Maksymalnie 3–5 zdań
- Ton: lakoniczny, jak Marta. Zero melodramatu
- Każdy wpis **otwiera** nowe pytanie, nie odpowiada na poprzednie
- Tomek pojawia się we wpisach przed misją 6 — gracz słyszy o nim zanim go pozna
- Marta rzadko się tłumaczy. Kiedy ujawnia wrażliwość — robi to w jednym, lakonicznym zdaniu
- Wpisy mają recontextualizować to, co gracz już wie z misji

**Wolumen (Sezon 1):** 15 wpisów (1 na misję).

---

### Kategoria 3 — Mapa AZYLu

Schematyczna mapa podziemna, która rośnie z każdym kamieniem milowym. Nie GPS — styl odręczny, niepełny, szkicowy.

Cel: pokazuje, że AZYL jest większy niż gracz myśli. Buduje ciekawość: co jest za drzwiami, które pojawiły się w misji 10?

**Odblokowanie:** kamienie milowe — misje 1, 3, 6, 10, 15.

**Pomieszczenia do odblokowania w Sezonie 1:**

| Misja | Nowy fragment mapy |
|---|---|
| 1 | Radiostacja + główny korytarz |
| 3 | Sala generatora |
| 6 | Warsztat Tomka |
| 10 | Przejście znalezione przez Tomka (widoczne zamknięte drzwi) |
| 15 | Częściowe ujawnienie tego, co za drzwiami |

Mapa jest spójna z kamieniami milowymi z sekcji Gamification System (Sekcja 9) — jeden kamień milowy = nowy fragment mapy + nowy wpis w dzienniku + nowa transmisja.

---

### UI — Specyfikacja MVP

Pojedynczy ekran dostępny z ekranu głównego: **"Kolekcja"**

Trzy zakładki: `Transmisje` | `Dziennik` | `Mapa`

Zasady UI:
- Każdy element: tytuł, stan zablokowany/odblokowany, warunek odblokowania
- Zablokowane elementy pokazują **tylko tytuł** — bez podglądu treści
- Odblokowane elementy pokazują pełną treść
- Wskaźnik postępu na kategorię: `"7 / 23 odkrytych"`
- Zero punktów, zero odznak, zero wyników. Kolekcja **jest** nagrodą.

---

### Zasady Angażowania

Każdy element kolekcji musi:

1. Kończyć się nieodpowiedzianym pytaniem lub niejednoznacznością
2. Odwoływać się do czegoś wspomnianego w audio misji
3. Dodawać jeden szczegół, który **recontextualizuje** coś, co gracz już wie

Zasada recontextualizacji jest kluczowa: kiedy gracz czyta wpis 8 i myśli "chwila — to zmienia to, co Marta powiedziała w misji 3" — to jest maksymalne zaangażowanie. Każdy wpis projektujemy z tym celem.

---

### Powiązania z Innymi Systemami

**System grywalizacji (Sekcja 9):** Kamienie milowe (misje 3, 6, 10, 15) odblokowują jednocześnie fragment mapy, wpis w dzienniku i nową transmisję. Gracz odwiedza ekran kolekcji po każdym kamieniu milowym i widzi wszystkie nowe treści naraz.

**System narracyjny:** Transmisje foreshadowują zagrożenia, które nie zostały jeszcze nazwane. Wpisy dziennika wyjaśniają zachowanie Marty w bieżących misjach. Mapa potwierdza lub zaprzecza temu, co słychać w audio misji.

---

### Wytyczne Pisania Treści (dla AI i autorów)

Język: Polski. Ton: lakoniczny, bez melodramatu. Długość: maksymalnie 3–5 zdań na wpis.

Każdy wpis musi:
- Kończyć się niejednoznacznie lub z sugerowanym pytaniem
- Nie wyjaśniać żadnej zagadki bezpośrednio
- Odwoływać się do konkretnych szczegółów świata (AZYL, Chodzący, sygnały, warunki na powierzchni)

Głos Marty w dzienniku: zmęczona, precyzyjna, sporadycznie suchy humor, rzadko ujawnia wrażliwość.

Głos w transmisjach: fragmentaryczny, zakłócony, nigdy pełne zdanie.

Spójność postaci:
- **Marta:** nigdy nie panikuje, rzadko tłumaczy, pamięta wszystko
- **Tomek:** praktyczny, sceptyczny, pojawia się w dzienniku przed misją 6 — zawsze pragmatyczny
- **Nieznane głosy w transmisjach:** nigdy nie identyfikowane, nigdy nie wyjaśniane w Sezonie 1

---

### Priorytet Implementacji (v1)

| Priorytet | Element | Uzasadnienie |
|---|---|---|
| 1 | Dziennik Marty | 15 wpisów, statyczny tekst, jeden ekran listy. Maksymalny wpływ emocjonalny, minimalny kod. |
| 2 | Mapa AZYLu | 5 statycznych stanów mapy (jeden na kamień milowy). Jeden ekran, SVG lub zasób graficzny na stan. |
| 3 | Transmisje | Można uruchomić z 5–8 wpisami i rozszerzać. Najtrudniejsze do dobrego napisania — muszą być kryptyczne, ale nie frustrujące. |

---

## 11. Tożsamość Gracza — Player Identity System

### Pseudonimy — Decyzja Finalna

Dwa pseudonimy. Jeden na wybór gracza. Obydwa nadane przez Wilka w Misji 2. Obydwa stałe na cały Sezon 1.

| Pseudonim | Gracz | Zwierzę / Zjawisko | Znaczenie |
|---|---|---|---|
| **Lis** | Mężczyzna | Fox | Przebiegły, szybki, przeżywający. Przechytrza większych. W polskim folklorze: lis zawsze znajdzie wyjście. Wilk widzi: kogoś szybkiego i trudnego do złapania. |
| **Zorza** | Kobieta | Aurora / Dawn glow | Pojawia się w ciemności, potem znika. Zjawisko naturalne — nieprzewidywalne, niemożliwe do uchwycenia. Polskie skojarzenie: rzadka, uderzająca, cicha. Wilk widzi: kogoś kto pojawia się i znika. |

Żaden pseudonim nie jest wyjaśniany w grze. Symbolika działa podświadomie. Wilk nie elaboruje. Obserwuje i decyduje.

**Dwa odrębne tokeny:** `Lis` / `Zorza` = gracz. `Azyl` = baza. Nigdy mylone w dialogu.

---

### Misja 2 — Scena Nadania Pseudonimu

Obydwie sceny: to samo miejsce, ten sam ton. Wilk mówi twarzą w twarz. Bez ceremonii. Jedna obserwacja. Jedno zdanie. Koniec.

**Gracz-mężczyzna:**
```
Wilk: "Szybki i trudny do złapania."
[pauza 3 sekundy]
Wilk: "Będzie Lis."
```

**Graczka-kobieta:**
```
Wilk: "Pojawiasz się i znikasz."
[pauza 3 sekundy]
Wilk: "Będzie Zorza."
```

Obydwie sceny: Wilk odchodzi natychmiast. Żadnego wyjaśnienia. Żadnej dyskusji. To właśnie jest ceremonia.

**TTS notes (obydwa):** Pierwsze zdanie — obserwacja, nie komplement. Pauza długa. Drugie zdanie — fakt, nie propozycja. Wilk nie pyta.

---

### Potwierdzenie Marty — Misja 2

Następuje sekundy po tym, jak Wilk odchodzi. Ta sama struktura dla obydwu pseudonimów. Marta słuchała. Potwierdza.

**Gracz-mężczyzna:**
```
[trzask radia]
Marta: "Lis. Pasuje."
[pauza 2 sekundy]
Marta: "Słyszałam co powiedział Wilk. Dobry wybór."
[radio cichnie]
```

**Graczka-kobieta:**
```
[trzask radia]
Marta: "Zorza. Pasuje."
[pauza 2 sekundy]
Marta: "Słyszałam co powiedział Wilk. Dobry wybór."
[radio cichnie]
```

"Słyszałam" — słuchała przez cały czas. Jedno słowo recontextualizuje wszystko: czy zawsze słuchała? Ile słyszy stamtąd?

---

### Reakcja Tomka — Misja 6

Tomek słyszy jak Marta używa pseudonimu. Łagodny sceptycyzm, potem akceptacja.

**Gracz-mężczyzna:**
```
Tomek: "Lis? Ona ci tak dała?"
[pauza]
Tomek: "No dobra. Pasuje."
```

**Graczka-kobieta:**
```
Tomek: "Zorza? Ona ci tak dała?"
[pauza]
Tomek: "No dobra. Pasuje."
```

"Ona" odnosi się do Marty — Tomek przypisuje pseudonim jej, bo słyszał go przez radio. Niejednoznaczność jest celowa.

---

### Zasady Używania Pseudonimu

Dotyczy obydwu pseudonimów.

**W narracji audio:**
- Maksymalnie 2–3 użycia na misję
- Zarezerwowane dla: napięcia, bezpośrednich rozkazów, rzadkich momentów ciepła
- Wilk używa pseudonimu tylko w: nadaniu (Misja 2), misjach konfliktowych ("Twój wybór, Lis/Zorza"), finale Misji 8
- Marta używa częściej — ale nigdy w każdym zdaniu

**W UI:**
- Ekran kolekcji: "Kolekcja — Lis / Zorza"
- Ekran mapy: "Mapa Azylu / Zwiad: Lis / Zorza"
- Ukończenie misji: "Misja ukończona / Lis / Zorza"
- Powiadomienia push podpisane: "— Marta"

**W dzienniku Marty:**
- Wpisy przed Misją 2: "nowy" / "nowa"
- Wpisy po Misji 2: "Lis" / "Zorza"
- Zmiana jest celowa i kolekcjonowalna — gracz czytający dziennik po kolei zauważy dokładny moment, kiedy Marta ich zaakceptowała

---

### Finał Misji 8 — Przyjęcie do Załogi

**Wilk** (twarzą w twarz): ten sam skrypt dla obydwu — pseudonim nie jest tu używany. "Jesteś załogą." dotyczy obydwojga. Moment wykracza poza pseudonim.

**Marta** (radio, zaraz po):
- Gracz-mężczyzna: "Witaj w Azylu, Lis."
- Graczka-kobieta: "Witaj w Azylu, Zorza."
- Reszta skryptu identyczna dla obydwojga.

**Przycisk rejestracji:** "Dołącz do Azylu" — ten sam dla obydwojga. Neutralny płciowo. Prawidłowy.

---

### Implementacja Techniczna

**Wybór na onboardingu:** ekran przed Misją 1. Dwie karty, bez etykiety "płeć". Prezentowane jako wybór tożsamości postaci, nie pole formularza.

```
[brak nagłówka]

┌──────────┐   ┌──────────┐
│ [ikona]  │   │ [ikona]  │
│   Lis    │   │  Zorza   │
│ [wybierz]│   │ [wybierz]│
└──────────┘   └──────────┘
```

Żadnego tekstu opisu na kartach. Gracz wybiera. Gra się zaczyna. Wybór przechowywany lokalnie, stały.

**Konwencja nazewnictwa plików audio:**

```
# Linie zawierające pseudonim lub formę gramatyczną zależną od płci:
m[N]_s[N]_[postać]_lis.mp3
m[N]_s[N]_[postać]_zorza.mp3

# Linie bez pseudonimu i bez form płciowych: jeden plik:
m[N]_s[N]_[postać].mp3
```

Pole metadanych: `"contains_callsign": true` — umożliwia masową regenerację w razie potrzeby.

**Gramatyka płciowa:** poza pseudonimem, formy czasowników i przymiotników odnoszące się do gracza wymagają dwóch wersji. Ta sama konwencja nazewnictwa. Około 30–40% linii na misję wymaga podwójnej generacji. ElevenLabs batch API obsługuje obydwa pseudonimy i gramatykę płciową w jednym przebiegu generacji — bez istotnego wzrostu kosztów.

---

## 12. Przebieg Misji i System Przerywania — Mission Flow & Interruption System

### Filozofia

Wszystkie mechaniki przerywania są narracyjne. Zero mechanicznych kar. Zero utraty postępu. Świat pamięta — immersja ponad karę. Niski próg powrotu zawsze jest priorytetem.

---

### Stany Misji

| Stan | Opis |
|---|---|
| `not_started` | Misja dostępna, nigdy nie próbowana |
| `in_progress` | Lis jest w trakcie biegu |
| `paused` | Lis się chowa, timer działa |
| `interrupted` | Gracz wrócił do bazy przed ukończeniem |
| `completed` | Misja ukończona |

Powtórka jest zawsze dostępna niezależnie od stanu. Elementy kolekcji odblokowują się przy pierwszym ukończeniu — nigdy nie resetują się przy powtórce.

---

### Pauza — "Lis/Zorza Się Chowa"

**Wyzwalacz:** gracz pauzuje bieg w trakcie misji.
**Narracyjne uzasadnienie:** Lis/Zorza chowa się przed niebezpieczeństwem. To nie jest pauza UI — to moment fabularny.

**Audio po wyzwoleniu pauzy** (`_pause_trigger.mp3`, 5–8 sekund, Marta):
> "Cicho. Nie ruszaj się.
> Chodzący nie widzą — słyszą.
> Czekaj."

**TTS notes:** Trzy krótkie rozkazy. Każde zdanie osobno. Cisza między nimi. Spokój, nie panika.

**Czas trwania:** minimum 1 minuta dodana do timera biegu. W tym czasie: wyłącznie dźwięki otoczenia (wiatr, odległe odgłosy, cisza). Żadnej muzyki, żadnej narracji. Ta minuta to celowe napięcie — nie martwy czas.

**Audio po wznowieniu** (`_pause_resume.mp3`, 3–5 sekund, Marta):
> "Czysto. Ruszaj."
> [pauza 1 sekunda]
> "Nie zatrzymuj się długo następnym razem."

**TTS notes:** Pierwsze zdanie — potwierdzenie, rozkaz. Drugie — suche, jakby do siebie.

**Zasady:**
- Gracz może pauzować wielokrotnie w jednej misji
- Każda pauza dodaje 1 minutę do łącznego czasu biegu
- Brak limitu pauz — gracz kontroluje własne doświadczenie
- Pauza nie jest karana w żaden sposób poza czasem

---

### Przerwanie — Powrót do Bazy

**Wyzwalacz:** gracz kończy misję przed jej ukończeniem.
**Narracyjne uzasadnienie:** Lis wraca do bazy, misja nieukończona.

**Audio przy przerwaniu** (`_interrupt.mp3`, 8–10 sekund, Marta):
> "Wracasz? Dobrze. Lepiej żywy niż kompletny."
> [pauza 2 sekundy]
> "Przyniosłeś co mogłeś. To się liczy."

**TTS notes:** Pierwsze pytanie — nie oskarżenie, potwierdzenie. Pauza długa. Drugie zdanie spokojne, bez emocji.

**Zasoby przy przerwaniu:** 50% pełnych zasobów misji. Marta komentuje niepełny zbiór — nigdy nie ocenia. Przykład: "Mało. Ale coś."

**Stan misji po przerwaniu:** `interrupted`. Misja dostępna natychmiast do powtórki. Zero cooldownu, zero czekania.

---

### Powrót do Przerwanej Misji

Kiedy gracz zaczyna przerwaną misję od nowa, Marta odwołuje się do poprzedniej próby. To zasada "świat pamięta".

**Audio przy ponownym starcie** (`_retry_start.mp3`, 8–10 sekund, Marta):
> "Ostatnim razem musiałeś zawrócić.
> Rozumiem.
> Spróbujemy jeszcze raz."
> [pauza 2 sekundy]
> "Tym razem do końca, Lis."

**TTS notes:** Pierwsze zdanie — fakt, nie wyrzut. "Rozumiem" — jedno słowo, pauza po nim. Ostatnie zdanie: "Lis" na końcu, lekko cieplej niż zwykle. To rzadkie.

Ta linia gra **wyłącznie** przy powtórce przerwanej misji. Nie przy pierwszej próbie, nie przy powtórce ukończonej misji. Wyzwalacz jednorazowy na każde zdarzenie przerwania.

---

### Powtórka Ukończonej Misji

**Audio przy starcie powtórki** (`_replay_start.mp3`, 5–8 sekund, Marta):
> "Znowu ta trasa. Wiesz co robisz."
> [pauza 1 sekunda]
> "Ruszaj."

**TTS notes:** Neutralnie, sprawnie. Żadnych wyjaśnień. Marta nie powtarza briefingu — gracz zna misję.

Elementy kolekcji: już odblokowane, nie resetują się. Zasoby: pełne zasoby dostępne ponownie.

---

### Zasady Spójności Narracyjnej

Zasada "świat pamięta" obowiązuje we wszystkich stanach:

| Stan | Ton Marty | Linia otwierająca |
|---|---|---|
| Pierwsza próba | Skupiona, informacyjna | Pełny briefing |
| Powtórka po przerwaniu | Wyrozumiała, bez oceny, lekko cieplejsza | `_retry_start.mp3` |
| Powtórka ukończonej | Minimalistyczna, sprawna | `_replay_start.mp3` |
| Wyzwolenie pauzy | Spokojny rozkaz, cichy | `_pause_trigger.mp3` |
| Wznowienie po pauzie | Krótki, do przodu | `_pause_resume.mp3` |

Marta nigdy nie wyraża rozczarowania przerwaniem. Rozumie. Mówi mało.

---

### Zasoby — Podsumowanie

| Scenariusz | Zasoby |
|---|---|
| Ukończona misja | 100% |
| Przerwana misja | 50% |
| Pauza + ukończenie | 100% |
| Powtórka ukończonej | 100% |
| Powtórka przerwanej | 50% |

Zasoby nigdy nie są ujemne. Zawsze "coś zamiast nic".

---

### Wymagania Techniczne

**Stan misji** przechowywany lokalnie na urządzeniu. Persystuje między sesjami aplikacji. Resetuje się tylko na wyraźne działanie gracza ("zacznij misję od nowa").

**Timer pauzy:** 1 minuta dodana do timera sesji przy każdej pauzie. Timer widoczny dla gracza podczas pauzy. Odliczanie: `"Lis czeka... [MM:SS]"`

**Dodatkowe pliki audio na misję:**

| Plik | Zawartość |
|---|---|
| `_pause_trigger.mp3` | Linia pauzy Marty |
| `_pause_resume.mp3` | Linia wznowienia Marty |
| `_interrupt.mp3` | Linia przerwania Marty |
| `_retry_start.mp3` | Potwierdzenie powtórki po przerwaniu |
| `_replay_start.mp3` | Linia startu powtórki ukończonej |

Łącznie 5 dodatkowych plików na misję. Dla 15 misji: 75 dodatkowych plików audio. Wszystkie generowane przez ElevenLabs batch API.

---

### Powiązania z Innymi Systemami

**System grywalizacji (Sekcja 9):** 50% zasobów przy przerwaniu tworzy naturalną motywację do ukończenia bez karania porażki. "Mało. Ale coś." — linia Marty wzmacnia, że częściowy wysiłek ma wartość.

**System kolekcji (Sekcja 10):** Elementy kolekcji odblokowują się tylko przy pierwszym ukończeniu. Powtórka i przerwanie nie wpływają na stan kolekcji.

**System tożsamości gracza (Sekcja 11):** Marta używa "Lis" w potwierdzeniu powtórki: "Tym razem do końca, Lis." Pseudonim użyty w tym momencie niesie ciężar — stosowany oszczędnie, trafia mocniej.

**Kamienie milowe AZYLu (Sekcja 9):** Przerwane misje nie wyzwalają kamieni milowych. Kamienie milowe tylko przy pierwszym ukończeniu. Ukończenie przy powtórce wyzwala kamień milowy normalnie.

---

### Faza Ochładzania — Post-Mission Cool-Down

Po zakończeniu narracji misji bieg trwa dalej. Lis biegnie. Aplikacja rejestruje.

**Wyzwalacz:** wszystkie sceny narracyjne zakończone (`mission_complete`). Marta odtwarza linię pożegnalną (`mission_cooldown`), po czym aplikacja zwalnia focus audio — muzyka biegacza wraca w pełnej głośności.

**Linia pożegnalna Marty** (`_cooldown_start.mp3`):
> "Misja skończona. Możesz biec dalej."

**TTS notes:** Neutralnie, sprawnie. Nie ciepło. Fakt. Misja się skończyła — bieg należy teraz do biegacza.

**Podczas cool-downu:**
- Aplikacja nadal rejestruje czas, dystans i GPS
- Żadnej narracji, żadnego duckingu
- Muzyka biegacza gra swobodnie
- Na ekranie widoczny przycisk **"Zatrzymaj bieg"**

**Zatrzymanie biegu:** biegacz naciska przycisk "Zatrzymaj bieg" kiedy jest gotowy. Bieg zapisuje się w tym momencie z pełnym czasem i dystansem — zarówno część narracyjna, jak i cool-down.

**Rekord biegu zawiera:**

| Pole | Opis |
|---|---|
| `mission_elapsed_seconds` | Czas samej narracji (faza `active`) |
| `total_elapsed_seconds` | Narracja + cool-down łącznie |
| `distance_m` | Pełny dystans biegu |
| `gps_track` | Ciągły ślad — bez przerwy na granicy misja/cool-down |

**Powiązanie ze Stravą:** po naciśnięciu "Zatrzymaj bieg" pełny rekord trafia do kolejki synchronizacji Stravy (jeśli połączona). Strava otrzymuje `total_elapsed_seconds` i pełny dystans — nie tylko część narracyjną.

---

## 13. Łuk Wprowadzający — Intro Arc (Misje 1–8)

### Status Rekruta

W misjach 1–8 Lis ma oficjalny status: **Rekrut**.

**Co to znaczy w świecie:**
- Lis ma schronienie i bezpieczeństwo w zewnętrznym mieście
- Ma podstawowe zasoby i towarzystwo
- Jest wystarczająco zaufany, żeby prowadzić misje
- Nie jest jeszcze członkiem załogi zewnętrznego miasta
- Nie ma głosu, nie ma pozycji, nie ma pełnego dostępu — nawet w zewnętrznym mieście

**Jak traktują go inni:**

| Postać | Ton wobec Rekruta |
|---|---|
| Wilk | Profesjonalny, sprawiedliwy, oceniający. Nie ciepły. Obserwuje. |
| Marta | Operacyjna. Lis jest zasobem. Użytecznym. Jeszcze nieznanym. |
| Mieszkańcy zewnętrznego miasta | Ostrożni, neutralni. Widzieli rekrutów. Niektórzy nie wrócili. Pamiętają. |
| Tomek (od misji 6) | Bezpośredni, zero sentymentu. Ocenia przez użyteczność. |

**Kluczowa zasada:** status rekruta nigdy nie jest wyjaśniany w tutorialu ani etykiecie UI. Gracz wywnioskuje go z tego, jak ludzie mówią do Lisa i o Lisie.

---

### Progresja Językowa — Misje 1–8

**Wilk:**

| Misje | Sposób mówienia |
|---|---|
| 1–3 | Mówi "nowy" |
| 4 | Przestaje mówić "nowy" — bez ogłoszenia, po prostu przestaje |
| 5–7 | Używa "Lis" lub nic |
| 8 | "Jesteś załogą" — pierwszy raz Wilk definiuje status Lisa explicite |

**Marta:**

| Misje | Sposób mówienia |
|---|---|
| 1–3 | Czysto operacyjna, zero ciepła |
| 4–6 | Marginalnie mniej formalna — jeden skrót, jeden nieopresacyjny komentarz |
| 7 | "Dobra robota" — dwa słowa, pierwszy raz bez powodu |
| 8 (finał) | "Witaj w Azylu, Lis" — najbardziej osobista linia do tej pory |

**Tomek** (misje 6–8): nigdy nie mówi "nowy" — przyszedł, kiedy Lis był już ustalony. Używa "Lis" od pierwszego kontaktu. Lekko bardziej koleżeński niż Marta od samego początku — inna osobowość.

**Mieszkańcy zewnętrznego miasta:**

| Misje | Zachowanie |
|---|---|
| 1–2 | Nie zauważają Lisa |
| 3–4 | Kiwnięcie, krótki kontakt wzrokowy |
| 5–6 | Jedna linia dialogu od nienazwanego mieszkańca — świat zaczyna żyć |
| 7–8 | Mówią do Lisa po imieniu bez powodu. Nie jest to podkreślone — po prostu się dzieje. |

---

### Misja 8 — Finał Łuku Intro

To jest emocjonalny kulminacyjny punkt darmowego poziomu i główny moment konwersji.

Scena dwuczęściowa, zaraz po powrocie Lisa z biegu misji 8.

---

**Część 1 — Wilk** (twarzą w twarz, zewnętrzne miasto)

Ton: powściągliwy. Wilk nie robi ceremonii.

```
Wilk: "Osiem misji."
[pauza 3 sekundy]
Wilk: "Wróciłeś z każdej."
[pauza 2 sekundy]
Wilk: "Nie jesteś już nowy."
[pauza 4 sekundy]
Wilk: "Jesteś załogą."
[pauza 2 sekundy]
Wilk: "To nie jest komplement.
To jest odpowiedzialność."
[odchodzi bez czekania na odpowiedź]
```

Żadnego uścisku dłoni. Żadnej ceremonii. Odchodzi. To właśnie jest ceremonia.

**TTS notes:** Każde zdanie osobno. Pauzy dokładnie takie jak zapisane — nie skracać. "Odpowiedzialność" — ostatnie słowo, wypowiedziane spokojnie. Zero emocji w głosie. Emocja jest w tym, czego nie ma.

---

**Część 2 — Marta** (radio, zaraz po tym jak Wilk odchodzi)

Radio włącza się sekundy po tym, jak Wilk odchodzi. Lis jeszcze przetwarza. Ton: Marta w swojej najbardziej ludzkiej chwili. Nadal kontrolowana. Ale coś jest inne. Gracz nigdy jej tak nie słyszał.

```
[trzask radia]
Marta: "Słyszałam."
[pauza 3 sekundy]
Marta: "Wilk ma rację. Rzadko to mówię."
[pauza 2 sekundy]
Marta: "Witaj w Azylu, Lis."
[pauza 4 sekundy]
Marta: "Jest coś co muszę ci powiedzieć.
Nie teraz."
[pauza 1 sekunda]
Marta: "Wróć najpierw."
[sygnał urywa się]
```

**TTS notes:** "Słyszałam" — jedno słowo, po długiej pauzie Wilka. Niżej niż zwykle. "Witaj w Azylu, Lis" — pierwsze i jedyne użycie powitania i pseudonimu razem. Nie podnosić głosu. Ostatnie zdanie jakby do siebie — urywa się w połowie myśli.

**Zasada recontextualizacji:** "Słyszałam" — słyszała przez cały czas. Słyszała Wilka. Wybrała potwierdzenie. Jedno słowo recontextualizuje wszystko:
- Czy zawsze słuchała?
- Ile słyszy stamtąd?
- Czy podział między wewnętrznym a zewnętrznym jest tak wyraźny, jak Lis myślał?

---

### Moment Rejestracji

Pojawia się natychmiast po tym, jak sygnał Marty się urywa. Ekran: ciemny, minimalistyczny, zero bałaganu UI.

```
"Marta ma coś do powiedzenia."

"Dowiedz się co."

[Dołącz do Azylu]
[Może później]
```

**Tekst przycisku: "Dołącz do Azylu"** — nie "Zarejestruj się".

Gracz właśnie stał się załogą. Rejestracja to dołączenie do Azylu. Nie transakcja biznesowa — moment fabularny. Przycisk kończy łuk narracyjny misji 1–8.

Cena i funkcje: na następnym ekranie. Nigdy na tym ekranie. Jeden moment emocjonalny. Potem biznes.

---

### Kolekcja — Łuk Rekruta

**Dziennik Marty:**

Wpisy odzwierciedlają moment akceptacji:

- **Wpis 1 (Misja 1):** "Nowy na zewnątrz. Wilk mówi że jest dobry. Zobaczymy."
- **Wpis 8 (Misja 8):** "Osiem misji. Wilk zaakceptował go dziś. Miał rację. Rzadko to mówię."

Gracz, który czyta dziennik po misji 8, widzi że Marta śledziła Lisa od misji 1. Nigdy nie powiedziała ani słowa. Recontextualizacja każdej poprzedniej misji.

**Transmisje w łuku rekruta:**

| Misje | Stan sygnałów |
|---|---|
| 1–4 | Sygnały odległe, niewyraźne |
| 5–8 | Sygnały bliższe, częstsze |
| Misja 8 (ostatnia transmisja) | Najwyraźniejszy sygnał do tej pory — prawie głos. Nie do końca. Jeszcze nie. |

Ostatnia transmisja foreshadowuje treść płatnego poziomu bez ujawniania czegokolwiek.

---

## 14. Model Biznesowy i Poziomy Treści — Business Model & Content Tiers

### Struktura Dostępu

| Treść | Wymaga konta | Wymaga subskrypcji |
|---|---|---|
| Misja 1 (intro) | Nie | Nie |
| Misje 2–8 (łuk rekruta) | Tak | Nie |
| Misje 9–15 (Sezon 1, załoga) | Tak | Nie |
| Misje generowane przez AI | Tak | Tak |

Intro gra bez tworzenia konta. Jest pierwszym doświadczeniem nowego użytkownika. Tworzenie konta jest proponowane po zakończeniu misji 1. Subskrypcja jest wymagana tylko do generowanych misji AI.

---

### Konwersja — Zasady Narracyjne

Konwersja nigdy nie jest oddzielona od narracji. Każdy punkt konwersji jest momentem fabularnym.

**Misja 1 → Misja 2:** po intro gracz widzi ekran rejestracji. Kopia: krótka, narracyjna. Nie lista funkcji.

**Misja 8 → Rejestracja:** główny moment konwersji. Opis powyżej (Sekcja 13). Przycisk: "Dołącz do Azylu".

**Misja 15 → Subskrypcja AI:** po finałowym cliffhangerze Sezonu 1 gracz widzi ofertę generowanych misji. Kopia: "Historia nie jest skończona. Marta ma więcej do powiedzenia."

---

### Status Lisa po Rejestracji

Po rejestracji i ukończeniu misji 9 status Lisa zmienia się z Rekruta na Załogę.

Nigdy nie jest to ogłaszane w UI. Wilk i Marta mówią do Lisa inaczej. Mieszkańcy zewnętrznego miasta zaczynają mówić pierwsi — Lis nie musi inicjować. Jeden nowy obszar mapy zewnętrznego miasta odblokowuje się — miejsca, do których rekruci nie mieli dostępu.

**Pierwsza linia Marty w misji 9:**
> "Teraz gdy jesteś załogą — są rzeczy które możesz wiedzieć."

Potem mówi mu to, czego nie mogła powiedzieć na końcu misji 8. Ciągłość jest płynna. Żadnego rekapitulacji.

---

### Zasady Anti-Pattern

- Nigdy nie umieszczaj etykiety UI "Status: Rekrut" — gracz wywnioskuje status z narracji, nie z interfejsu
- Nigdy nie pozwól, żeby scena akceptacji Wilka wyglądała ciepło lub emocjonalnie — jego powściągliwość JEST emocją. Oprzeć się pokusie dodania słów
- Nigdy nie opóźniaj ekranu rejestracji — musi pojawić się natychmiast po tym, jak sygnał Marty się urywa. Cisza między jej ostatnim słowem a ekranem jest częścią doświadczenia
- Nigdy nie używaj "Zarejestruj się" jako tekstu przycisku — "Dołącz do Azylu" kończy łuk fabularny
- Nigdy nie pokazuj funkcji ani ceny na ekranie rejestracji — jedna linia tylko
