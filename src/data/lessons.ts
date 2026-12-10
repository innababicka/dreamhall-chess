import type { LocalizedText } from '../i18n/translations';
import { LESSONS_DE } from './locales/de';
import { LESSONS_PL } from './locales/pl';
import { LESSONS_ES } from './locales/es';
import { LESSONS_FR } from './locales/fr';

interface CoreText {
  uk: string;
  cs: string;
  en: string;
}

interface RawLessonStep {
  acceptedMoves: string[];
  replyMove?: string;
  prompt: CoreText;
  hint1: CoreText;
  hintPiece: string;
  hintArrow: { from: string; to: string };
  hint3: CoreText;
  highlights?: { square: string; tone: 'gold' | 'threat' | 'goal' }[];
  wrongMoveFeedback: CoreText;
  successFeedback: CoreText;
}

interface RawLesson {
  id: string;
  stage: 'pieces' | 'goal' | 'tactics';
  number: number;
  title: CoreText;
  subtitle: CoreText;
  intro: CoreText;
  fen: string;
  focusSquare?: string;
  steps: RawLessonStep[];
  completionSummary: CoreText;
}

export interface LessonStep {
  acceptedMoves: string[];
  replyMove?: string;
  prompt: LocalizedText;
  hint1: LocalizedText;
  hintPiece: string;
  hintArrow: { from: string; to: string };
  hint3: LocalizedText;
  highlights?: { square: string; tone: 'gold' | 'threat' | 'goal' }[];
  wrongMoveFeedback: LocalizedText;
  successFeedback: LocalizedText;
}

export interface Lesson {
  id: string;
  stage: 'pieces' | 'goal' | 'tactics';
  number: number;
  title: LocalizedText;
  subtitle: LocalizedText;
  intro: LocalizedText;
  fen: string;
  focusSquare?: string;
  steps: LessonStep[];
  completionSummary: LocalizedText;
}

const RAW_LESSONS: RawLesson[] = [
  {
    id: 'meet-king',
    stage: 'pieces',
    number: 1,
    title: {
      uk: 'Дошка і твій Король',
      cs: 'Šachovnice a tvůj Král',
      en: 'The Board & Your King',
    },
    subtitle: {
      uk: 'Найважливіша фігура — з хрестиком на вершині',
      cs: 'Nejdůležitější figura — s křížkem na vrcholu',
      en: 'The tallest piece — crowned with a crystal cross',
    },
    intro: {
      uk: 'Шахівниця має 64 клітинки. Зверни увагу на правило: світла клітинка завжди справа внизу. Ти граєш світлим кришталем і завжди ходиш першою. Король — найголовніша фігура: він ходить на 1 клітинку в будь-який бік.',
      cs: 'Šachovnice má 64 polí. Všimni si zlatého pravidla: světlé pole je vždy vpravo dole. Hraješ matným bílým křišťálem a vždy táhneš první. Král je nejvyšší figura s křížkem a chodí o 1 pole libovolným směrem.',
      en: 'A chessboard has 64 squares — notice the golden rule: a light square always sits in your bottom-right corner. You play frosted white crystal and move first. Your King is the tallest piece with a cross: it steps 1 square in any direction.',
    },
    fen: '4k3/8/8/8/8/8/8/4K3 w - - 0 1',
    focusSquare: 'e1',
    steps: [
      {
        acceptedMoves: ['e1e2', 'e1d2', 'e1f2'],
        prompt: {
          uk: 'Знайди свого білого Короля (висока фігура з хрестиком) і зроби 1 крок уперед.',
          cs: 'Klepni na svého bílého Krále (vysoká figura s křížkem) a udělej 1 krok vpřed.',
          en: 'Tap your white King (the tall piece with the cross) and step 1 square forward.',
        },
        hint1: {
          uk: 'Шукай найвищу білу фігуру в нижньому ряду. Натисни на неї — дошка покаже доступні кроки.',
          cs: 'Hledej nejvyšší světlou figuru ve spodní řadě. Klepni na ni — šachovnice ti ukáže možné tahy.',
          en: 'Look for the tallest frosted piece on the back row. Tap it to see where it can step.',
        },
        hintPiece: 'e1',
        hintArrow: { from: 'e1', to: 'e2' },
        hint3: {
          uk: 'Натисни на Короля (e1) і перестав його на клітинку прямо перед ним (e2).',
          cs: 'Klepni na Krále na e1 a přesuň ho o jedno pole vpřed na e2.',
          en: 'Tap your King on e1 and move it one square forward to e2.',
        },
        highlights: [{ square: 'e1', tone: 'gold' }],
        wrongMoveFeedback: {
          uk: 'Це правильний хід Королем убік, але зараз спробуй ступити саме вперед — ближче до центру дошки!',
          cs: 'To je platný krok do strany, ale zkus teď vykročit přímo vpřed směrem ke středu šachovnice!',
          en: 'That is a legal sideways step — try stepping forward toward the center of the board!',
        },
        successFeedback: {
          uk: 'Чудово! Ти щойно зробила свій перший шаховий хід. Головна мета гри — захистити свого Короля і загнати в кут чужого.',
          cs: 'Skvělé! Právě jsi udělala svůj první šachový tah. Cílem hry je chránit svého Krále a chytit soupeřova.',
          en: 'Beautiful! You just made your first chess move. The goal of chess is to protect your King and trap your opponent’s.',
        },
      },
    ],
    completionSummary: {
      uk: 'Тепер ти знаєш: Король має хрестик на вершині і робить кроки по 1 клітинці. Йдемо знайомитися з пішаком!',
      cs: 'Teď už Krále bezpečně poznáš podle křížku a kroku o jedno pole. Další na řadě: Pěšec!',
      en: 'You now recognize the King by its cross and single-square step. Next up: the Pawn!',
    },
  },

  {
    id: 'pawn-step',
    stage: 'pieces',
    number: 2,
    title: {
      uk: 'Пішак — перший крок',
      cs: 'První krok Pěšce',
      en: 'The Pawn’s First Step',
    },
    subtitle: {
      uk: 'Кругла голівка · 1 або 2 клітинки на старті',
      cs: 'Kulatá hlavička · na startu 1 nebo 2 pole vpřed',
      en: 'Smooth round head · 1 or 2 squares from start',
    },
    intro: {
      uk: 'Пішак — найменша фігура з круглою голівкою. Пішаки ходять тільки вперед по 1 клітинці. Але на своєму найпершому ході зі стартової лінії пішак має суперсилу — може стрибнути одразу на 2 клітинки вперед!',
      cs: 'Pěšec je nejmenší figura s kulatou hlavičkou. Chodí pouze vpřed o 1 pole — ale na svém úplně prvním tahu ze základní řady může skočit rovnou o 2 pole vpřed!',
      en: 'The Pawn is the smallest piece with a smooth round head. Pawns only march forward 1 square at a time — except on their very first move, when they can leap 2 squares forward!',
    },
    fen: '4k3/8/8/8/8/8/4P3/4K3 w - - 0 1',
    focusSquare: 'e2',
    steps: [
      {
        acceptedMoves: ['e2e4'],
        prompt: {
          uk: 'Використай стартову суперсилу пішака перед Королем — посунь його на 2 клітинки вперед у самий центр!',
          cs: 'Využij startovní výhodu pěšce před Králem — posuň ho o 2 pole vpřed přímo do středu!',
          en: 'Use the pawn’s opening boost — push the pawn in front of your King 2 squares forward into the center!',
        },
        hint1: {
          uk: 'Натисни на маленьку фігуру з круглою голівкою прямо перед Королем. Побачиш два золоті кружечки попереду.',
          cs: 'Klepni na malou figuru s kulatou hlavičkou přímo před Králem. Uvidíš před ní dva zlaté kroužky.',
          en: 'Tap the small piece with the round head in front of your King. You will see two golden rings ahead.',
        },
        hintPiece: 'e2',
        hintArrow: { from: 'e2', to: 'e4' },
        hint3: {
          uk: 'Пересунь пішака з e2 одразу на e4 — це найпопулярніший перший хід у світі шахів!',
          cs: 'Posuň pěšce z e2 rovnou na e4 — nejslavnější zahajovací tah v šachu!',
          en: 'Move the pawn from e2 straight to e4 — the most iconic first move in chess!',
        },
        highlights: [
          { square: 'e2', tone: 'gold' },
          { square: 'e4', tone: 'goal' },
        ],
        wrongMoveFeedback: {
          uk: 'На 1 клітинку теж можна, але спробуй саме подвійний крок зі старту — аж на підсвічену клітинку e4!',
          cs: 'O jedno pole to jde také, ale zkus teď rovnou dvojkrok ze startu až na zvýrazněné pole e4!',
          en: 'One square is legal too, but try the 2-square opening leap all the way to the highlighted square e4!',
        },
        successFeedback: {
          uk: 'Ідеально! Ти щойно зіграла легендарний хід e4 — контроль центру з першої секунди.',
          cs: 'Paráda! Právě jsi zahrála klasické e4 — okamžitá kontrola středu.',
          en: 'Spot on! You just played the classic e4 — seizing the center right away.',
        },
      },
    ],
    completionSummary: {
      uk: 'Пішак ходить вперед, а зі старту може зробити подвійний крок. А як же він б’є чужі фігури? У наступному уроці — несподіване правило!',
      cs: 'Pěšec chodí vpřed a na prvním tahu může o dvě pole. V příští lekci tě čeká jeho překvapivé pravidlo braní!',
      en: 'Pawns march forward and can jump two squares on move one. Next: their surprising capture rule!',
    },
  },

  {
    id: 'pawn-capture',
    stage: 'pieces',
    number: 3,
    title: {
      uk: 'Секрет пішака: бій по діагоналі',
      cs: 'Tajemství Pěšce: bere šikmo',
      en: 'Pawn Secret: Diagonal Capture',
    },
    subtitle: {
      uk: 'Ходить прямо, але забирає фігури навскоси',
      cs: 'Chodí rovně, ale soupeřovy figury bere o jedno pole šikmo',
      en: 'Walks straight, captures one square diagonally',
    },
    intro: {
      uk: 'Це перше правило, яке дивує всіх новачків: пішак НЕ може побити фігуру прямо перед собою (вона його блокує). Зате він б’є на 1 клітинку вперед по діагоналі!',
      cs: 'Tohle pravidlo překvapí každého začátečníka: pěšec NEMŮŽE sebrat figuru přímo před sebou (ta ho blokuje). Místo toho bere o 1 pole šikmo vpřed!',
      en: 'Here is the rule that surprises every beginner: a pawn CANNOT capture a piece directly in front of it. Instead, it captures 1 square diagonally forward!',
    },
    fen: '4k3/8/8/3pp3/4P3/8/8/4K3 w - - 0 1',
    steps: [
      {
        acceptedMoves: ['e4d5'],
        prompt: {
          uk: 'Чорний пішак попереду заблокував дорогу прямо. Забери іншого чорного пішака по діагоналі!',
          cs: 'Černý pěšec vpředu ti blokuje cestu rovně. Seber druhého černého pěšce šikmo!',
          en: 'The black pawn ahead blocks your path. Capture the black pawn diagonally!',
        },
        hint1: {
          uk: 'Натисни на свого пішака в центрі — клітинка, яку можна побити, підсвітиться теплим кільцем.',
          cs: 'Klepni na svého pěšce ve středu — soupeřova figura, kterou můžeš vzít, se zvýrazní korálovým kroužkem.',
          en: 'Tap your center pawn — the enemy piece you can capture will glow with a coral ring.',
        },
        hintPiece: 'e4',
        hintArrow: { from: 'e4', to: 'd5' },
        hint3: {
          uk: 'Забери чорного пішака на d5 ходом навскоси з e4.',
          cs: 'Seber černého pěšce na d5 šikmým tahem z e4.',
          en: 'Capture the black pawn on d5 diagonally from e4.',
        },
        highlights: [{ square: 'd5', tone: 'goal' }],
        wrongMoveFeedback: {
          uk: 'Король тут ні до чого — вибери свого пішака в центрі (e4) і побий фігуру по діагоналі.',
          cs: 'Krále teď nech v klidu — vyber svého pěšce ve středu (e4) a ber šikmo.',
          en: 'Keep your King still — select your center pawn (e4) and capture diagonally.',
        },
        successFeedback: {
          uk: 'Бінго! Пішак ходить прямо, а атакує навскоси — запам’ятати це дуже легко.',
          cs: 'Přesně tak! Pěšec jde rovně, ale útočí šikmo — a podívej, trofej přistála na tvé boční poličce!',
          en: 'Exactly right! Pawns walk straight and strike diagonally — and watch your capture land on the side tray!',
        },
      },
    ],
    completionSummary: {
      uk: 'Тепер ти володієш усіма секретами пішака. Час познайомитися з важкою артилерією — Турою!',
      cs: 'Teď už ovládáš všechna pravidla pěšce. Na řadě je silná Věž!',
      en: 'You now know how pawns move and capture. Next up: the mighty Rook!',
    },
  },

  {
    id: 'rook-route',
    stage: 'pieces',
    number: 4,
    title: {
      uk: 'Тура — володар прямих ліній',
      cs: 'Věž — vládkyně rovných linií',
      en: 'The Rook’s Straight Lines',
    },
    subtitle: {
      uk: 'Схожа на кришталеву вежу · ходить прямо на будь-яку відстань',
      cs: 'Křišťálová věž · klouže rovně přes celou šachovnici',
      en: 'Crystal tower · slides straight as far as the path is clear',
    },
    intro: {
      uk: 'Тура виглядає як вежа із зубцями. Вона літає по прямих лініях — вгору, вниз, вліво чи вправо — на скільки завгодно клітинок, але НЕ вміє перестрибувати інші фігури.',
      cs: 'Věž vypadá jako křišťálová bašta s cimbuřím. Pohybuje se rovně — dopředu, dozadu, doleva i doprava — libovolně daleko, pokud jí nic nestojí v cestě.',
      en: 'The Rook looks like a faceted tower. It glides in straight lines — forward, back, left, or right — across the whole board, as long as nothing blocks its path.',
    },
    fen: '4k3/3p4/8/8/8/8/P7/R3K3 w - - 0 1',
    steps: [
      {
        acceptedMoves: ['a1d1'],
        replyMove: 'e8f8',
        prompt: {
          uk: 'Твій власний пішак заважає Турі піти прямо вгору. Переведи Туру вправо, щоб вийти на одну вертикаль із чорним пішаком (d7)!',
          cs: 'Tvůj vlastní pěšec blokuje Věži cestu nahoru. Posuň Věž doprava na sloupec d, přímo pod černého pěšce na d7!',
          en: 'Your own pawn blocks the Rook going straight up. Slide the Rook right to line up directly below the black pawn on d7!',
        },
        hint1: {
          uk: 'Чорний пішак стоїть на лінії d. На яку клітинку нижнього ряду треба стати Турі, щоб дивитися прямо на нього?',
          cs: 'Černý pěšec stojí na sloupci d. Na které pole spodní řady se musí Věž postavit, aby mířila přímo na něj?',
          en: 'The black pawn sits on the d-file. Which square on the bottom row lines up straight beneath it?',
        },
        hintPiece: 'a1',
        hintArrow: { from: 'a1', to: 'd1' },
        hint3: {
          uk: 'Пересунь Туру з a1 на d1 — шлях до чорного пішака відкриється!',
          cs: 'Přesuň Věž z a1 na d1 — cesta k černému pěšci se otevře!',
          en: 'Slide the Rook from a1 to d1 to line up a clean shot!',
        },
        highlights: [
          { square: 'd1', tone: 'goal' },
          { square: 'd7', tone: 'threat' },
        ],
        wrongMoveFeedback: {
          uk: 'Спробуй поставити Туру саме на d1 — прямо під чорним пішаком на d7.',
          cs: 'Zkus postavit Věž přesně na d1 — do jedné přímky pod černého pěšce na d7.',
          en: 'Try sliding the Rook onto d1 — lined up straight beneath the black pawn on d7.',
        },
        successFeedback: {
          uk: 'Супер! Лінія відкрита — тепер забирай чорного пішака одним довгим ходом через усю дошку!',
          cs: 'Skvěle! Linie je volná — teď seber černého pěšce jedním dlouhým tahem přes celou šachovnici!',
          en: 'Great setup! The lane is wide open — now sweep across the board and capture that pawn!',
        },
      },
      {
        acceptedMoves: ['d1d7'],
        prompt: {
          uk: 'Забирай чорного пішака на d7 прямою атакою Тури!',
          cs: 'Proleť po sloupci d a seber černého pěšce na d7!',
          en: 'Sweep up the board and capture the black pawn on d7!',
        },
        hint1: {
          uk: 'Натисни на свою Туру на d1 — вона дістає аж до чорного пішака на d7.',
          cs: 'Klepni na svou Věž na d1 — dosáhne až k černému pěšci na d7.',
          en: 'Tap your Rook on d1 — it reaches all the way to the black pawn on d7.',
        },
        hintPiece: 'd1',
        hintArrow: { from: 'd1', to: 'd7' },
        hint3: {
          uk: 'Хід Турою з d1 на d7 забирає чорного пішака.',
          cs: 'Tah Věží z d1 na d7 sebere černého pěšce.',
          en: 'Slide your Rook from d1 to d7 to capture the pawn.',
        },
        highlights: [{ square: 'd7', tone: 'goal' }],
        wrongMoveFeedback: {
          uk: 'Тура вже націлена прямо на чорного пішака d7 — забирай його!',
          cs: 'Věž už míří přímo na černého pěšce d7 — seber ho!',
          en: 'Your Rook is lined up directly on d7 — go ahead and capture it!',
        },
        successFeedback: {
          uk: 'Блискуче! Ти проклала маршрут в обхід перешкоди і забрала фігуру.',
          cs: 'Výborně! Objela jsi překážku a přesně zasáhla cíl.',
          en: 'Brilliant! You routed around the blocker and won the target.',
        },
      },
    ],
    completionSummary: {
      uk: 'Тура любить відкриті лінії без перешкод. Далі — елегантний Слон!',
      cs: 'Věže milují otevřené sloupce. Další figura: elegantní Střelec!',
      en: 'Rooks love open lanes. Next: the sleek diagonal Bishop!',
    },
  },

  {
    id: 'bishop-diagonal',
    stage: 'pieces',
    number: 5,
    title: {
      uk: 'Слон — майстер діагоналей',
      cs: 'Střelec — mistr diagonál',
      en: 'The Bishop’s Diagonals',
    },
    subtitle: {
      uk: 'Загострена вершина · ковзає тільки по діагоналі одного кольору',
      cs: 'Špičatá mitra · klouže šikmo po polích jedné barvy',
      en: 'Tapered mitre · glides diagonally on one square color forever',
    },
    intro: {
      uk: 'Слон ходить по діагоналях на будь-яку відстань, поки шлях вільний. Цікавий факт: якщо Слон почав гру на світлій клітинці, він усе життя залишиться на світлих клітинках!',
      cs: 'Střelec se pohybuje šikmo po diagonálách libovolně daleko. Zajímavost: pokud začne partii na světlém poli, zůstane na světlých polích po celou hru!',
      en: 'The Bishop glides diagonally across any number of clear squares. Fun secret: a Bishop that starts on a light square stays on light squares for the entire game!',
    },
    fen: '4k3/8/6n1/8/8/8/8/1B2K3 w - - 0 1',
    steps: [
      {
        acceptedMoves: ['b1g6'],
        prompt: {
          uk: 'Твій білий Слон на b1 бачить чорного Коня через всю діагональ. Забери його одним рухом!',
          cs: 'Tvůj bílý Střelec na b1 vidí černého Jezdce přes celou diagonálu. Seber ho jedním tahem!',
          en: 'Your white Bishop on b1 sees the black Knight all the way across the diagonal. Capture it in one sweep!',
        },
        hint1: {
          uk: 'Проведи очима довгу світлу діагональ від Слона (b1) вправо і вгору.',
          cs: 'Sleduj očima dlouhou světlou diagonálu od Střelce na b1 nahoru doprava.',
          en: 'Trace the long light diagonal up and right from your Bishop on b1.',
        },
        hintPiece: 'b1',
        hintArrow: { from: 'b1', to: 'g6' },
        hint3: {
          uk: 'Слон з b1 ковзає прямо на g6 і забирає чорного Коня.',
          cs: 'Střelec z b1 klouže přímo na g6 a bere černého Jezdce.',
          en: 'Slide your Bishop from b1 to g6 to capture the black Knight.',
        },
        highlights: [{ square: 'g6', tone: 'goal' }],
        wrongMoveFeedback: {
          uk: 'Слон може дістати аж до чорного Коня на g6 за один хід — спробуй!',
          cs: 'Střelec dosáhne až k černému Jezdci na g6 na jeden tah — zkus to!',
          en: 'Your Bishop reaches all the way to the black Knight on g6 in one move — try it!',
        },
        successFeedback: {
          uk: 'Точний постріл через усю дошку! Слони — справжні снайпери шахів.',
          cs: 'Přesný zásah přes celou šachovnici! Střelci jsou opravdoví odstřelovači.',
          en: 'Clean sniper shot across the board! Bishops dominate long diagonals.',
        },
      },
    ],
    completionSummary: {
      uk: 'Тура — прямі лінії, Слон — діагоналі. А тепер знайомся з головною зіркою нашого кришталевого набору — Конем!',
      cs: 'Věž ovládá rovné linie, Střelec diagonály. Teď přichází hvězda naší křišťálové sady — Jezdec!',
      en: 'Rooks own straight lines, Bishops own diagonals. Next: the star of our crystal set — the Knight!',
    },
  },

  {
    id: 'knight-jump',
    stage: 'pieces',
    number: 6,
    title: {
      uk: 'Кришталевий Кінь — стрибок літерою «Г»',
      cs: 'Křišťálový Jezdec — skok do tvaru „L“',
      en: 'The Crystal Knight’s L-Jump',
    },
    subtitle: {
      uk: 'Єдина фігура, яка вміє перестрибувати інші фігури!',
      cs: 'Jediná figura, která dokáže přeskakovat ostatní!',
      en: 'The only piece that can leap right over other pieces!',
    },
    intro: {
      uk: 'Кінь ходить літерою «Г»: 2 клітинки в один бік і 1 клітинка вбік. Він ЄДИНИЙ у шахах може перестрибувати і свої, і чужі фігури! Придивись: після кожного стрибка Кінь змінює колір клітинки.',
      cs: 'Jezdec skáče do tvaru písmene L: 2 pole jedním směrem a 1 pole do strany. Jako JEDINÝ v šachu může přeskakovat vlastní i soupeřovy figury a po každém skoku změní barvu pole.',
      en: 'The Knight leaps in an L-shape: 2 squares one way, then 1 square to the side. It is the ONLY piece in chess that jumps over other pieces! Notice how it always lands on the opposite square color.',
    },
    fen: '4k3/8/8/4r3/8/2PP4/2PN4/4K3 w - - 0 1',
    focusSquare: 'd2',
    steps: [
      {
        acceptedMoves: ['d2e4'],
        replyMove: 'e8f8',
        prompt: {
          uk: 'Твій Кінь на d2 оточений пішаками, але йому байдуже! Перестрибни через пішаків на клітинку e4, щоб наблизитися до чорної Тури.',
          cs: 'Tvůj Jezdec na d2 je obklopený pěšci, ale to mu vůbec nevadí! Přeskoč je na pole e4 blíž k černé Věži.',
          en: 'Your Knight on d2 is boxed in by pawns — no problem! Jump over your pawns onto e4 to approach the black Rook.',
        },
        hint1: {
          uk: 'Натисни на кришталевого Коня на d2 — побачиш, як він легко перестрибує через пішаків.',
          cs: 'Klepni na křišťálového Jezdce na d2 — uvidíš, jak snadno přeskočí pěšce.',
          en: 'Tap your crystal Knight on d2 — watch how it leaps straight over the pawns.',
        },
        hintPiece: 'd2',
        hintArrow: { from: 'd2', to: 'e4' },
        hint3: {
          uk: 'Стрибай Конем з d2 на e4 (2 вгору і 1 праворуч).',
          cs: 'Skoč Jezdcem z d2 na e4 (2 pole nahoru a 1 doprava).',
          en: 'Leap the Knight from d2 to e4 (2 up and 1 right).',
        },
        highlights: [{ square: 'e4', tone: 'goal' }],
        wrongMoveFeedback: {
          uk: 'Класний стрибок! Але спробуй стрибнути саме на підсвічену клітинку e4.',
          cs: 'Hezký skok! Zkus teď dopadnout přímo na zvýrazněné pole e4.',
          en: 'Nice leap! Try landing on the highlighted e4 square.',
        },
        successFeedback: {
          uk: 'Бачила, як граціозно він перестрибнув пішаків? Оце і є магія Коня!',
          cs: 'Viděla jsi, jak ladně přeskočil pěšce? V tom je celé kouzlo Jezdce!',
          en: 'Did you see how gracefully it cleared the pawns? That is the Knight’s magic!',
        },
      },
    ],
    completionSummary: {
      uk: 'Ти освоїла найхитрішу фігуру в шахах. Далі — найсильніша фігура на дошці: Ферзь!',
      cs: 'Zvládla jsi nejzáludnější figuru na šachovnici. A teď ta nejsilnější: Dáma!',
      en: 'You mastered the trickiest piece on the board. Next: the most powerful one — the Queen!',
    },
  },

  {
    id: 'queen-power',
    stage: 'pieces',
    number: 7,
    title: {
      uk: 'Ферзь — найсильніша фігура',
      cs: 'Dáma — královská síla',
      en: 'The Queen — Royal Power',
    },
    subtitle: {
      uk: 'Корона з перлинами · поєднує силу Тури і Слона',
      cs: 'Křišťálová korunka · spojuje sílu Věže a Střelce',
      en: 'Crystal coronet · combines Rook and Bishop power',
    },
    intro: {
      uk: 'Ферзь (Королева) — наймогутніша фігура у шахах. Вона може ходити і по прямих (як Тура), і по діагоналях (як Слон) на будь-яку відстань. Бережи її!',
      cs: 'Dáma je nejsilnější figura v šachu. Může se pohybovat rovně (jako Věž) i šikmo (jako Střelec) libovolně daleko. Dobře si ji hlídej!',
      en: 'The Queen is the strongest piece in chess. She glides both straight (like a Rook) and diagonally (like a Bishop) across the board. Guard her well!',
    },
    fen: '4k3/7r/8/8/8/8/8/1Q2K3 w - - 0 1',
    steps: [
      {
        acceptedMoves: ['b1h7'],
        prompt: {
          uk: 'Чорна Тура на h7 залишилася без захисту. Забери її Ферзем за один діагональний хід!',
          cs: 'Černá Věž na h7 zůstala bez ochrany. Seber ji Dámou jedním dlouhým šikmým tahem!',
          en: 'The black Rook on h7 is undefended. Capture it with your Queen in a single diagonal sweep!',
        },
        hint1: {
          uk: 'Ферзь стоїть на b1 — натисни на неї і подивись на довгу діагональ аж до кута h7.',
          cs: 'Dáma stojí na b1 — klepni na ni a sleduj dlouhou diagonálu až k poli h7.',
          en: 'Your Queen stands on b1 — tap her and trace the long diagonal all the way to h7.',
        },
        hintPiece: 'b1',
        hintArrow: { from: 'b1', to: 'h7' },
        hint3: {
          uk: 'Пересунь Ферзя з b1 на h7 і забери чорну Туру.',
          cs: 'Přesuň Dámu z b1 na h7 a seber černou Věž.',
          en: 'Glide the Queen from b1 to h7 to capture the black Rook.',
        },
        highlights: [{ square: 'h7', tone: 'goal' }],
        wrongMoveFeedback: {
          uk: 'Ферзь дістає до чорної Тури на h7 за один хід — забери її прямо зараз!',
          cs: 'Dáma dosáhne na černou Věž na h7 jedním tahem — seber ji hned!',
          en: 'Your Queen reaches the black Rook on h7 in one move — capture it right away!',
        },
        successFeedback: {
          uk: 'Бездоганно! Тепер ти знаєш усі 6 шахових фігур. Переходимо до найцікавішого: як вигравати партії!',
          cs: 'Bezchybné! Teď už znáš všech 6 šachových figur. Čas na Fázi 2: jak partii vyhrát!',
          en: 'Flawless! You now know all 6 chess pieces. Time for Stage 2: how to actually win!',
        },
      },
    ],
    completionSummary: {
      uk: 'Етап 1 пройдено! Ти знаєш Короля, Ферзя, Туру, Слона, Коня і Пішака. Попереду — Шах і Мат!',
      cs: 'Fáze 1 hotová! Znáš Krále, Dámu, Věž, Střelce, Jezdce i Pěšce. Další krok: Šach a Mat!',
      en: 'Stage 1 complete! You know all six pieces. Next: Check and Checkmate!',
    },
  },

  {
    id: 'escape-check',
    stage: 'goal',
    number: 8,
    title: {
      uk: 'Шах! Врятуй Короля',
      cs: 'Šach! Zachraň Krále',
      en: 'Check! Save Your King',
    },
    subtitle: {
      uk: 'Коли Король під ударом, його треба негайно захистити',
      cs: 'Když je Král napadený, musíš okamžitě reagovat',
      en: 'When your King is attacked, you must answer immediately',
    },
    intro: {
      uk: 'Коли чужа фігура атакує твого Короля — це «Шах» (клітинка Короля спалахує червоним). Правила забороняють ігнорувати шах: треба або відійти Королем, або перекрити удар, або побити нападника.',
      cs: 'Když soupeř útočí na tvého Krále, je to „Šach“ (pole pod Králem zčervená). Šach nejde ignorovat: musíš Králem ustoupit, útok zakrýt, nebo útočníka sebrat.',
      en: 'When an enemy attacks your King, it is called “Check” (your King glows crimson). You must respond immediately: move the King to safety, block the attack, or capture the attacker.',
    },
    fen: '4k3/8/8/8/8/8/8/r3K3 w - - 0 1',
    steps: [
      {
        acceptedMoves: ['e1d2', 'e1e2', 'e1f2'],
        prompt: {
          uk: 'Чорна Тура з a1 оголосила ШАХ твоєму Королю вздовж усього нижнього ряду! Відійди Королем у безпеку.',
          cs: 'Černá Věž z a1 dává tvému Králi ŠACH přes celou první řadu! Ustoupí Král do bezpečí?',
          en: 'The black Rook on a1 is checking your King along the entire back row! Step your King to a safe square.',
        },
        hint1: {
          uk: 'Весь нижній ряд під ударом Тури, тому крок вліво чи вправо не допоможе. Куди ступити?',
          cs: 'Celá spodní řada je pod palbou Věže, takže krok do strany nepomůže. Kam může Král ustoupit?',
          en: 'The entire bottom row is under attack by the Rook, so sideways won’t work. Where can the King step?',
        },
        hintPiece: 'e1',
        hintArrow: { from: 'e1', to: 'e2' },
        hint3: {
          uk: 'Зроби крок Королем вгору на другий ряд (d2, e2 або f2) — поза лінією вогню Тури.',
          cs: 'Udělej Králem krok nahoru na druhou řadu (d2, e2 nebo f2) — mimo dosah Věže.',
          en: 'Step your King up to the second rank (d2, e2, or f2) — out of the Rook’s line of fire.',
        },
        highlights: [{ square: 'a1', tone: 'threat' }],
        wrongMoveFeedback: {
          uk: 'Король все ще в небезпеці. Зроби крок вгору на 2-й ряд!',
          cs: 'Král musí opustit první řadu. Vykroč nahoru na 2. řadu!',
          en: 'Your King needs to leave the first rank. Step upward to the 2nd row!',
        },
        successFeedback: {
          uk: 'Врятовано! Запам’ятай три способи вийти з шаху: Відійти · Перекритися · Побити нападника.',
          cs: 'V bezpečí! Pamatuj si 3 způsoby obrany proti šachu: Ustoupit · Zakrýt · Sebrat útočníka.',
          en: 'Safe! Remember the three escapes from check: Move · Block · Capture.',
        },
      },
    ],
    completionSummary: {
      uk: 'Коли Королю вже НЕМА куди тікати, перекритися чи побити нападника — це МАТ, перемога! Спробуймо поставити твій перший мат.',
      cs: 'Když už Král v šachu NEMÁ žádnou obranu — je to MAT a konec hry! Pojď dát svůj první mat.',
      en: 'When a King in check has NO escape left — that is CHECKMATE, game over! Let’s deliver your first mate.',
    },
  },

  {
    id: 'first-checkmate',
    stage: 'goal',
    number: 9,
    title: {
      uk: 'Твій перший МАТ в 1 хід!',
      cs: 'Tvůj první MAT prvním tahem!',
      en: 'Your First Checkmate in 1!',
    },
    subtitle: {
      uk: 'Король і Ферзь працюють у команді',
      cs: 'Král a Dáma spolupracují jako tým',
      en: 'King and Queen working as a team',
    },
    intro: {
      uk: 'Чорний Король затиснутий у кутку на h8. Твій білий Король на f6 вже перекрив йому вихід, а ще захищає клітинку g7! Якщо поставиш Ферзя прямо перед чорним Королем — йому кінець.',
      cs: 'Černý Král je zatlačený v rohu na h8. Tvůj bílý Král na f6 mu blokuje únik a zároveň kryje pole g7! Postav Dámu přímo před černého Krále a je to mat.',
      en: 'The black King is cornered on h8. Your white King on f6 already blocks his escape AND guards the g7 square! Slide your Queen right in front of him for checkmate.',
    },
    fen: '7k/8/5K2/6Q1/8/8/8/8 w - - 0 1',
    steps: [
      {
        acceptedMoves: ['g5g7'],
        prompt: {
          uk: 'Постав чорному Королю МАТ за один хід! Ферзь має бути під захистом твого Короля.',
          cs: 'Dej černému Králi MAT jedním tahem! Postav Dámu na pole, které chrání tvůj vlastní Král.',
          en: 'Deliver CHECKMATE in one move! Place your Queen where your own King protects her.',
        },
        hint1: {
          uk: 'Якби Ферзь став на g7 — чи зміг би чорний Король його побити? Ні, бо твій Король на f6 захищає g7!',
          cs: 'Kdyby Dáma stoupla na g7, mohl by ji černý Král vzít? Ne — protože pole g7 kryje tvůj Král z f6!',
          en: 'If your Queen steps onto g7, can the black King capture her? No — because your King on f6 defends g7!',
        },
        hintPiece: 'g5',
        hintArrow: { from: 'g5', to: 'g7' },
        hint3: {
          uk: 'Пересунь Ферзя з g5 на g7 — це класичний «поцілунок смерті» (мат в 1 хід)!',
          cs: 'Přesuň Dámu z g5 na g7 — klasický krytý mat v 1 tahu!',
          en: 'Move your Queen from g5 to g7 — the classic defended checkmate!',
        },
        highlights: [{ square: 'g7', tone: 'goal' }],
        wrongMoveFeedback: {
          uk: 'Це ще не мат — чорний Король зможе втекти або залишиться без шаху. Спробуй поставити Ферзя прямо на g7 під захист твого Короля!',
          cs: 'To ještě není mat — zkus přesunout Dámu přímo na g7 pod ochranu svého Krále!',
          en: 'Not quite checkmate yet — try moving your Queen straight to g7 where your King protects her!',
        },
        successFeedback: {
          uk: 'МАТ!! Вітаю з твоїм першим матом! Чорний Король під ударом, не може втекти і не може побити захищеного Ферзя.',
          cs: 'MAT!! Gratuluju k prvnímu matu! Černý Král je napadený, nemůže utéct a krytou Dámu sebrat nesmí.',
          en: 'CHECKMATE!! Congratulations on your first mate! The black King is attacked, trapped, and cannot take your defended Queen.',
        },
      },
    ],
    completionSummary: {
      uk: 'Ти щойно поставила справжній мат! Але в шахах є підступна пастка — ПАТ (випадкова нічия). Розберемо її за 30 секунд.',
      cs: 'Právě jsi dala svůj první mat! V další lekci se naučíš vyhnout zákeřné pasti zvané PAT (nechtěná remíza).',
      en: 'You just delivered your first real checkmate! Next: how to avoid accidentally gifting a draw (Stalemate).',
    },
  },

  {
    id: 'avoid-stalemate',
    stage: 'goal',
    number: 10,
    title: {
      uk: 'Обережно: пастка Пату!',
      cs: 'Pozor na past jménem Pat!',
      en: 'Watch Out: The Stalemate Trap!',
    },
    subtitle: {
      uk: 'Немає шаху + немає ходів = нічия замість перемоги',
      cs: 'Žádný šach + žádné tahy = remíza místo výhry',
      en: 'No check + no legal moves = an accidental draw',
    },
    intro: {
      uk: 'У цій позиції, якщо ти підеш Ферзем на f7 — чорний Король на h8 НЕ буде під шахом, але не матиме жодного дозволеного ходу. Це ПАТ — прикра нічия! Замість цього постав справжній МАТ по верхній лінії.',
      cs: 'Pokud tady zahraješ Dámou na f7, černý Král na h8 nebude v šachu, ale nebude mít žádný legální tah — to je PAT (remíza)! Místo toho dej čistý MAT na 8. řadě.',
      en: 'Here, moving your Queen to f7 leaves the black King NOT in check, yet with zero legal moves — that is STALEMATE (a draw)! Instead, deliver real CHECKMATE on the back rank.',
    },
    fen: '7k/8/4Q1K1/8/8/8/8/8 w - - 0 1',
    steps: [
      {
        acceptedMoves: ['e6e8'],
        prompt: {
          uk: 'Не потрап у пастку пату (f7)! Знайди єдиний хід Ферзем, який одразу ставить МАТ.',
          cs: 'Vyhni se patové pasti (f7)! Najdi tah Dámou, který okamžitě dává MAT.',
          en: 'Avoid the stalemate trap (f7)! Find the Queen move that delivers instant CHECKMATE.',
        },
        hint1: {
          uk: 'Щоб був мат, треба ОБОВ’ЯЗКОВО оголосити шах! З якої клітинки верхнього ряду Ферзь атакує h8?',
          cs: 'Mat MUSÍ dávat šach! Ze kterého pole horní řady Dáma napadne Krále na h8?',
          en: 'Checkmate MUST give check! Which square on the top row attacks the King on h8?',
        },
        hintPiece: 'e6',
        hintArrow: { from: 'e6', to: 'e8' },
        hint3: {
          uk: 'Посунь Ферзя прямо вгору з e6 на e8 — це чистий мат по 8-й лінії!',
          cs: 'Posuň Dámu rovně nahoru z e6 na e8 — čistý mat na poslední řadě!',
          en: 'Slide your Queen straight up from e6 to e8 — clean back-rank checkmate!',
        },
        highlights: [
          { square: 'f7', tone: 'threat' },
          { square: 'e8', tone: 'goal' },
        ],
        wrongMoveFeedback: {
          uk: 'Обережно! Тобі потрібен хід із ШАХОМ по верхньому ряду, щоб чорний Король не втік. Спробуй e8!',
          cs: 'Opatrně! Potřebuješ tah se ŠACHEM po horní řadě, aby Král nemohl uniknout. Zkus e8!',
          en: 'Careful! You need a CHECK along the top rank so the black King cannot escape. Try e8!',
        },
        successFeedback: {
          uk: 'Браво! Ти відчула різницю між матом і патом — це економить новачкам десятки перемог.',
          cs: 'Bravo! Rozlišit mat a pat zachrání začátečníkům desítky vyhraných partií.',
          en: 'Bravo! Knowing Checkmate vs Stalemate saves beginners dozens of won games.',
        },
      },
    ],
    completionSummary: {
      uk: 'Етап 2 завершено! Ти знаєш усі базові правила гри. Тепер — найсмачніше: тактика, хитрості і початок справжньої партії!',
      cs: 'Fáze 2 dokončena! Znáš všechna základní pravidla. Teď to nejzábavnější: taktika a šachové triky!',
      en: 'Stage 2 complete! You know the rules of chess. Now for the fun part: tactics & secrets!',
    },
  },

  {
    id: 'safe-capture',
    stage: 'tactics',
    number: 11,
    title: {
      uk: 'Хитрість №1: Не хапай приманку!',
      cs: 'Trik č. 1: Nenech se nachytat!',
      en: 'Secret #1: Spot the Undefended Piece',
    },
    subtitle: {
      uk: 'Завжди перевіряй, чи захищена фігура суперника',
      cs: 'Vždy si ověř, jestli soupeřovu figuru někdo nekryje',
      en: 'Always check whether an enemy piece has a bodyguard',
    },
    intro: {
      uk: 'Головний секрет шахової логіки: перед тим як щось побити, запитай себе — «А хто цю фігуру захищає?». Тут твій Ферзь бачить два трофеї: чорного Коня на d5 (захищений пішаком e6!) і чорного Слона на a5 (зовсім без захисту!).',
      cs: 'Zlatý zvyk silných hráčů: než cokoliv vezmeš, zeptej se „Kdo tu figuru kryje?“. Tvá Dáma vidí dva cíle: černého Jezdce na d5 (krytý pěšcem z e6!) a černého Střelce na a5 (úplně bez ochrany!).',
      en: 'The #1 habit of smart players: before capturing, ask “Is it defended?” Your Queen sees two targets: the black Knight on d5 (guarded by the pawn on e6!) and the black Bishop on a5 (completely undefended!).',
    },
    fen: '4k3/8/4p3/b2n4/8/8/3Q4/4K3 w - - 0 1',
    steps: [
      {
        acceptedMoves: ['d2a5'],
        prompt: {
          uk: 'Обери безпечне взяття! Не підстав свого Ферзя під чорного пішака.',
          cs: 'Vyber bezpečné braní! Nevyměň svou cennou Dámu za krytého Jezdce.',
          en: 'Choose the safe capture! Don’t trade your precious Queen for a guarded Knight.',
        },
        hint1: {
          uk: 'Чорний пішак на e6 б’є по діагоналі на d5 — тому Кінь там захищений. А хто на дошці стоїть сам-один?',
          cs: 'Černý pěšec na e6 hlídá šikmo pole d5, takže Jezdec je past. Která černá figura stojí úplně sama?',
          en: 'The black pawn on e6 guards d5 diagonally, so that Knight is a trap. Which enemy piece stands all alone?',
        },
        hintPiece: 'd2',
        hintArrow: { from: 'd2', to: 'a5' },
        hint3: {
          uk: 'Забери беззахисного чорного Слона на a5 ходом Ферзя (d2 → a5)!',
          cs: 'Seber nechráněného černého Střelce na a5 Dámou (d2 → a5)!',
          en: 'Capture the undefended black Bishop on a5 with your Queen (d2 → a5)!',
        },
        highlights: [
          { square: 'd5', tone: 'threat' },
          { square: 'a5', tone: 'goal' },
        ],
        wrongMoveFeedback: {
          uk: 'Ой! На d5 тебе одразу поб’є чорний пішак з e6 — ти втратиш Ферзя! Забери натомість беззахисного Слона на a5.',
          cs: 'Pozor! Na d5 ti Dámu hned sebere černý pěšec z e6! Vezmi raději nechráněného Střelce na a5.',
          en: 'Watch out! On d5 the black pawn from e6 recaptures your Queen! Take the free Bishop on a5 instead.',
        },
        successFeedback: {
          uk: 'Розумний вибір! Безкоштовний Слон — і твій Ферзь у повній безпеці.',
          cs: 'Chytrá volba! Střelec zadarmo a tvá Dáma zůstává v bezpečí.',
          en: 'Smart eye! A free Bishop and your Queen stays completely safe.',
        },
      },
    ],
    completionSummary: {
      uk: 'Звичка перевіряти «хто захищає цю клітинку?» миттєво піднімає рівень гри вдвічі. Далі — найефектніший прийом у шахах!',
      cs: 'Zvyk hlídat si „kdo to pole kryje?“ ti okamžitě zvedne úroveň hry. Další na řadě: nejslavnější šachový trik!',
      en: 'Always asking “who guards that square?” instantly doubles your playing strength. Next: the most dazzling tactic in chess!',
    },
  },

  {
    id: 'knight-fork',
    stage: 'tactics',
    number: 12,
    title: {
      uk: 'Королівська вилка Конем!',
      cs: 'Královská vidlice Jezdcem!',
      en: 'The Royal Knight Fork',
    },
    subtitle: {
      uk: 'Одна фігура атакує одразу дві цілі — суперник не встигає врятувати обидві',
      cs: 'Jedna figura napadá dva cíle najednou — soupeř zachrání jen jeden',
      en: 'Attack two targets at once — your opponent can only save one',
    },
    intro: {
      uk: '«Вилка» — найулюбленіша хитрість шахістів. Твій кришталевий Кінь на d5 може стрибнути туди, звідки оголосить ШАХ чорному Королю і ОДНОЧАСНО нападе на чорну Туру! Король муситиме тікати, а ти забереш Туру.',
      cs: '„Vidlice“ je nejoblíbenější šachová finta. Tvůj křišťálový Jezdec na d5 může skočit na pole, odkud dá ŠACH černému Králi a ZÁROVEŇ napadne černou Věž! Král musí ustoupit a Věž je tvá.',
      en: 'A “Fork” is chess’s favorite tactic. Your crystal Knight on d5 can leap to a square that checks the black King AND attacks the black Rook at the exact same time! The King must flee, leaving the Rook yours.',
    },
    fen: 'r3k3/8/8/3N4/8/8/8/4K3 w - - 0 1',
    focusSquare: 'd5',
    steps: [
      {
        acceptedMoves: ['d5c7'],
        replyMove: 'e8d7',
        prompt: {
          uk: 'Знайди клітинку для Коня, з якої він одночасно атакує Короля (e8) і Туру (a8)!',
          cs: 'Najdi pole pro Jezdce, ze kterého zaútočí na Krále (e8) i Věž (a8) zároveň!',
          en: 'Find the leap where your Knight attacks both the King (e8) and the Rook (a8) at once!',
        },
        hint1: {
          uk: 'Яка клітинка лежить на відстані «літери Г» одночасно від e8 і від a8?',
          cs: 'Které pole je vzdálené přesně jeden jezdcův skok jak od e8, tak od a8?',
          en: 'Which square is an L-jump away from both e8 and a8 at the same time?',
        },
        hintPiece: 'd5',
        hintArrow: { from: 'd5', to: 'c7' },
        hint3: {
          uk: 'Стрибай Конем з d5 на c7 — ШАХ Королю і напад на Туру!',
          cs: 'Skoč Jezdcem z d5 na c7 — ŠACH Králi a zároveň útok na Věž!',
          en: 'Leap your Knight from d5 to c7 — CHECK to the King and attack on the Rook!',
        },
        highlights: [
          { square: 'e8', tone: 'threat' },
          { square: 'a8', tone: 'threat' },
        ],
        wrongMoveFeedback: {
          uk: 'Спробуй знайти клітинку, з якої Кінь атакує ОБИДВІ чорні фігури одразу (підказка: c7)!',
          cs: 'Hledej pole, ze kterého Jezdec napadne OBĚ černé figury najednou (nápověda: c7)!',
          en: 'Look for the square that strikes BOTH black pieces at once (hint: c7)!',
        },
        successFeedback: {
          uk: 'БРАВО! Це королівська вилка! Чорний Король змушений тікати на d7 — тепер забирай Туру!',
          cs: 'BRAVO! Královská vidlice! Černý Král musel ustoupit na d7 — teď si vezmi svou Věž!',
          en: 'BRILLIANT! That is a royal fork! The black King is forced to flee to d7 — now claim your Rook!',
        },
      },
      {
        acceptedMoves: ['c7a8'],
        prompt: {
          uk: 'Король втік, Тура залишилась без захисту. Забирай приз Конем!',
          cs: 'Král utekl a nechal Věž bez ochrany. Seber ji Jezdcem!',
          en: 'The King escaped and left the Rook behind. Capture the Rook with your Knight!',
        },
        hint1: {
          uk: 'Натисни на Коня на c7 і забери чорну Туру в кутку a8.',
          cs: 'Klepni na Jezdce na c7 a seber černou Věž v rohu na a8.',
          en: 'Tap your Knight on c7 and capture the black Rook in the corner a8.',
        },
        hintPiece: 'c7',
        hintArrow: { from: 'c7', to: 'a8' },
        hint3: {
          uk: 'Стрибай з c7 на a8 і забирай Туру!',
          cs: 'Skoč z c7 na a8 a seber Věž!',
          en: 'Jump from c7 to a8 to capture the Rook!',
        },
        highlights: [{ square: 'a8', tone: 'goal' }],
        wrongMoveFeedback: {
          uk: 'Забирай чорну Туру на a8 прямо зараз — це твій зароблений трофей!',
          cs: 'Seber černou Věž na a8 hned teď — zasloužila sis ji!',
          en: 'Grab the black Rook on a8 right now — you earned it!',
        },
        successFeedback: {
          uk: 'Фантастика! Ти щойно провела справжню двоходову шахову комбінацію!',
          cs: 'Fantazie! Právě jsi předvedla opravdovou dvoutahovou šachovou kombinaci!',
          en: 'Stunning! You just executed a true two-move chess combination!',
        },
      },
    ],
    completionSummary: {
      uk: 'Ти вивчила «вилку» — прийом, яким перемагають на всіх рівнях. Останній урок перед твоєю першою повною партією: як правильно починати гру!',
      cs: 'Ovládla jsi vidlici! Poslední lekce před tvou první celou partií: jak s jistotou zahájit hru.',
      en: 'You mastered the Fork! One last lesson before your first full game: how to open a chess match with confidence.',
    },
  },

  {
    id: 'opening-principles',
    stage: 'tactics',
    number: 13,
    title: {
      uk: '3 золоті правила початку партії',
      cs: '3 zlatá pravidla zahájení partie',
      en: '3 Golden Rules to Start Any Game',
    },
    subtitle: {
      uk: 'Без зубріння дебютів — просто чиста логіка',
      cs: 'Žádné biflování zahájení — čistá šachová logika',
      en: 'No memorization needed — pure chess logic',
    },
    intro: {
      uk: 'Перед тобою повний кришталевий набір із 32 фігур! Тобі не треба вчити складні назви дебютів. Запам’ятай 3 золоті правила: 1) Займи центр пішаком. 2) Виводь у бій Конів і Слонів. 3) Сховай Короля в безпеку.',
      cs: 'Před tebou stojí kompletní křišťálová sada 32 figur! Nemusíš se učit názvy zahájení nazpaměť. Stačí 3 zlatá pravidla: 1) Obsaď střed pěšcem. 2) Vyviň Jezdce a Střelce. 3) Ukryj Krále do bezpečí.',
      en: 'Here is the full 32-piece crystal set! You don’t need to memorize openings. Just follow 3 golden rules: 1) Claim the center with a pawn. 2) Bring out your Knights & Bishops. 3) Keep your King safe.',
    },
    fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
    steps: [
      {
        acceptedMoves: ['e2e4', 'd2d4'],
        replyMove: 'e7e5',
        prompt: {
          uk: 'Правило №1 — Центр! Посунь одного з двох центральних пішаків (e2 або d2) на 2 клітинки вперед.',
          cs: 'Pravidlo č. 1 — Střed! Posuň jednoho ze středových pěšců (e2 nebo d2) o 2 pole vpřed.',
          en: 'Rule #1 — Claim the Center! Push one of your two center pawns (e2 or d2) 2 squares forward.',
        },
        hint1: {
          uk: 'Центральні пішаки стоять прямо перед Королем (e2) і Ферзем (d2).',
          cs: 'Středoví pěšci stojí přímo před Králem (e2) a Dámou (d2).',
          en: 'Your center pawns sit right in front of your King (e2) and Queen (d2).',
        },
        hintPiece: 'e2',
        hintArrow: { from: 'e2', to: 'e4' },
        hint3: {
          uk: 'Зіграй e2 → e4 (або d2 → d4) — ти відкриваєш дорогу і для Ферзя, і для Слона!',
          cs: 'Zahraj e2 → e4 (nebo d2 → d4) — obsadíš střed a otevřeš cestu Dámě i Střelci!',
          en: 'Play e2 → e4 (or d2 → d4) — you seize the center and open doors for your Bishop and Queen!',
        },
        highlights: [
          { square: 'e4', tone: 'goal' },
          { square: 'd4', tone: 'goal' },
        ],
        wrongMoveFeedback: {
          uk: 'Це дозволений хід, але для сильного старту краще одразу зайняти центр пішаком e2→e4 або d2→d4!',
          cs: 'To je platný tah, ale pro silný start je lepší hned obsadit střed pěšcem e2→e4 nebo d2→d4!',
          en: 'That’s legal, but for a strong start claim the center right away with e2→e4 or d2→d4!',
        },
        successFeedback: {
          uk: 'Клас! Чорні відповіли в центр на e5. Тепер Правило №2 — виводь у бій Коня!',
          cs: 'Super! Černý odpověděl do středu e5. Teď Pravidlo č. 2 — zapoj do hry Jezdce!',
          en: 'Lovely! Black replied in the center with e5. Now Rule #2 — bring a Knight into the game!',
        },
      },
      {
        acceptedMoves: ['g1f3', 'b1c3'],
        prompt: {
          uk: 'Правило №2 — Розвиток! Виведи одного зі своїх кришталевих Конів ближче до центру (g1→f3 або b1→c3).',
          cs: 'Pravidlo č. 2 — Vývin! Skoč jedním ze svých křišťálových Jezdců směrem ke středu (g1→f3 nebo b1→c3).',
          en: 'Rule #2 — Develop! Leap one of your crystal Knights toward the center (g1→f3 or b1→c3).',
        },
        hint1: {
          uk: 'Твої Коні стоять поруч із Турами в нижньому ряду (b1 і g1). Виведи одного ближче до середини!',
          cs: 'Tví Jezdci stojí vedle Věží na první řadě (b1 a g1). Skoč jedním blíž ke středu!',
          en: 'Your Knights stand next to your Rooks on the back row (b1 and g1). Jump one toward the center!',
        },
        hintPiece: 'g1',
        hintArrow: { from: 'g1', to: 'f3' },
        hint3: {
          uk: 'Стрибай Конем g1 → f3! Ти одночасно розвиваєш фігуру і атакуєш чорного пішака на e5!',
          cs: 'Skoč Jezdcem g1 → f3! Vyvineš figuru a zároveň napadneš černého pěšce na e5!',
          en: 'Leap Knight g1 → f3! You develop a piece AND immediately attack Black’s pawn on e5!',
        },
        highlights: [
          { square: 'f3', tone: 'goal' },
          { square: 'c3', tone: 'goal' },
        ],
        wrongMoveFeedback: {
          uk: 'Спробуй вивести саме Коня (g1→f3 або b1→c3) — на початку гри Коні люблять центр!',
          cs: 'Zkus vyvinout právě Jezdce (g1→f3 nebo b1→c3) — na začátku partie milují střed!',
          en: 'Try bringing out a Knight (g1→f3 or b1→c3) — Knights love active center squares early!',
        },
        successFeedback: {
          uk: 'Чудово! Ти освоїла золоті правила старту. Залишилися останні 4 фінальні уроки з особливими прийомами!',
          cs: 'Skvělé! Zlatá pravidla zahájení máš v malíku. Zbývají už jen 4 závěrečné lekce se speciálními tahy a taktikou!',
          en: 'Lovely! You mastered the golden opening rules. Just 4 final lessons left covering special rules and key tactics!',
        },
      },
    ],
    completionSummary: {
      uk: 'Ти вже знаєш, як впевнено починати будь-яку партію. Далі — особливий королівський хід: Рокіровка!',
      cs: 'Teď už víš, jak sebevědomě zahájit každou partii. Další na řadě: speciální královský tah zvaný Rošáda!',
      en: 'You now know how to open any game with confidence. Next up: a special royal move called Castling!',
    },
  },

  {
    id: 'castling',
    stage: 'tactics',
    number: 14,
    title: {
      uk: 'Рокіровка — подвійний хід захисту',
      cs: 'Rošáda — dvojitý obranný tah',
      en: 'Castling — Hide Your King Fast',
    },
    subtitle: {
      uk: 'Єдиний хід у шахах, де рухаються одразу Король і Тура',
      cs: 'Jediný tah v šachu, kdy se pohnou Král i Věž najednou',
      en: 'The only move in chess where two pieces move at once',
    },
    intro: {
      uk: 'Коли шлях між твоїм Королем (e1) і Турою (h1) вільний і обидві фігури ще не ходили, ти можеш зробити РОКІРОВКУ: пересунь Короля на 2 клітинки вправо (на g1), і Тура сама перестрибне через нього на f1! Так Король опиняється за стіною пішаків, а Тура виходить у гру.',
      cs: 'Když je cesta mezi tvým Králem (e1) a Věží (h1) volná a ani jedna figura ještě netáhla, můžeš udělat ROŠÁDU: posuň Krále o 2 pole doprava (na g1) a Věž ho sama přeskočí na f1! Král se schová za pěšce a Věž se zapojí do hry.',
      en: 'When the path between your King (e1) and Rook (h1) is clear and neither has moved yet, you can CASTLE: move your King 2 squares right to g1, and your Rook automatically leaps over to f1! Your King tucks behind pawns while your Rook joins the fight.',
    },
    fen: 'r3k2r/ppp2ppp/2n2n2/3pp3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 5',
    focusSquare: 'e1',
    steps: [
      {
        acceptedMoves: ['e1g1'],
        prompt: {
          uk: 'Натисни на свого Короля (e1) і пересунь його на 2 клітинки праворуч (g1), щоб зробити коротку рокіровку!',
          cs: 'Klepni na svého Krále (e1) a přesuň ho o 2 pole doprava (na g1) — udělej malou rošádu!',
          en: 'Tap your King (e1) and move it 2 squares right to g1 to castle kingside!',
        },
        hint1: {
          uk: 'Шлях між Королем (e1) і правою Турою (h1) повністю вільний. Натисни на Короля і подивись на клітинку g1.',
          cs: 'Cesta mezi Králem (e1) a pravou Věží (h1) je volná. Klepni na Krále a podívej se na pole g1.',
          en: 'The squares between your King (e1) and right Rook (h1) are empty. Tap your King and look at g1.',
        },
        hintPiece: 'e1',
        hintArrow: { from: 'e1', to: 'g1' },
        hint3: {
          uk: 'Пересунь Короля з e1 на g1 — Тура з h1 автоматично перестрибне на f1!',
          cs: 'Přesuň Krále z e1 na g1 — Věž z h1 automaticky přeskočí na f1!',
          en: 'Move your King from e1 to g1 — the h1 Rook will automatically jump to f1!',
        },
        highlights: [
          { square: 'e1', tone: 'gold' },
          { square: 'g1', tone: 'goal' },
        ],
        wrongMoveFeedback: {
          uk: 'Спробуй саме рокіровку: натисни на Короля (e1) і клікни на клітинку g1 через одну клітинку вправо!',
          cs: 'Zkus právě rošádu: klepni na Krále (e1) a pak o dvě pole doprava na g1!',
          en: 'Try castling! Tap your King on e1, then tap two squares to the right on g1.',
        },
        successFeedback: {
          uk: 'Магія! Ти щойно зробила рокіровку — Король у фортеці, а Тура вже готова атакувати центр.',
          cs: 'Kouzlo! Právě jsi udělala rošádu — Král je v pevnosti a Věž je připravena do boje.',
          en: 'Magic! You just castled — your King is tucked safely away and your Rook is ready for action.',
        },
      },
    ],
    completionSummary: {
      uk: 'Тепер рокіровка ніколи не здивує тебе в реальній грі. Далі — найприємніший момент у шахах: перетворення пішака!',
      cs: 'Teď tě rošáda v žádné partii nepřekvapí. Další lekce: nejradostnější okamžik v šachu — proměna pěšce!',
      en: 'Now castling will never surprise you in a real game. Next: the most thrilling moment in chess — Pawn Promotion!',
    },
  },

  {
    id: 'pawn-promotion',
    stage: 'tactics',
    number: 15,
    title: {
      uk: 'Перетворення пішака на Ферзя!',
      cs: 'Proměna pěšce v Dámu!',
      en: 'Pawn Promotion to a Queen!',
    },
    subtitle: {
      uk: 'Дійди пішаком до останнього ряду — і отримай нового Ферзя',
      cs: 'Dojdi pěšcem až na poslední řadu a získej novou křišťálovou Dámu',
      en: 'Reach the far edge of the board to crown a brand-new Queen',
    },
    intro: {
      uk: 'Маленький пішак має неймовірну мрію: якщо він дійде до протилежного краю дошки (8-го ряду), він миттєво перетворюється на найсильнішу фігуру — нового кришталевого Ферзя! І зараз це ще й одразу поставить МАТ!',
      cs: 'Malý pěšec má velký sen: jakmile dojde až na opačný konec šachovnice (8. řadu), okamžitě se promění v nejsilnější figuru — novou křišťálovou Dámu! A tady tím navíc rovnou dáš MAT!',
      en: 'Every humble Pawn carries a crown in its pocket: reach the far edge of the board (the 8th rank) and it transforms into a brand-new Crystal Queen! Here, promoting delivers instant CHECKMATE!',
    },
    fen: '7k/1P6/6K1/8/8/8/8/8 w - - 0 1',
    focusSquare: 'b7',
    steps: [
      {
        acceptedMoves: ['b7b8'],
        prompt: {
          uk: 'Зроби останній крок білим пішаком (b7 → b8), перетвори його на кришталевого Ферзя і постав МАТ!',
          cs: 'Udělej poslední krok bílým pěšcem (b7 → b8), proměň ho v křišťálovou Dámu a dej MAT!',
          en: 'Push your white Pawn to the last rank (b7 → b8) to promote into a Queen and deliver CHECKMATE!',
        },
        hint1: {
          uk: 'Твій пішак стоїть на b7 — за один крок від 8-го ряду. Просто зроби цей крок вперед!',
          cs: 'Tvůj pěšec stojí na b7 — jediný krok od 8. řady. Posuň ho vpřed!',
          en: 'Your pawn stands on b7, just one step from the 8th rank. Push it forward!',
        },
        hintPiece: 'b7',
        hintArrow: { from: 'b7', to: 'b8' },
        hint3: {
          uk: 'Пересунь пішака з b7 на b8 — він стане Ферзем і оголосить МАТ по 8-й лінії!',
          cs: 'Posuň pěšce z b7 na b8 — promění se v Dámu a dá čistý MAT po 8. řadě!',
          en: 'Move your pawn from b7 to b8 — it crowns into a Queen and delivers back-rank CHECKMATE!',
        },
        highlights: [
          { square: 'b7', tone: 'gold' },
          { square: 'b8', tone: 'goal' },
        ],
        wrongMoveFeedback: {
          uk: 'Не чіпай Короля — штовхай свого пішака з b7 вперед на b8, щоб отримати Ферзя і мат!',
          cs: 'Krále nech na místě — posuň pěšce z b7 na b8 pro proměnu v Dámu a mat!',
          en: 'Leave your King right there — push your Pawn from b7 to b8 for Queen promotion and checkmate!',
        },
        successFeedback: {
          uk: 'ВАУ! Перетворення на Ферзя + МАТ одним ходом! Ніколи не недооцінюй пішаків наприкінці партії.',
          cs: 'WOW! Proměna v Dámu + MAT jediným tahem! Pěšce v koncovce nikdy nepodceňuj.',
          en: 'WHOA! Queen promotion + CHECKMATE in a single move! Never underestimate pawns in the endgame.',
        },
      },
    ],
    completionSummary: {
      uk: 'Ти освоїла перетворення пішака. Далі — другий головний тактичний прийом після вилки: Зв’язка!',
      cs: 'Proměnu pěšce máš zvládnutou. Další na řadě: druhá nejdůležitější taktika po vidlici — Vazba!',
      en: 'You mastered Pawn Promotion! Next: chess’s second most essential tactic after the Fork — The Pin!',
    },
  },

  {
    id: 'the-pin',
    stage: 'tactics',
    number: 16,
    title: {
      uk: 'Зв’язка — «приклей» фігуру суперника',
      cs: 'Vazba — znehybni soupeřovu figuru',
      en: 'The Pin — Freeze an Enemy Piece',
    },
    subtitle: {
      uk: 'Фігура перед Королем не може відійти, бо відкриє шах',
      cs: 'Figura před Králem nesmí uhnout, jinak by odkryla šach',
      en: 'A piece shielding its King is legally frozen in place',
    },
    intro: {
      uk: '«Зв’язка» — це коли твій Слон, Тура чи Ферзь атакує чужу фігуру, а прямо за нею стоїть чорний Король. Чужа фігура паралізована: правила ЗАБОРОНЯЮТЬ їй відійти, бо тоді Король опиниться під шахом!',
      cs: '„Vazba“ vznikne, když tvůj Střelec, Věž nebo Dáma napadne soupeřovu figuru, za kterou stojí černý Král. Napadená figura je paralyzovaná — pravidla jí ZAKAZUJÍ uhnout, protože by odkryla šach!',
      en: 'A “Pin” happens when your Bishop, Rook, or Queen attacks an enemy piece sitting directly in front of the enemy King. That piece is legally frozen — it CANNOT move without exposing its King to check!',
    },
    fen: '6k1/8/4r3/8/8/8/8/5BK1 w - - 0 1',
    focusSquare: 'f1',
    steps: [
      {
        acceptedMoves: ['f1c4'],
        replyMove: 'g8f8',
        prompt: {
          uk: 'Постав свого білого Слона (f1) на діагональ із чорною Турою (e6) і чорним Королем (g8), щоб намертво зв’язати Туру!',
          cs: 'Postav svého bílého Střelce (f1) na stejnou diagonálu s černou Věží (e6) a Králem (g8), ať Věž úplně znehybníš!',
          en: 'Slide your white Bishop (f1) onto the diagonal with Black’s Rook (e6) and King (g8) to pin the Rook!',
        },
        hint1: {
          uk: 'Чорна Тура (e6) і Король (g8) стоять на одній світлій діагоналі. На яку клітинку має стати твій Слон із f1?',
          cs: 'Černá Věž (e6) a Král (g8) leží na jedné světlé diagonále. Na které pole se musí dostat tvůj Střelec z f1?',
          en: 'Black’s Rook (e6) and King (g8) sit on the same light diagonal. Which square lets your f1 Bishop join it?',
        },
        hintPiece: 'f1',
        hintArrow: { from: 'f1', to: 'c4' },
        hint3: {
          uk: 'Слон з f1 на c4 зв’язує чорну Туру на e6 прямо до Короля на g8!',
          cs: 'Střelec z f1 na c4 sváže černou Věž na e6 přímo k jejímu Králi na g8!',
          en: 'Bishop from f1 to c4 pins Black’s Rook on e6 straight against the King on g8!',
        },
        highlights: [
          { square: 'e6', tone: 'threat' },
          { square: 'g8', tone: 'threat' },
        ],
        wrongMoveFeedback: {
          uk: 'Знайди клітинку c4 — саме з неї Слон бачить і Туру (e6), і Короля (g8) на одній лінії!',
          cs: 'Najdi pole c4 — přesně odtud Střelec míří přes Věž (e6) až na Krále (g8)!',
          en: 'Look for c4 — from there your Bishop lines up both the Rook (e6) and the King (g8)!',
        },
        successFeedback: {
          uk: 'Ідеальна зв’язка! Чорна Тура не мала права рухатись, Король утік — тепер забирай Туру безкоштовно!',
          cs: 'Učebnicová vazba! Černá Věž se nesměla pohnout a Král utekl — teď Věž zadarmo seber!',
          en: 'Textbook pin! Black’s Rook was legally frozen and the King fled — now capture the free Rook!',
        },
      },
      {
        acceptedMoves: ['c4e6'],
        prompt: {
          uk: 'Забирай чорну Туру на e6 своїм Слоном!',
          cs: 'Seber černou Věž na e6 svým Střelcem!',
          en: 'Capture Black’s Rook on e6 with your Bishop!',
        },
        hint1: {
          uk: 'Натисни на Слона (c4) і забери чорну Туру по діагоналі на e6.',
          cs: 'Klepni na Střelce (c4) a seber černou Věž po diagonále na e6.',
          en: 'Tap your Bishop on c4 and capture the Rook diagonally on e6.',
        },
        hintPiece: 'c4',
        hintArrow: { from: 'c4', to: 'e6' },
        hint3: {
          uk: 'Слон з c4 забирає Туру на e6 — чистий виграш!',
          cs: 'Střelec z c4 bere Věž na e6 — čistý zisk!',
          en: 'Bishop c4 → e6 claims the Rook for free!',
        },
        highlights: [{ square: 'e6', tone: 'goal' }],
        wrongMoveFeedback: {
          uk: 'Забирай чорну Туру на e6 прямо зараз — вона зовсім без захисту!',
          cs: 'Seber černou Věž na e6 hned teď — je úplně bez obrany!',
          en: 'Take the undefended black Rook on e6 right now!',
        },
        successFeedback: {
          uk: 'Блискуче! Зв’язка принесла тобі цілу Туру — і вона вже на твоїй лівій кришталевій поличці!',
          cs: 'Skvělé! Vazba ti vynesla celou Věž — a už sedí na tvé levé křišťálové poličce!',
          en: 'Brilliant! The pin won you a full Rook — now gleaming on your left crystal tray!',
        },
      },
    ],
    completionSummary: {
      uk: 'Зв’язка + Вилка = твоя тактична суперсила. Залишився останній, 17-й урок: як не потрапити на найпопулярнішу пастку в 4 ходи!',
      cs: 'Vazba + Vidlice jsou tvé taktické superschopnosti. Zbývá poslední 17. lekce: jak se nenechat chytit do slavného šustrmatu!',
      en: 'Pins + Forks are your tactical superpowers. One final lesson left: how to crush chess’s most infamous 4-move trap!',
    },
  },

  {
    id: 'scholars-mate-defense',
    stage: 'tactics',
    number: 17,
    title: {
      uk: 'Захист від «Дитячого мату»',
      cs: 'Jak odrazit slavný Šustrmat',
      en: 'Defend Against Scholar’s Mate',
    },
    subtitle: {
      uk: 'Пастка в 4 ходи, якою ловлять усіх новачків — ти її розкусиш миттєво',
      cs: 'Past na 4 tahy, na kterou nachytají každého začátečníka — tebe už ne',
      en: 'The 4-move trap every beginner faces — and the calm move that ruins it',
    },
    intro: {
      uk: 'Увага! Чорні щойно вискочили Ферзем (h4) і Слоном (c5), і обидві фігури дивляться на твою найслабшу клітинку f2 біля Короля. Якщо ти проігноруєш це — наступним ходом чорний Ферзь поб’є f2 і поставить МАТ! Зупини цю атаку одним спокійним ходом пішака.',
      cs: 'Pozor! Černý právě vyjel Dámou (h4) a Střelcem (c5) a obě figury míří na tvé nejslabší pole f2 vedle Krále. Když to přehlédneš, dalším tahem přijde D×f2 a MAT! Zastav útok jedním klidným tahem pěšce.',
      en: 'Alert! Black just rushed out their Queen (h4) and Bishop (c5), both aiming straight at your weakest square f2 next to your King. Ignore it and Qxf2# is instant checkmate! Shut down the whole attack in one calm pawn move.',
    },
    fen: 'r1b1k1nr/pppp1ppp/2n5/2b1p3/2B1P2q/2N5/PPPP1PPP/R1BQK1NR w KQkq - 4 4',
    steps: [
      {
        acceptedMoves: ['g2g3', 'd1e2', 'd1f3'],
        replyMove: 'h4f6',
        prompt: {
          uk: 'Чорний Ферзь на h4 загрожує матом на f2! Перекрий атаку і водночас прожени чорного Ферзя ходом пішака g2 → g3!',
          cs: 'Černá Dáma na h4 hrozí matem na f2! Zakryj útok a zároveň ji zažeň tahem pěšce g2 → g3!',
          en: 'Black’s Queen on h4 threatens checkmate on f2! Block the attack and chase the Queen away with g2 → g3!',
        },
        hint1: {
          uk: 'Подивись на пішака g2 праворуч від f2: якщо він зробить 1 крок вперед, він перекриє діагональ Ферзя і нападе на нього!',
          cs: 'Podívej se na pěšce na g2 vedle f2: krok o 1 pole vpřed přeruší útok na f2 a rovnou napadne černou Dámu!',
          en: 'Look at your g2 pawn next to f2: stepping 1 square forward blocks the threat on f2 AND attacks Black’s Queen!',
        },
        hintPiece: 'g2',
        hintArrow: { from: 'g2', to: 'g3' },
        hint3: {
          uk: 'Посунь пішака g2 → g3! Мат відбито, твій пішак e4 захищений Конем c3, а чорний Ферзь змушений тікати!',
          cs: 'Posuň pěšce g2 → g3! Mat je zažehnán, tvůj pěšec e4 je krytý Jezdcem na c3 a černá Dáma musí ustoupit!',
          en: 'Push g2 → g3! Checkmate is blocked, your e4 pawn is guarded by Nc3, and Black’s Queen has to retreat!',
        },
        highlights: [
          { square: 'f2', tone: 'threat' },
          { square: 'h4', tone: 'threat' },
          { square: 'g3', tone: 'goal' },
        ],
        wrongMoveFeedback: {
          uk: 'Обережно! Клітинка f2 все ще під загрозою мату від чорного Ферзя (h4). Перекрий лінію ходом пішака g2 → g3!',
          cs: 'Pozor! Na f2 stále hrozí mat od černé Dámy (h4). Přeruš jí cestu pěšcem g2 → g3!',
          en: 'Careful! Black still threatens checkmate on f2. Block the Queen and chase her away with g2 → g3!',
        },
        successFeedback: {
          uk: 'ВІТАЮ!! Ти пройшла ВСІ 17 уроків академії DREAMHALL Chess! Тепер тебе не зловити на дешеві пастки — сміливо переходь у «Гра з AI»!',
          cs: 'GRATULUJU!! Dokončila jsi VŠECH 17 lekcí akademie DREAMHALL Chess! Teď tě levné pasti nezaskočí — hurá na „Hra s AI“!',
          en: 'CONGRATULATIONS!! You completed ALL 17 lessons of the DREAMHALL Chess Academy! Cheap traps won’t catch you now — time for “Play vs AI”!',
        },
      },
    ],
    completionSummary: {
      uk: 'Усі 17 уроків позаду! Ти знаєш усі фігури, рокіровку, перетворення пішака, шах, мат, пат, вилку, зв’язку та захист від дитячого мату. Час грати справжні партії!',
      cs: 'Všech 17 lekcí je za tebou! Ovládáš všechny figury, rošádu, proměnu pěšce, šach, mat, pat, vidlici, vazbu i obranu proti šustrmatu. Čas hrát skutečné partie!',
      en: 'All 17 lessons complete! You know every piece, castling, promotion, check, checkmate, stalemate, forks, pins, and Scholar’s Mate defense. Time to play real games!',
    },
  },
];

function mergeText(
  core: CoreText,
  de: string,
  pl: string,
  es: string,
  fr: string
): LocalizedText {
  return {
    en: core.en,
    uk: core.uk,
    cs: core.cs,
    de,
    pl,
    es,
    fr,
  };
}

export const LESSONS: Lesson[] = RAW_LESSONS.map((raw) => {
  const de = LESSONS_DE[raw.id];
  const pl = LESSONS_PL[raw.id];
  const es = LESSONS_ES[raw.id];
  const fr = LESSONS_FR[raw.id];
  return {
    id: raw.id,
    stage: raw.stage,
    number: raw.number,
    fen: raw.fen,
    focusSquare: raw.focusSquare,
    title: mergeText(raw.title, de.title, pl.title, es.title, fr.title),
    subtitle: mergeText(raw.subtitle, de.subtitle, pl.subtitle, es.subtitle, fr.subtitle),
    intro: mergeText(raw.intro, de.intro, pl.intro, es.intro, fr.intro),
    completionSummary: mergeText(
      raw.completionSummary,
      de.completionSummary,
      pl.completionSummary,
      es.completionSummary,
      fr.completionSummary
    ),
    steps: raw.steps.map((s, idx) => ({
      acceptedMoves: s.acceptedMoves,
      replyMove: s.replyMove,
      hintPiece: s.hintPiece,
      hintArrow: s.hintArrow,
      highlights: s.highlights,
      prompt: mergeText(s.prompt, de.steps[idx].prompt, pl.steps[idx].prompt, es.steps[idx].prompt, fr.steps[idx].prompt),
      hint1: mergeText(s.hint1, de.steps[idx].hint1, pl.steps[idx].hint1, es.steps[idx].hint1, fr.steps[idx].hint1),
      hint3: mergeText(s.hint3, de.steps[idx].hint3, pl.steps[idx].hint3, es.steps[idx].hint3, fr.steps[idx].hint3),
      wrongMoveFeedback: mergeText(
        s.wrongMoveFeedback,
        de.steps[idx].wrongMoveFeedback,
        pl.steps[idx].wrongMoveFeedback,
        es.steps[idx].wrongMoveFeedback,
        fr.steps[idx].wrongMoveFeedback
      ),
      successFeedback: mergeText(
        s.successFeedback,
        de.steps[idx].successFeedback,
        pl.steps[idx].successFeedback,
        es.steps[idx].successFeedback,
        fr.steps[idx].successFeedback
      ),
    })),
  };
});
