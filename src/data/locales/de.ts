export interface LessonLocaleCopy {
  title: string;
  subtitle: string;
  intro: string;
  completionSummary: string;
  steps: {
    prompt: string;
    hint1: string;
    hint3: string;
    wrongMoveFeedback: string;
    successFeedback: string;
  }[];
}

export const LESSONS_DE: Record<string, LessonLocaleCopy> = {
  'meet-king': {
    title: 'Das Brett & dein König',
    subtitle: 'Die höchste Figur — gekrönt mit einem Kristallkreuz',
    intro: 'Ein Schachbrett hat 64 Felder. Merke dir die goldene Regel: Unten rechts liegt immer ein helles Feld. Du spielst mattiertes weißes Kristall und beginnst. Dein König ist die höchste Figur mit Kreuz und zieht 1 Feld in jede Richtung.',
    completionSummary: 'Jetzt erkennst du den König sofort an seinem Kreuz und seinem 1-Feld-Schritt. Als Nächstes: der Bauer!',
    steps: [
      {
        prompt: 'Klicke auf deinen weißen König (hohe Figur mit Kreuz) und ziehe 1 Feld vorwärts.',
        hint1: 'Suche die höchste weiße Figur in der untersten Reihe. Klicke sie an, um mögliche Felder zu sehen.',
        hint3: 'Klicke auf deinen König auf e1 und ziehe ihn ein Feld vorwärts nach e2.',
        wrongMoveFeedback: 'Ein gültiger Seitwärtsschritt — versuche diesmal direkt nach vorn Richtung Zentrum zu ziehen!',
        successFeedback: 'Wunderbar! Das war dein erster Schachzug. Ziel des Spiels ist es, deinen König zu schützen und den gegnerischen einzukreisen.',
      },
    ],
  },
  'pawn-step': {
    title: 'Der erste Schritt des Bauern',
    subtitle: 'Runder Kopf · beim ersten Zug 1 oder 2 Felder vor',
    intro: 'Der Bauer ist die kleinste Figur mit rundem Kopf. Bauern gehen immer 1 Feld geradeaus — außer bei ihrem allerersten Zug, da dürfen sie direkt 2 Felder nach vorn springen!',
    completionSummary: 'Bauern laufen vorwärts und dürfen zum Start zwei Felder vor. Als Nächstes: ihre überraschende Schlagregel!',
    steps: [
      {
        prompt: 'Nutze den Start-Boost deines Bauern vor dem König — ziehe ihn 2 Felder direkt ins Zentrum!',
        hint1: 'Klicke auf die kleine Figur mit rundem Kopf vor deinem König. Vor ihr erscheinen zwei goldene Ringe.',
        hint3: 'Ziehe den Bauern von e2 direkt nach e4 — der berühmteste Eröffnungszug der Welt!',
        wrongMoveFeedback: 'Ein Feld ist auch erlaubt, aber probiere den 2-Felder-Start bis zum markierten Feld e4!',
        successFeedback: 'Perfekt! Du hast das klassische e4 gespielt und sofort das Zentrum besetzt.',
      },
    ],
  },
  'pawn-capture': {
    title: 'Geheimnis des Bauern: Schräg schlagen',
    subtitle: 'Geht geradeaus, schlägt ein Feld diagonal',
    intro: 'Das überrascht fast alle Anfänger: Ein Bauer kann KEINE Figur direkt vor sich schlagen (sie blockiert ihn). Stattdessen schlägt er 1 Feld schräg nach vorn!',
    completionSummary: 'Jetzt beherrschst du alle Regeln des Bauern. Zeit für schwere Artillerie: den Turm!',
    steps: [
      {
        prompt: 'Der schwarze Bauer vor dir blockiert den Weg. Schlage den anderen schwarzen Bauern schräg!',
        hint1: 'Klicke auf deinen Bauern im Zentrum — das schlagbare Ziel leuchtet mit einem Korallenring.',
        hint3: 'Schlage den schwarzen Bauern auf d5 schräg von e4 aus.',
        wrongMoveFeedback: 'Lass den König stehen — wähle deinen Bauern auf e4 und schlage diagonal.',
        successFeedback: 'Volltreffer! Bauern gehen geradeaus und schlagen diagonal — und die Trophäe landet auf deiner Ablage!',
      },
    ],
  },
  'rook-route': {
    title: 'Die geraden Linien des Turms',
    subtitle: 'Kristallturm · gleitet geradeaus über freie Linien',
    intro: 'Der Turm sieht aus wie eine Burg mit Zinnen. Er zieht geradeaus — vor, zurück, links oder rechts — so weit der Weg frei ist, kann aber keine Figuren überspringen.',
    completionSummary: 'Türme lieben offene Linien. Als Nächstes: der elegante Läufer!',
    steps: [
      {
        prompt: 'Dein eigener Bauer blockiert dem Turm den Weg nach oben. Ziehe den Turm nach rechts auf die d-Linie, direkt unter den schwarzen Bauern auf d7!',
        hint1: 'Der schwarze Bauer steht auf der d-Linie. Welches Feld der Grundreihe liegt genau darunter?',
        hint3: 'Ziehe den Turm von a1 nach d1 — sofort ist der Weg nach oben frei!',
        wrongMoveFeedback: 'Stelle deinen Turm genau auf d1, in eine direkte Linie unter den Bauern auf d7.',
        successFeedback: 'Super vorbereitet! Die Linie ist offen — hol dir jetzt den Bauern auf d7!',
      },
      {
        prompt: 'Gleite die Linie hinauf und schlage den schwarzen Bauern auf d7!',
        hint1: 'Klicke auf deinen Turm auf d1 — er reicht bis ganz nach d7.',
        hint3: 'Ziehe den Turm von d1 nach d7, um den Bauern zu schlagen.',
        wrongMoveFeedback: 'Dein Turm zielt bereits direkt auf d7 — schlage den Bauern sofort!',
        successFeedback: 'Klasse! Du hast die Blockade umfahren und das Ziel abgeräumt.',
      },
    ],
  },
  'bishop-diagonal': {
    title: 'Die Diagonalen des Läufers',
    subtitle: 'Spitze Mitra · gleitet immer diagonal auf einer Feldfarbe',
    intro: 'Der Läufer zieht beliebig weit schräg über freie Diagonalen. Spannender Fakt: Ein Läufer, der auf einem hellen Feld startet, bleibt die gesamte Partie auf hellen Feldern!',
    completionSummary: 'Türme beherrschen Linien, Läufer die Diagonalen. Jetzt kommt der Star unseres Sets: der Springer!',
    steps: [
      {
        prompt: 'Dein weißer Läufer auf b1 sieht den schwarzen Springer quer über die Diagonale. Schlage ihn in einem Zug!',
        hint1: 'Verfolge die lange helle Diagonale von b1 nach rechts oben.',
        hint3: 'Ziehe deinen Läufer von b1 nach g6 und schlage den schwarzen Springer.',
        wrongMoveFeedback: 'Dein Läufer erreicht den schwarzen Springer auf g6 in einem einzigen Zug — probier es aus!',
        successFeedback: 'Präziser Treffer quer übers Brett! Läufer sind die Scharfschützen im Schach.',
      },
    ],
  },
  'knight-jump': {
    title: 'Der L-Sprung des Kristallspringers',
    subtitle: 'Die einzige Figur, die über andere Figuren springen kann!',
    intro: 'Der Springer bewegt sich wie ein „L“: 2 Felder in eine Richtung und 1 Feld zur Seite. Er ist die EINZIGE Figur, die eigene und gegnerische Figuren überspringt — und er wechselt bei jedem Sprung die Feldfarbe.',
    completionSummary: 'Du beherrschst die trickreichste Figur im Schach. Als Nächstes: die stärkste Figur — die Dame!',
    steps: [
      {
        prompt: 'Dein Springer auf d2 ist von Bauern umzingelt — egal! Springe über sie hinweg auf e4 Richtung schwarzer Turm.',
        hint1: 'Klicke auf deinen Kristallspringer auf d2 und sieh, wie mühelos er über die Bauern springt.',
        hint3: 'Springe mit dem Springer von d2 nach e4 (2 hoch, 1 rechts).',
        wrongMoveFeedback: 'Schöner Sprung! Lande diesmal genau auf dem markierten Feld e4.',
        successFeedback: 'Hast du gesehen, wie elegant er die Bauern übersprang? Das ist die Magie des Springers!',
      },
    ],
  },
  'queen-power': {
    title: 'Die Dame — königliche Kraft',
    subtitle: 'Kristallkrone · vereint die Kraft von Turm und Läufer',
    intro: 'Die Dame ist die mächtigste Figur im Schach. Sie zieht sowohl gerade (wie ein Turm) als auch schräg (wie ein Läufer) quer über das Brett. Pass gut auf sie auf!',
    completionSummary: 'Stufe 1 geschafft! Du kennst alle 6 Figuren. Weiter geht es mit Stufe 2: Schach und Matt!',
    steps: [
      {
        prompt: 'Der schwarze Turm auf h7 steht ungedeckt. Schlage ihn mit deiner Dame in einem diagonalen Zug!',
        hint1: 'Deine Dame steht auf b1 — klicke sie an und folge der langen Diagonale bis h7.',
        hint3: 'Ziehe die Dame von b1 nach h7 und schlage den schwarzen Turm.',
        wrongMoveFeedback: 'Deine Dame erreicht den Turm auf h7 direkt in einem Zug — hol ihn dir!',
        successFeedback: 'Makellos! Jetzt kennst du alle 6 Schachfiguren. Zeit zu lernen, wie man gewinnt!',
      },
    ],
  },
  'escape-check': {
    title: 'Schach! Rette deinen König',
    subtitle: 'Wird dein König angegriffen, musst du sofort reagieren',
    intro: 'Greift eine gegnerische Figur deinen König an, heißt das „Schach“ (sein Feld leuchtet rot). Schach darf man nie ignorieren: Du musst ausweichen, den Angriff blocken oder den Angreifer schlagen.',
    completionSummary: 'Hat ein König im Schach KEINEN Ausweg mehr, ist es SCHACHMATT — Sieg! Probieren wir dein erstes Matt.',
    steps: [
      {
        prompt: 'Der schwarze Turm auf a1 gibt deinem König SCHACH über die ganze Grundreihe! Ziehe deinen König in Sicherheit.',
        hint1: 'Die gesamte erste Reihe steht unter Feuer — seitwärts hilft nicht. Wohin kann der König?',
        hint3: 'Ziehe deinen König einen Schritt hoch in die 2. Reihe (d2, e2 oder f2).',
        wrongMoveFeedback: 'Dein König muss die erste Reihe verlassen. Ziehe ein Feld nach oben!',
        successFeedback: 'Gerettet! Merke dir die 3 Auswege bei Schach: Ausweichen · Blocken · Schlagen.',
      },
    ],
  },
  'first-checkmate': {
    title: 'Dein erstes Schachmatt in 1 Zug!',
    subtitle: 'König und Dame arbeiten als Team',
    intro: 'Der schwarze König sitzt in der Ecke auf h8 fest. Dein weißer König auf f6 versperrt ihm die Flucht UND deckt das Feld g7! Stelle deine Dame direkt vor ihn für Schachmatt.',
    completionSummary: 'Dein erstes echtes Schachmatt! Als Nächstes: wie man ein versehentliches Patt (Unentschieden) vermeidet.',
    steps: [
      {
        prompt: 'Setze den schwarzen König in einem Zug SCHACHMATT! Deine Dame muss dabei von deinem König gedeckt sein.',
        hint1: 'Wenn deine Dame nach g7 zieht, kann der schwarze König sie nicht schlagen — dein König auf f6 deckt g7!',
        hint3: 'Ziehe deine Dame von g5 nach g7 — das klassische gedeckte Matt!',
        wrongMoveFeedback: 'Noch kein Matt — ziehe deine Dame direkt nach g7, wo dein König sie schützt!',
        successFeedback: 'SCHACHMATT!! Glückwunsch zu deinem ersten Matt! Der schwarze König hat keinen Ausweg mehr.',
      },
    ],
  },
  'avoid-stalemate': {
    title: 'Achtung: Die Patt-Falle!',
    subtitle: 'Kein Schach + keine Züge = Unentschieden statt Sieg',
    intro: 'Ziehst du hier mit der Dame nach f7, steht der schwarze König auf h8 NICHT im Schach, hat aber keinen einzigen legalen Zug — das ist PATT (Remis)! Gib stattdessen echtes MATT auf der 8. Reihe.',
    completionSummary: 'Stufe 2 geschafft! Du beherrschst alle Spielregeln. Jetzt kommt der Spaß: Taktik & Geheimtipps!',
    steps: [
      {
        prompt: 'Meide die Patt-Falle (f7)! Finde den Damenzug, der sofort SCHACHMATT setzt.',
        hint1: 'Für Schachmatt MUSST du Schach geben! Von welchem Feld der obersten Reihe greift die Dame h8 an?',
        hint3: 'Ziehe deine Dame geradeaus von e6 nach e8 — sauberes Grundreihenmatt!',
        wrongMoveFeedback: 'Vorsicht! Du brauchst ein SCHACH auf der 8. Reihe, damit der König nicht entkommt. Probiere e8!',
        successFeedback: 'Bravo! Matt von Patt zu unterscheiden rettet Anfängern Dutzende gewonnene Partien.',
      },
    ],
  },
  'safe-capture': {
    title: 'Geheimnis #1: Ungedeckte Figuren erkennen',
    subtitle: 'Prüfe vor jedem Schlagen, ob die Figur gedeckt ist',
    intro: 'Die wichtigste Gewohnheit starker Spieler: Frage vor jedem Schlagen „Wer deckt dieses Feld?“. Deine Dame sieht zwei Ziele: den schwarzen Springer auf d5 (gedeckt vom Bauern e6!) und den Läufer auf a5 (völlig ungedeckt!).',
    completionSummary: 'Immer zu prüfen, was gedeckt ist, verdoppelt sofort deine Spielstärke. Als Nächstes: die berühmteste Schachtaktik!',
    steps: [
      {
        prompt: 'Wähle das sichere Schlagen! Verschenke deine wertvolle Dame nicht für einen gedeckten Springer.',
        hint1: 'Der schwarze Bauer auf e6 deckt d5 diagonal — das ist eine Falle. Welche Figur steht ganz allein?',
        hint3: 'Schlage den ungedeckten schwarzen Läufer auf a5 mit deiner Dame (d2 → a5)!',
        wrongMoveFeedback: 'Aufgepasst! Auf d5 schlägt der Bauer von e6 deine Dame! Nimm stattdessen den freien Läufer auf a5.',
        successFeedback: 'Clever gesehen! Ein gratis Läufer und deine Dame bleibt völlig sicher.',
      },
    ],
  },
  'knight-fork': {
    title: 'Die königliche Springergabel!',
    subtitle: 'Eine Figur greift zwei Ziele zugleich an — der Gegner kann nur eins retten',
    intro: 'Eine „Gabel“ ist die beliebteste Taktik im Schach. Dein Kristallspringer auf d5 kann auf ein Feld springen, von dem er dem schwarzen König SCHACH gibt UND gleichzeitig den Turm angreift!',
    completionSummary: 'Du beherrschst die Gabel! Als Nächstes: wie du jede Partie ohne Auswendiglernen stark beginnst.',
    steps: [
      {
        prompt: 'Finde den Sprung, mit dem dein Springer gleichzeitig König (e8) und Turm (a8) angreift!',
        hint1: 'Welches Feld liegt genau einen L-Sprung entfernt von e8 UND von a8?',
        hint3: 'Springe von d5 nach c7 — SCHACH dem König und Angriff auf den Turm!',
        wrongMoveFeedback: 'Suche das Feld, von dem der Springer BEIDE schwarzen Figuren zugleich bedroht (Tipp: c7)!',
        successFeedback: 'BRILLANT! Eine königliche Gabel! Der König musste nach d7 fliehen — schnapp dir jetzt den Turm!',
      },
      {
        prompt: 'Der König ist geflohen und ließ den Turm zurück. Schlage ihn mit dem Springer!',
        hint1: 'Klicke auf deinen Springer auf c7 und schlage den Turm in der Ecke auf a8.',
        hint3: 'Springe von c7 nach a8 und hol dir den Turm!',
        wrongMoveFeedback: 'Schlage den schwarzen Turm auf a8 jetzt sofort — du hast ihn dir verdient!',
        successFeedback: 'Fantastisch! Das war eine echte zweizügige Schachkombination!',
      },
    ],
  },
  'opening-principles': {
    title: '3 goldene Eröffnungsregeln',
    subtitle: 'Kein Auswendiglernen nötig — reine Schachlogik',
    intro: 'Vor dir steht das komplette 32-Figuren-Kristallset! Du musst keine Eröffnungsnamen lernen. Folge 3 goldenen Regeln: 1) Besetze das Zentrum. 2) Entwickle Springer & Läufer. 3) Bringe deinen König in Sicherheit.',
    completionSummary: 'Jetzt weißt du, wie du jede Partie selbstbewusst beginnst. Weiter geht es mit einem besonderen Königszug: der Rochade!',
    steps: [
      {
        prompt: 'Regel #1 — Das Zentrum! Ziehe einen deiner beiden Zentrumsbauern (e2 oder d2) 2 Felder vor.',
        hint1: 'Deine Zentrumsbauern stehen direkt vor König (e2) und Dame (d2).',
        hint3: 'Spiele e2 → e4 (oder d2 → d4) — du sicherst das Zentrum und öffnest Wege für Dame und Läufer!',
        wrongMoveFeedback: 'Erlaubt, aber für einen starken Start solltest du direkt mit e2→e4 oder d2→d4 ins Zentrum!',
        successFeedback: 'Schön! Schwarz antwortete mit e5. Jetzt Regel #2 — entwickle einen Springer!',
      },
      {
        prompt: 'Regel #2 — Entwicklung! Springe mit einem deiner Kristallspringer Richtung Zentrum (g1→f3 oder b1→c3).',
        hint1: 'Deine Springer stehen neben den Türmen auf der Grundreihe (b1 und g1).',
        hint3: 'Springe g1 → f3! Du entwickelst eine Figur und greifst sofort den Bauern auf e5 an!',
        wrongMoveFeedback: 'Ziehe diesmal einen Springer (g1→f3 oder b1→c3) — Springer lieben aktive Zentrumsfelder!',
        successFeedback: 'Super! Die goldenen Startregeln sitzen. Nur noch 4 Abschlusslektionen mit Spezialzügen & Taktik!',
      },
    ],
  },
  'castling': {
    title: 'Rochade — den König blitzschnell schützen',
    subtitle: 'Der einzige Zug, bei dem zwei Figuren gleichzeitig ziehen',
    intro: 'Sind die Felder zwischen König (e1) und Turm (h1) frei und beide noch unbewegt, darfst du ROCHIEREN: Ziehe den König 2 Felder nach rechts auf g1, und der Turm springt automatisch über ihn auf f1!',
    completionSummary: 'Jetzt überrascht dich die Rochade in keiner Partie mehr. Als Nächstes: Bauernumwandlung!',
    steps: [
      {
        prompt: 'Klicke auf deinen König (e1) und ziehe ihn 2 Felder nach rechts auf g1 für die kurze Rochade!',
        hint1: 'Zwischen König (e1) und rechtem Turm (h1) ist alles frei. Klicke auf den König und schau nach g1.',
        hint3: 'Ziehe deinen König von e1 nach g1 — der Turm von h1 springt automatisch nach f1!',
        wrongMoveFeedback: 'Probiere die Rochade: König auf e1 anklicken, dann zwei Felder rechts auf g1!',
        successFeedback: 'Magisch! Dein König sitzt sicher hinter den Bauern und dein Turm ist einsatzbereit.',
      },
    ],
  },
  'pawn-promotion': {
    title: 'Bauernumwandlung zur Dame!',
    subtitle: 'Erreiche die letzte Reihe und kröne eine neue Kristalldame',
    intro: 'Jeder kleine Bauer trägt eine Krone in der Tasche: Erreicht er den gegenüberliegenden Rand (8. Reihe), verwandelt er sich sofort in eine neue Kristalldame — und setzt hier direkt SCHACHMATT!',
    completionSummary: 'Bauernumwandlung gemeistert! Als Nächstes: die zweitwichtigste Taktik nach der Gabel — die Fesselung!',
    steps: [
      {
        prompt: 'Ziehe deinen weißen Bauern auf die letzte Reihe (b7 → b8) für die Damenumwandlung mit SCHACHMATT!',
        hint1: 'Dein Bauer auf b7 steht nur einen Schritt vor der 8. Reihe — schieb ihn vor!',
        hint3: 'Ziehe b7 → b8 — dein Bauer wird zur Dame und gibt sofort Grundreihenmatt!',
        wrongMoveFeedback: 'Lass den König stehen — schiebe deinen Bauern von b7 nach b8 für Dame und Matt!',
        successFeedback: 'WOW! Damenumwandlung + SCHACHMATT in einem Zug! Unterschätze nie einen Bauern im Endspiel.',
      },
    ],
  },
  'the-pin': {
    title: 'Die Fesselung — Gegner einfrieren',
    subtitle: 'Eine Figur vor dem König darf sich nicht wegbewegen',
    intro: 'Bei einer „Fesselung“ greift dein Läufer, Turm oder deine Dame eine gegnerische Figur an, hinter der der König steht. Diese Figur ist wie eingefroren — wegzuziehen wäre illegal!',
    completionSummary: 'Fesselung + Gabel sind deine taktischen Superkräfte. Eine letzte Lektion noch: das berühmte Schäfermatt abwehren!',
    steps: [
      {
        prompt: 'Ziehe deinen weißen Läufer (f1) auf dieselbe Diagonale wie den schwarzen Turm (e6) und König (g8), um den Turm zu fesseln!',
        hint1: 'Schwarzer Turm (e6) und König (g8) liegen auf einer hellen Diagonale. Welches Feld erreicht dein f1-Läufer?',
        hint3: 'Läufer f1 → c4 fesselt den schwarzen Turm auf e6 direkt gegen den König auf g8!',
        wrongMoveFeedback: 'Suche c4 — von dort zielt dein Läufer durch den Turm (e6) direkt auf den König (g8)!',
        successFeedback: 'Lehrbuch-Fesselung! Der Turm durfte sich nicht bewegen, der König floh — schnapp dir den freien Turm!',
      },
      {
        prompt: 'Schlage den schwarzen Turm auf e6 mit deinem Läufer!',
        hint1: 'Klicke auf deinen Läufer auf c4 und schlage den Turm diagonal auf e6.',
        hint3: 'Läufer c4 → e6 gewinnt den Turm gratis!',
        wrongMoveFeedback: 'Hol dir den ungedeckten Turm auf e6 sofort!',
        successFeedback: 'Brillant! Die Fesselung brachte dir einen ganzen Turm — schau auf deine linke Kristallablage!',
      },
    ],
  },
  'scholars-mate-defense': {
    title: 'Das Schäfermatt abwehren',
    subtitle: 'Die berühmte 4-Züge-Falle — und der ruhige Zug, der sie zerstört',
    intro: 'Achtung! Schwarz stürmt mit Dame (h4) und Läufer (c5) vor und zielt direkt auf dein schwächstes Feld f2 neben dem König. Ignorierst du es, folgt D×f2# Matt! Stoppe den gesamten Angriff mit einem ruhigen Bauernzug.',
    completionSummary: 'Alle 17 Lektionen geschafft! Du kennst alle Figuren, Rochade, Umwandlung, Schach, Matt, Patt, Gabel, Fesselung & Schäfermatt-Abwehr. Zeit für echte Partien!',
    steps: [
      {
        prompt: 'Die schwarze Dame auf h4 droht Matt auf f2! Blocke den Angriff und vertreibe die Dame mit g2 → g3!',
        hint1: 'Schau auf deinen Bauern g2 neben f2: Ein Schritt vorwärts blockt f2 UND greift die schwarze Dame an!',
        hint3: 'Spiele g2 → g3! Das Matt ist abgewehrt, dein e4-Bauer ist durch Sc3 gedeckt und die Dame muss fliehen!',
        wrongMoveFeedback: 'Vorsicht! Auf f2 droht weiter Matt durch die Dame (h4). Blocke mit g2 → g3!',
        successFeedback: 'GLÜCKWUNSCH!! Du hast alle 17 Lektionen von DREAMHALL Chess gemeistert! Ab in „Gegen KI spielen“!',
      },
    ],
  },
};
