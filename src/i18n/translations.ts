export type Lang = 'uk' | 'cs' | 'en';

export interface LocalizedText {
  uk: string;
  cs: string;
  en: string;
}

export type BilingualText = LocalizedText;

export const UI_TEXT = {
  brandTitle: {
    uk: 'DREAMHALL Chess',
    cs: 'DREAMHALL Chess',
    en: 'DREAMHALL Chess',
  },
  brandSub: {
    uk: 'Кришталева колекція',
    cs: 'Křišťálová edice',
    en: 'Crystal Edition',
  },
  modeLearn: {
    uk: 'Навчання з нуля',
    cs: 'Výuka od nuly',
    en: 'Learn from Scratch',
  },
  modePlay: {
    uk: 'Гра з AI',
    cs: 'Hra s AI',
    en: 'Play vs AI',
  },
  modeShowcase: {
    uk: 'Демо / Відео',
    cs: 'Demo / Studio',
    en: 'Demo / Studio',
  },
  lessonProgress: {
    uk: 'Урок',
    cs: 'Lekce',
    en: 'Lesson',
  },
  of: {
    uk: 'з',
    cs: 'z',
    en: 'of',
  },
  completed: {
    uk: 'Пройдено',
    cs: 'Dokončeno',
    en: 'Completed',
  },
  hintBtn: {
    uk: 'Підказка',
    cs: 'Nápověda',
    en: 'Hint',
  },
  moreHintBtn: {
    uk: 'Ще підказка',
    cs: 'Další nápověda',
    en: 'Deeper Hint',
  },
  showMoveBtn: {
    uk: 'Показати хід',
    cs: 'Ukázat tah',
    en: 'Show Move',
  },
  retryBtn: {
    uk: 'Спробувати ще',
    cs: 'Zkusit znovu',
    en: 'Retry',
  },
  undoBtn: {
    uk: 'Крок назад',
    cs: 'Krok zpět',
    en: 'Undo',
  },
  nextLessonBtn: {
    uk: 'Наступний урок',
    cs: 'Další lekce',
    en: 'Next Lesson',
  },
  prevLessonBtn: {
    uk: 'Попередній',
    cs: 'Předchozí',
    en: 'Previous',
  },
  allLessonsBtn: {
    uk: 'Усі уроки',
    cs: 'Všechny lekce',
    en: 'All Lessons',
  },
  newGameBtn: {
    uk: 'Нова партія',
    cs: 'Nová partie',
    en: 'New Game',
  },
  copyChatBtn: {
    uk: 'Позиція для чату',
    cs: 'Pozice do chatu',
    en: 'Copy for Chat',
  },
  copiedToast: {
    uk: 'Скопійовано! Можеш вставити в чат.',
    cs: 'Zkopírováno! Můžeš vložit do chatu.',
    en: 'Copied! Paste into chat to discuss.',
  },
  camPlay: {
    uk: 'Гра',
    cs: 'Hra',
    en: 'Play',
  },
  camCloseup: {
    uk: 'Макро',
    cs: 'Detail',
    en: 'Close-up',
  },
  camTop: {
    uk: 'Зверху',
    cs: 'Shora',
    en: 'Top',
  },
  camCinema: {
    uk: '360°',
    cs: '360°',
    en: '360°',
  },
  coordsLabel: {
    uk: 'Координати',
    cs: 'Souřadnice',
    en: 'Coords',
  },
  soundOn: {
    uk: 'Звук',
    cs: 'Zvuk',
    en: 'Sound',
  },
  coachHeader: {
    uk: 'AI-Тренер',
    cs: 'AI Trenér',
    en: 'AI Coach',
  },
  yourTurn: {
    uk: 'Твій хід (Білі)',
    cs: 'Tvůj tah (Bílí)',
    en: 'Your move (White)',
  },
  aiThinking: {
    uk: 'Суперник думає…',
    cs: 'Soupeř přemýšlí…',
    en: 'Opponent thinking…',
  },
  difficultyLabel: {
    uk: 'Рівень суперника',
    cs: 'Úroveň soupeře',
    en: 'AI Level',
  },
  diffGentle: {
    uk: 'Лагідний',
    cs: 'Jemný',
    en: 'Gentle',
  },
  diffClub: {
    uk: 'Клубний',
    cs: 'Klubový',
    en: 'Club',
  },
  diffAtelier: {
    uk: 'Майстер',
    cs: 'Mistr',
    en: 'Master',
  },
  capturedWhiteLabel: {
    uk: 'Твої трофеї',
    cs: 'Tvé trofeje',
    en: 'Your Captures',
  },
  capturedBlackLabel: {
    uk: 'Трофеї AI',
    cs: 'Trofeje AI',
    en: 'AI Captures',
  },
  capturedNone: {
    uk: 'Поки що порожньо',
    cs: 'Zatím prázdné',
    en: 'None yet',
  },
  stagePieces: {
    uk: 'Етап 1 · Фігури',
    cs: 'Fáze 1 · Figury',
    en: 'Stage 1 · Pieces',
  },
  stageGoal: {
    uk: 'Етап 2 · Шах і Мат',
    cs: 'Fáze 2 · Šach a Mat',
    en: 'Stage 2 · Check & Mate',
  },
  stageTactics: {
    uk: 'Етап 3 · Логіка та хитрості',
    cs: 'Fáze 3 · Taktika a zahájení',
    en: 'Stage 3 · Tactics & Opening',
  },
  freePlayIntro: {
    uk: 'Ти граєш світлим матовим кришталем і ходиш першою. Натисни на будь-яку білу фігуру — я підсвічу доступні клітинки і поясню кожен хід.',
    cs: 'Hraješ matným bílým křišťálem a táhneš první. Klepni na libovolnou bílou figuru — ukážu ti povolená pole a vysvětlím každý tah.',
    en: 'You play frosted white crystal and move first. Tap any white piece — I will illuminate legal squares and explain every turn.',
  },
  gameCheckmateWin: {
    uk: 'МАТ! Ти перемогла! Блискуча партія на кришталевій дошці.',
    cs: 'MAT! Vyhrála jsi! Skvělá partie na křišťálové šachovnici.',
    en: 'CHECKMATE! You won! A brilliant game on the crystal board.',
  },
  gameCheckmateLoss: {
    uk: 'Мат. Нічого страшного — натисни «Крок назад», щоб спробувати інший захист, або почни нову партію!',
    cs: 'Mat. Nevadí — klikni na „Krok zpět“, vyzkoušej jinou obranu, nebo začni novou partii!',
    en: 'Checkmate. No worries — tap Undo to try a different defense, or start a fresh game!',
  },
  gameDraw: {
    uk: 'Нічия! Рівна і гідна боротьба.',
    cs: 'Remíza! Vyrovnaná a krásná partie.',
    en: 'Draw! A balanced and thoughtful game.',
  },
  demoBannerTitle: {
    uk: 'Студійний режим для запису відео',
    cs: 'Studiový režim pro video',
    en: 'Studio Showcase Mode',
  },
  demoBannerSub: {
    uk: 'Окреме середовище — твій прогрес навчання не зміниться. Спробуй вилку конем або увімкни 360° камеру.',
    cs: 'Izolovaná relace — tvůj osobní postup zůstane nedotčený. Vyzkoušej královskou vidlici jezdcem nebo 360° kameru.',
    en: 'Isolated session — your personal progress stays untouched. Play the royal knight fork or orbit in 360°.',
  },
  exitDemo: {
    uk: 'Повернутися до навчання',
    cs: 'Zpět k výuce',
    en: 'Back to Learning',
  },
  cleanFrameBtn: {
    uk: 'Чистий кадр',
    cs: 'Čistý záběr',
    en: 'Clean Frame',
  },
  showUiBtn: {
    uk: 'Показати панель',
    cs: 'Zobrazit panel',
    en: 'Show UI',
  },
  demoForkTab: {
    uk: 'Вилка Конем',
    cs: 'Vidlice jezdcem',
    en: 'Knight Fork',
  },
  demoFullSetTab: {
    uk: '32 фігури · 360°',
    cs: '32 figur · 360°',
    en: '32 Pieces · 360°',
  },
  demoFullSetTitle: {
    uk: 'Повний кришталевий сет',
    cs: 'Kompletní křišťálová sada',
    en: 'Full Crystal Set',
  },
  pieceNames: {
    p: { uk: 'Пішак', cs: 'Pěšec', en: 'Pawn' },
    r: { uk: 'Тура', cs: 'Věž', en: 'Rook' },
    n: { uk: 'Кінь', cs: 'Jezdec', en: 'Knight' },
    b: { uk: 'Слон', cs: 'Střelec', en: 'Bishop' },
    q: { uk: 'Ферзь', cs: 'Dáma', en: 'Queen' },
    k: { uk: 'Король', cs: 'Král', en: 'King' },
  },
} as const;

export function t(obj: LocalizedText, lang: Lang): string {
  return obj[lang];
}
