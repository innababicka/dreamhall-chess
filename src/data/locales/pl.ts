import type { LessonLocaleCopy } from './de';

export const LESSONS_PL: Record<string, LessonLocaleCopy> = {
  'meet-king': {
    title: 'Szachownica i Twój Król',
    subtitle: 'Najważniejsza figura — z kryształowym krzyżykiem na szczycie',
    intro: 'Szachownica ma 64 pola. Zapamiętaj złotą zasadę: jasne pole zawsze jest w prawym dolnym rogu. Grasz białym kryształem i zawsze zaczynasz. Król to najwyższa figura z krzyżykiem — chodzi o 1 pole w dowolnym kierunku.',
    completionSummary: 'Teraz bez trudu rozpoznasz Króla po krzyżyku i kroku o jedno pole. Czas na Pionka!',
    steps: [
      {
        prompt: 'Kliknij swojego białego Króla (wysoka figura z krzyżykiem) i zrób 1 krok do przodu.',
        hint1: 'Znajdź najwyższą białą figurę w dolnym rzędzie. Kliknij ją, a szachownica podświetli możliwe ruchy.',
        hint3: 'Kliknij Króla na e1 i przesuń go o jedno pole naprzód na e2.',
        wrongMoveFeedback: 'To poprawny ruch w bok, ale spróbuj teraz pójść prosto do przodu w stronę centrum!',
        successFeedback: 'Świetnie! Właśnie zrobiłaś swój pierwszy ruch w szachach. Celem gry jest ochrona własnego Króla i zamatowanie rywala.',
      },
    ],
  },
  'pawn-step': {
    title: 'Pierwszy krok Pionka',
    subtitle: 'Okrągła główka · w pierwszym ruchu 1 lub 2 pola naprzód',
    intro: 'Pionek to najmniejsza figura z gładką, okrągłą główką. Pionki chodzą tylko do przodu o 1 pole — ale w swoim pierwszym ruchu ze startu mogą przeskoczyć od razu o 2 pola naprzód!',
    completionSummary: 'Pionki idą naprzód, a na starcie mogą zrobić podwójny krok. W kolejnej lekcji: zaskakująca zasada bicia!',
    steps: [
      {
        prompt: 'Wykorzystaj startową moc pionka przed Królem — przesuń go o 2 pola naprzód prosto w centrum!',
        hint1: 'Kliknij małą figurę z okrągłą główką przed Królem. Zobaczysz przed nią dwa złote kółka.',
        hint3: 'Przesuń pionka z e2 od razu na e4 — najsłynniejszy pierwszy ruch w szachach!',
        wrongMoveFeedback: 'O jedno pole też można, ale spróbuj podwójnego skoku aż na podświetlone pole e4!',
        successFeedback: 'Idealnie! Zagrałaś klasyczne e4 — natychmiastowe opanowanie centrum.',
      },
    ],
  },
  'pawn-capture': {
    title: 'Sekret Pionka: bicie po skosie',
    subtitle: 'Chodzi prosto, ale bije o jedno pole na ukos',
    intro: 'To zasada, która dziwi każdego początkującego: pionek NIE może zbić figury stojącej wprost przed nim (ona go blokuje). Zamiast tego bije o 1 pole do przodu po przekątnej!',
    completionSummary: 'Znasz już wszystkie sekrety pionka. Pora na ciężką artylerię — Wieżę!',
    steps: [
      {
        prompt: 'Czarny pionek z przodu blokuje Ci drogę. Zbij drugiego czarnego pionka po skosie!',
        hint1: 'Kliknij swojego pionka w centrum — figura możliwa do zbicia zaświeci się koralowym pierścieniem.',
        hint3: 'Zbij czarnego pionka na d5 ruchem po skosie z e4.',
        wrongMoveFeedback: 'Zostaw Króla w spokoju — wybierz pionka na e4 i zbij po przekątnej.',
        successFeedback: 'Brawo! Pionek idzie prosto, a bije na ukos — i zobacz, trofeum trafiło na Twoją boczną tackę!',
      },
    ],
  },
  'rook-route': {
    title: 'Proste linie Wieży',
    subtitle: 'Kryształowa baszta · sunie prosto, dopóki droga jest wolna',
    intro: 'Wieża wygląda jak fasetowana baszta z blankami. Porusza się po liniach prostych — w górę, w dół, w lewo lub w prawo — na dowolną odległość, ale nie potrafi przeskakiwać innych figur.',
    completionSummary: 'Wieże uwielbiają otwarte linie. Następny w kolejce: elegancki Goniec!',
    steps: [
      {
        prompt: 'Twój własny pionek blokuje Wieży drogę w górę. Przesuń Wieżę w prawo na kolumnę d, prosto pod czarnego pionka na d7!',
        hint1: 'Czarny pionek stoi na linii d. Na którym polu dolnego rzędu musi stanąć Wieża, by celować prosto w niego?',
        hint3: 'Przesuń Wieżę z a1 na d1 — otworzysz czystą linię do ataku!',
        wrongMoveFeedback: 'Ustaw Wieżę dokładnie na d1 — w jednej linii pod czarnym pionkiem d7.',
        successFeedback: 'Świetne ustawienie! Droga otwarta — teraz zbij pionka jednym długim ruchem!',
      },
      {
        prompt: 'Przeleć w górę szachownicy i zbij czarnego pionka na d7!',
        hint1: 'Kliknij swoją Wieżę na d1 — sięga aż do d7.',
        hint3: 'Przesuń Wieżę z d1 na d7, aby zbić pionka.',
        wrongMoveFeedback: 'Wieża już celuje w d7 — zbij czarnego pionka od razu!',
        successFeedback: 'Znakomicie! Ominęłaś przeszkodę i zdobyłaś cel.',
      },
    ],
  },
  'bishop-diagonal': {
    title: 'Przekątne Gońca',
    subtitle: 'Smukła mitra · ślizga się po skosie jednego koloru pól',
    intro: 'Goniec porusza się po przekątnych na dowolną odległość, dopóki nic go nie blokuje. Ciekawostka: Goniec zaczynający na jasnym polu zostanie na jasnych polach przez całą partię!',
    completionSummary: 'Wieża rządzi prostymi, Goniec przekątnymi. Teraz gwiazda kryształowego zestawu: Skoczek!',
    steps: [
      {
        prompt: 'Twój biały Goniec na b1 widzi czarnego Skoczka po przekątnej. Zbij go jednym ruchem!',
        hint1: 'Prześledź długą jasną przekątną od b1 w górę i w prawo.',
        hint3: 'Przesuń Gońca z b1 na g6 i zbij czarnego Skoczka.',
        wrongMoveFeedback: 'Goniec sięga aż do czarnego Skoczka na g6 w jednym ruchu — spróbuj!',
        successFeedback: 'Snajperski strzał przez całą szachownicę! Gońce kochają długie przekątne.',
      },
    ],
  },
  'knight-jump': {
    title: 'Skok kryształowego Skoczka w literę „L”',
    subtitle: 'Jedyna figura, która potrafi przeskakiwać inne figury!',
    intro: 'Skoczek porusza się w kształcie litery „L”: 2 pola w jednym kierunku i 1 w bok. Jako JEDYNY w szachach przeskakuje własne i wrogie figury, a po każdym skoku zmienia kolor pola.',
    completionSummary: 'Opanowałaś najbardziej podstępną figurę. Czas na najpotężniejszą — Hetmana!',
    steps: [
      {
        prompt: 'Twój Skoczek na d2 jest otoczony pionkami — żaden problem! Przeskocz nad nimi na e4 bliżej czarnej Wieży.',
        hint1: 'Kliknij kryształowego Skoczka na d2 — zobaczysz, jak łatwo przeskakuje nad pionkami.',
        hint3: 'Skocz Skoczkiem z d2 na e4 (2 w górę, 1 w prawo).',
        wrongMoveFeedback: 'Fajny skok! Spróbuj wylądować dokładnie na podświetlonym polu e4.',
        successFeedback: 'Widziałaś, jak zgrabnie przeskoczył pionki? Na tym polega magia Skoczka!',
      },
    ],
  },
  'queen-power': {
    title: 'Hetman (Królowa) — królewska moc',
    subtitle: 'Korona z pereł · łączy siłę Wieży i Gońca',
    intro: 'Hetman to najsilniejsza figura na szachownicy. Porusza się zarówno prosto (jak Wieża), jak i po skosie (jak Goniec) na dowolną odległość. Pilnuj go dobrze!',
    completionSummary: 'Etap 1 ukończony! Znasz już wszystkie 6 figur. Czas na Etap 2: Szach i Mat!',
    steps: [
      {
        prompt: 'Czarna Wieża na h7 stoi bez obrony. Zbij ją Hetmanem jednym ruchem po przekątnej!',
        hint1: 'Hetman stoi na b1 — kliknij go i popatrz wzdłuż długiej przekątnej aż do h7.',
        hint3: 'Przesuń Hetmana z b1 na h7 i zbij czarną Wieżę.',
        wrongMoveFeedback: 'Hetman dosięga czarnej Wieży na h7 w jednym ruchu — zbij ją od razu!',
        successFeedback: 'Bezbłędnie! Znasz już wszystkie 6 figur szachowych. Pora nauczyć się wygrywać!',
      },
    ],
  },
  'escape-check': {
    title: 'Szach! Uratuj Króla',
    subtitle: 'Gdy Król jest atakowany, musisz zareagować natychmiast',
    intro: 'Gdy wroga figura atakuje Twojego Króla, to „Szach” (pole pod Królem świeci na czerwono). Nie wolno go zignorować: ucieknij Królem, zasłoń atak lub zbij napastnika.',
    completionSummary: 'Gdy Król w szachu NIE ma już żadnego ratunku — to MAT i zwycięstwo! Postawmy Twojego pierwszego mata.',
    steps: [
      {
        prompt: 'Czarna Wieża z a1 daje SZACHA Twojemu Królowi po całym dolnym rzędzie! Odejdź Królem w bezpieczne miejsce.',
        hint1: 'Cała pierwsza linia jest pod ostrzałem Wieży, więc ruch w bok nie pomoże. Dokąd odejść?',
        hint3: 'Zrób krok Królem w górę na drugą linię (d2, e2 lub f2).',
        wrongMoveFeedback: 'Król musi opuścić pierwszy rząd. Zrób krok w górę na 2. linię!',
        successFeedback: 'Uratowany! Zapamiętaj 3 wyjścia z szacha: Uciec · Zasłonić · Zbić napastnika.',
      },
    ],
  },
  'first-checkmate': {
    title: 'Twój pierwszy MAT w 1 ruchu!',
    subtitle: 'Król i Hetman działają jako drużyna',
    intro: 'Czarny Król jest wciśnięty w róg na h8. Twój biały Król na f6 odcina mu ucieczkę ORAZ broni pola g7! Postaw Hetmana tuż przed czarnym Królem — to natychmiastowy mat.',
    completionSummary: 'Właśnie dałaś swojego pierwszego mata! Dalej: jak uniknąć przypadkowego pata (remisu).',
    steps: [
      {
        prompt: 'Daj czarnemu Królowi MATA w jednym ruchu! Hetman musi stać pod ochroną Twojego Króla.',
        hint1: 'Gdy Hetman stanie na g7, czarny Król nie może go zbić, bo pole g7 chroni Twój Król z f6!',
        hint3: 'Przesuń Hetmana z g5 na g7 — klasyczny mat pod ochroną Króla!',
        wrongMoveFeedback: 'To jeszcze nie mat — przesuń Hetmana wprost na g7, gdzie chroni go Twój Król!',
        successFeedback: 'MAT!! Gratulacje z okazji pierwszego mata! Czarny Król nie ma żadnej ucieczki.',
      },
    ],
  },
  'avoid-stalemate': {
    title: 'Uwaga: pułapka Pata!',
    subtitle: 'Brak szacha + brak legalnych ruchów = remis zamiast wygranej',
    intro: 'Jeśli zagrasz tu Hetmanem na f7, czarny Król na h8 NIE ma szacha, ale nie może wykonać żadnego ruchu — to PAT (remis)! Zamiast tego daj czystego MATA na 8. linii.',
    completionSummary: 'Etap 2 za Tobą! Znasz już wszystkie zasady gry. Teraz najciekawsze: taktyka i sekrety!',
    steps: [
      {
        prompt: 'Omiń pułapkę pata (f7)! Znajdź ruch Hetmanem, który od razu daje MATA.',
        hint1: 'Mat MUSI dawać szacha! Z którego pola górnego rzędu Hetman zaatakuje h8?',
        hint3: 'Przesuń Hetmana prosto w górę z e6 na e8 — czysty mat na ostatniej linii!',
        wrongMoveFeedback: 'Ostrożnie! Potrzebujesz SZACHA wzdłuż 8. linii, by Król nie uciekł. Spróbuj e8!',
        successFeedback: 'Brawo! Odróżnianie mata od pata ratuje początkującym dziesiątki wygranych partii.',
      },
    ],
  },
  'safe-capture': {
    title: 'Sekret #1: Nie łap przynęty!',
    subtitle: 'Zawsze sprawdzaj, czy figura rywala jest broniona',
    intro: 'Złoty nawyk mądrych graczy: zanim coś zbijesz, zapytaj „Kto broni tego pola?”. Twój Hetman widzi dwa cele: czarnego Skoczka na d5 (bronionego przez pionka e6!) i Gońca na a5 (zupełnie bez obrony!).',
    completionSummary: 'Nawyk pytania „kto broni tej figury?” błyskawicznie podnosi poziom gry. Dalej: najsłynniejsza taktyka w szachach!',
    steps: [
      {
        prompt: 'Wybierz bezpieczne bicie! Nie oddawaj cennego Hetmana za bronionego Skoczka.',
        hint1: 'Czarny pionek na e6 broni d5 po skosie — to pułapka. Która czarna figura stoi całkiem sama?',
        hint3: 'Zbij niebronionego czarnego Gońca na a5 swoim Hetmanem (d2 → a5)!',
        wrongMoveFeedback: 'Uwaga! Na d5 pionek z e6 natychmiast odbije Twojego Hetmana! Weź darmowego Gońca na a5.',
        successFeedback: 'Mądre oko! Darmowy Goniec, a Twój Hetman pozostaje w pełni bezpieczny.',
      },
    ],
  },
  'knight-fork': {
    title: 'Królewskie widełki Skoczkiem!',
    subtitle: 'Jedna figura atakuje dwa cele naraz — rywal uratuje tylko jeden',
    intro: '„Widełki” to ulubiona sztuczka szachistów. Twój kryształowy Skoczek na d5 może skoczyć tam, skąd da SZACHA czarnemu Królowi i JEDNOCZEŚNIE zaatakuje czarną Wieżę!',
    completionSummary: 'Opanowałaś widełki! Pora na proste zasady, jak mądrze zaczynać każdą partię bez wkuwania debiutów.',
    steps: [
      {
        prompt: 'Znajdź skok Skoczkiem, który jednocześnie atakuje Króla (e8) i Wieżę (a8)!',
        hint1: 'Które pole jest oddalone dokładnie o skok w literę „L” od e8 i od a8 naraz?',
        hint3: 'Skocz Skoczkiem z d5 na c7 — SZACH Królowi i atak na Wieżę!',
        wrongMoveFeedback: 'Szukaj pola, z którego Skoczek uderza w OBIE czarne figury naraz (podpowiedź: c7)!',
        successFeedback: 'BRAWO! Królewskie widełki! Czarny Król uciekł na d7 — teraz zgarnij Wieżę!',
      },
      {
        prompt: 'Król uciekł, zostawiając Wieżę bez obrony. Zbij ją Skoczkiem!',
        hint1: 'Kliknij Skoczka na c7 i zbij czarną Wieżę w rogu na a8.',
        hint3: 'Skocz z c7 na a8 po zasłużoną Wieżę!',
        wrongMoveFeedback: 'Zbij czarną Wieżę na a8 od razu — należy do Ciebie!',
        successFeedback: 'Fantastycznie! Przeprowadziłaś prawdziwą dwuruchową kombinację szachową!',
      },
    ],
  },
  'opening-principles': {
    title: '3 złote zasady otwarcia partii',
    subtitle: 'Bez wkuwania nazw debiutów — czysta logika',
    intro: 'Przed Tobą pełny 32-figurowy zestaw kryształowy! Nie musisz uczyć się debiutów na pamięć. Wystarczą 3 złote zasady: 1) Zajmij centrum pionkiem. 2) Wyprowadź Skoczki i Gońce. 3) Zabezpiecz Króla.',
    completionSummary: 'Wiesz już, jak pewnie zaczynać każdą partię. Dalej: wyjątkowy królewski ruch — Roszada!',
    steps: [
      {
        prompt: 'Zasada #1 — Centrum! Przesuń jednego z dwóch środkowych pionków (e2 lub d2) o 2 pola naprzód.',
        hint1: 'Środkowe pionki stoją wprost przed Królem (e2) i Hetmanem (d2).',
        hint3: 'Zagraj e2 → e4 (lub d2 → d4) — zajmujesz centrum i otwierasz drogę Gońcowi i Hetmanowi!',
        wrongMoveFeedback: 'Ruch jest legalny, ale na mocny start najlepiej od razu zająć centrum pionkiem e2→e4 lub d2→d4!',
        successFeedback: 'Świetnie! Czarne odpowiedziały e5. Teraz Zasada #2 — wyprowadź Skoczka!',
      },
      {
        prompt: 'Zasada #2 — Rozwój! Skocz jednym z kryształowych Skoczków w stronę centrum (g1→f3 lub b1→c3).',
        hint1: 'Twoje Skoczki stoją obok Wież na dolnym rzędzie (b1 i g1).',
        hint3: 'Skocz g1 → f3! Rozwijasz figurę i od razu atakujesz czarnego pionka na e5!',
        wrongMoveFeedback: 'Wyprowadź teraz Skoczka (g1→f3 lub b1→c3) — Skoczki uwielbiają centrum!',
        successFeedback: 'Świetnie! Złote zasady opanowane. Zostały ostatnie 4 finałowe lekcje ze specjalnymi ruchami i taktyką!',
      },
    ],
  },
  'castling': {
    title: 'Roszada — podwójny ruch obronny',
    subtitle: 'Jedyny ruch w szachach, w którym ruszają się dwie figury naraz',
    intro: 'Gdy droga między Królem (e1) a Wieżą (h1) jest pusta i żadna z figur jeszcze się nie ruszała, możesz zrobić ROSZADĘ: przesuń Króla o 2 pola w prawo (na g1), a Wieża sama przeskoczy nad nim na f1!',
    completionSummary: 'Roszada już nigdy Cię nie zaskoczy. Kolejna lekcja: najprzyjemniejszy moment w szachach — promocja pionka!',
    steps: [
      {
        prompt: 'Kliknij swojego Króla (e1) i przesuń go o 2 pola w prawo na g1, aby zrobić krótką roszadę!',
        hint1: 'Pola między Królem (e1) a prawą Wieżą (h1) są wolne. Kliknij Króla i spójrz na g1.',
        hint3: 'Przesuń Króla z e1 na g1 — Wieża z h1 automatycznie przeskoczy na f1!',
        wrongMoveFeedback: 'Zrób roszadę: kliknij Króla na e1, a potem dwa pola w prawo na g1!',
        successFeedback: 'Magia! Właśnie zrobiłaś roszadę — Król schowany za pionkami, a Wieża gotowa do gry.',
      },
    ],
  },
  'pawn-promotion': {
    title: 'Promocja pionka na Hetmana!',
    subtitle: 'Dojdź pionkiem do ostatniej linii i zdobądź nowego Hetmana',
    intro: 'Każdy skromny pionek nosi w kieszeni koronę: gdy dotrze do przeciwległego brzegu (8. linii), natychmiast zamienia się w nowego kryształowego Hetmana — a tutaj daje przy okazji od razu MATA!',
    completionSummary: 'Opanowałaś promocję pionka! Dalej: druga najważniejsza taktyka po widełkach — Związanie!',
    steps: [
      {
        prompt: 'Zrób ostatni krok białym pionkiem (b7 → b8), zamień go w Hetmana i daj MATA!',
        hint1: 'Twój pionek na b7 jest o jeden krok od 8. linii — pchnij go naprzód!',
        hint3: 'Przesuń pionka z b7 na b8 — zamieni się w Hetmana i da czystego mata po 8. linii!',
        wrongMoveFeedback: 'Zostaw Króla na miejscu — pchnij pionka z b7 na b8 po promocję i mata!',
        successFeedback: 'WOW! Promocja na Hetmana + MAT jednym ruchem! Nigdy nie lekceważ pionków w końcówce.',
      },
    ],
  },
  'the-pin': {
    title: 'Związanie — unieruchom figurę rywala',
    subtitle: 'Figura zasłaniająca Króla nie ma prawa się ruszyć',
    intro: '„Związanie” powstaje, gdy Twój Goniec, Wieża lub Hetman atakuje wrogą figurę, za którą stoi czarny Król. Taka figura jest sparaliżowana — nie może odejść, bo odsłoniłaby szacha!',
    completionSummary: 'Związanie + Widełki to Twoja taktyczna supermoc. Ostatnia, 17. lekcja: jak nie dać się złapać na szewskiego mata!',
    steps: [
      {
        prompt: 'Postaw białego Gońca (f1) na jednej przekątnej z czarną Wieżą (e6) i Królem (g8), aby związać Wieżę!',
        hint1: 'Czarna Wieża (e6) i Król (g8) stoją na tej samej jasnej przekątnej. Na jakie pole może stanąć Goniec z f1?',
        hint3: 'Goniec f1 → c4 wiąże czarną Wieżę na e6 prosto z Królem na g8!',
        wrongMoveFeedback: 'Znajdź pole c4 — stamtąd Goniec celuje przez Wieżę (e6) w samego Króla (g8)!',
        successFeedback: 'Podręcznikowe związanie! Wieża nie mogła uciec, Król odszedł — teraz zgarnij darmową Wieżę!',
      },
      {
        prompt: 'Zbij czarną Wieżę na e6 swoim Gońcem!',
        hint1: 'Kliknij Gońca na c4 i zbij Wieżę po przekątnej na e6.',
        hint3: 'Goniec c4 → e6 zdobywa Wieżę za darmo!',
        wrongMoveFeedback: 'Zbij niebronioną Wieżę na e6 od razu!',
        successFeedback: 'Znakomicie! Związanie dało Ci całą Wieżę — już błyszczy na Twojej lewej kryształowej tacce!',
      },
    ],
  },
  'scholars-mate-defense': {
    title: 'Obrona przed „szewskim matem”',
    subtitle: 'Pułapka w 4 ruchach na każdego nowicjusza — Ty rozbroisz ją w sekundę',
    intro: 'Uwaga! Czarne wyskoczyły Hetmanem (h4) i Gońcem (c5), celując w Twoje najsłabsze pole f2 obok Króla. Jeśli to zignorujesz, nastąpi H×f2# mat! Zatrzymaj cały atak jednym spokojnym ruchem pionka.',
    completionSummary: 'Wszystkie 17 lekcji za Tobą! Znasz już figury, roszadę, promocję, szacha, mata, pata, widełki, związanie i obronę przed szewskim matem. Czas na prawdziwe partie!',
    steps: [
      {
        prompt: 'Czarny Hetman na h4 grozi matem na f2! Zasłoń atak i odgoń Hetmana ruchem pionka g2 → g3!',
        hint1: 'Spójrz na pionka g2 obok f2: jeden krok naprzód odcina atak na f2 i od razu atakuje czarnego Hetmana!',
        hint3: 'Zagraj g2 → g3! Mat powstrzymany, pionek e4 jest broniony przez Sc3, a czarny Hetman musi uciekać!',
        wrongMoveFeedback: 'Ostrożnie! Pole f2 wciąż jest zagrożone matem. Zablokuj linię ruchem g2 → g3!',
        successFeedback: 'GRATULACJE!! Ukończyłaś WSZYSTKIE 17 lekcji akademii DREAMHALL Chess! Czas na „Gra z AI”!',
      },
    ],
  },
};
