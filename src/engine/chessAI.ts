import { Chess, Move, PieceSymbol } from 'chess.js';
import { LocalizedText, UI_TEXT } from '../i18n/translations';

export type Difficulty = 'gentle' | 'club' | 'atelier';

const PIECE_VALUES: Record<PieceSymbol, number> = {
  p: 100,
  n: 320,
  b: 330,
  r: 500,
  q: 900,
  k: 20000,
};

const PAWN_PST = [
   0,  0,  0,  0,  0,  0,  0,  0,
  50, 50, 50, 50, 50, 50, 50, 50,
  10, 10, 20, 30, 30, 20, 10, 10,
   5,  5, 10, 26, 26, 10,  5,  5,
   0,  0,  0, 24, 24,  0,  0,  0,
   5, -5,-10,  0,  0,-10, -5,  5,
   5, 10, 10,-20,-20, 10, 10,  5,
   0,  0,  0,  0,  0,  0,  0,  0,
];

const KNIGHT_PST = [
 -50,-40,-30,-30,-30,-30,-40,-50,
 -40,-20,  0,  0,  0,  0,-20,-40,
 -30,  0, 12, 16, 16, 12,  0,-30,
 -30,  5, 16, 22, 22, 16,  5,-30,
 -30,  0, 16, 22, 22, 16,  0,-30,
 -30,  5, 12, 16, 16, 12,  5,-30,
 -40,-20,  0,  5,  5,  0,-20,-40,
 -50,-40,-30,-30,-30,-30,-40,-50,
];

const BISHOP_PST = [
 -20,-10,-10,-10,-10,-10,-10,-20,
 -10,  0,  0,  0,  0,  0,  0,-10,
 -10,  0,  8, 12, 12,  8,  0,-10,
 -10,  6,  8, 12, 12,  8,  6,-10,
 -10,  0, 12, 12, 12, 12,  0,-10,
 -10, 10, 10, 10, 10, 10, 10,-10,
 -10,  6,  0,  0,  0,  0,  6,-10,
 -20,-10,-10,-10,-10,-10,-10,-20,
];

const ROOK_PST = [
   0,  0,  0,  0,  0,  0,  0,  0,
   5, 10, 10, 10, 10, 10, 10,  5,
  -5,  0,  0,  0,  0,  0,  0, -5,
  -5,  0,  0,  0,  0,  0,  0, -5,
  -5,  0,  0,  0,  0,  0,  0, -5,
  -5,  0,  0,  0,  0,  0,  0, -5,
  -5,  0,  0,  0,  0,  0,  0, -5,
   0,  0,  0,  6,  6,  0,  0,  0,
];

const QUEEN_PST = [
 -20,-10,-10, -5, -5,-10,-10,-20,
 -10,  0,  0,  0,  0,  0,  0,-10,
 -10,  0,  5,  5,  5,  5,  0,-10,
  -5,  0,  5,  5,  5,  5,  0, -5,
   0,  0,  5,  5,  5,  5,  0, -5,
 -10,  5,  5,  5,  5,  5,  0,-10,
 -10,  0,  5,  0,  0,  0,  0,-10,
 -20,-10,-10, -5, -5,-10,-10,-20,
];

const KING_PST = [
 -30,-40,-40,-50,-50,-40,-40,-30,
 -30,-40,-40,-50,-50,-40,-40,-30,
 -30,-40,-40,-50,-50,-40,-40,-30,
 -30,-40,-40,-50,-50,-40,-40,-30,
 -20,-30,-30,-40,-40,-30,-30,-20,
 -10,-20,-20,-20,-20,-20,-20,-10,
  20, 20,  0,  0,  0,  0, 20, 20,
  20, 30, 10,  0,  0, 10, 30, 20,
];

const PST: Record<PieceSymbol, number[]> = {
  p: PAWN_PST,
  n: KNIGHT_PST,
  b: BISHOP_PST,
  r: ROOK_PST,
  q: QUEEN_PST,
  k: KING_PST,
};

function evaluateBoard(game: Chess): number {
  if (game.isCheckmate()) {
    return game.turn() === 'w' ? -99999 : 99999;
  }
  if (game.isDraw()) return 0;

  let score = 0;
  const board = game.board();
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const piece = board[r][c];
      if (!piece) continue;
      const base = PIECE_VALUES[piece.type];
      const pstIndex = piece.color === 'w' ? r * 8 + c : (7 - r) * 8 + c;
      const bonus = PST[piece.type][pstIndex];
      score += piece.color === 'w' ? base + bonus : -(base + bonus);
    }
  }
  return score;
}

function orderMoves(moves: Move[]): Move[] {
  return moves.sort((a, b) => {
    const scoreA =
      (a.captured ? PIECE_VALUES[a.captured] * 10 - PIECE_VALUES[a.piece] : 0) +
      (a.promotion ? 800 : 0) +
      (a.san.includes('+') ? 60 : 0);
    const scoreB =
      (b.captured ? PIECE_VALUES[b.captured] * 10 - PIECE_VALUES[b.piece] : 0) +
      (b.promotion ? 800 : 0) +
      (b.san.includes('+') ? 60 : 0);
    return scoreB - scoreA;
  });
}

function alphaBeta(
  game: Chess,
  depth: number,
  alpha: number,
  beta: number,
  maximizing: boolean
): number {
  if (depth === 0 || game.isGameOver()) {
    return evaluateBoard(game);
  }
  const moves = orderMoves(game.moves({ verbose: true }));
  if (maximizing) {
    let best = -Infinity;
    for (const move of moves) {
      game.move(move);
      const val = alphaBeta(game, depth - 1, alpha, beta, false);
      game.undo();
      if (val > best) best = val;
      if (val > alpha) alpha = val;
      if (beta <= alpha) break;
    }
    return best;
  } else {
    let best = Infinity;
    for (const move of moves) {
      game.move(move);
      const val = alphaBeta(game, depth - 1, alpha, beta, true);
      game.undo();
      if (val < best) best = val;
      if (val < beta) beta = val;
      if (beta <= alpha) break;
    }
    return best;
  }
}

export function chooseBestMove(fen: string, depth = 2): Move | null {
  const game = new Chess(fen);
  const moves = orderMoves(game.moves({ verbose: true }));
  if (moves.length === 0) return null;

  const isWhite = game.turn() === 'w';
  let bestMove = moves[0];
  let bestScore = isWhite ? -Infinity : Infinity;

  for (const move of moves) {
    game.move(move);
    const score = alphaBeta(game, depth - 1, -Infinity, Infinity, !isWhite);
    game.undo();
    if (isWhite ? score > bestScore : score < bestScore) {
      bestScore = score;
      bestMove = move;
    }
  }
  return bestMove;
}

export function chooseAIMove(fen: string, difficulty: Difficulty): Move | null {
  const game = new Chess(fen);
  const moves = orderMoves(game.moves({ verbose: true }));
  if (moves.length === 0) return null;

  const isWhite = game.turn() === 'w';
  const depth = difficulty === 'atelier' ? 3 : difficulty === 'club' ? 2 : 1;

  const scored = moves.map((move) => {
    game.move(move);
    const score = alphaBeta(game, depth - 1, -Infinity, Infinity, !isWhite);
    game.undo();
    return { move, score };
  });

  scored.sort((a, b) => (isWhite ? b.score - a.score : a.score - b.score));

  if (difficulty === 'gentle') {
    const poolSize = Math.min(scored.length, Math.max(3, Math.ceil(scored.length * 0.35)));
    const idx = Math.floor(Math.pow(Math.random(), 1.35) * poolSize);
    return scored[idx].move;
  }

  if (difficulty === 'club') {
    const poolSize = Math.min(scored.length, 3);
    const idx = Math.random() < 0.72 ? 0 : Math.floor(Math.random() * poolSize);
    return scored[idx].move;
  }

  return scored[0].move;
}

export interface CoachInsight {
  headline: LocalizedText;
  detail: LocalizedText;
  threatSquares: string[];
  suggestedMove?: { from: string; to: string; reason: LocalizedText };
}

function pieceName(p: PieceSymbol): LocalizedText {
  return UI_TEXT.pieceNames[p];
}

export function analyzePositionForPlayer(fen: string, lastAIMove: Move | null): CoachInsight {
  const game = new Chess(fen);
  const threatSquares: string[] = [];

  const board = game.board();
  const attackedWhite: { square: string; type: PieceSymbol; defended: boolean }[] = [];
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const p = board[r][c];
      if (!p || p.color !== 'w' || p.type === 'k') continue;
      const sq = `${'abcdefgh'[c]}${8 - r}` as Move['from'];
      if (game.isAttacked(sq, 'b')) {
        const defended = game.isAttacked(sq, 'w');
        attackedWhite.push({ square: sq, type: p.type, defended });
      }
    }
  }

  attackedWhite.sort((a, b) => {
    const aRisk = (a.defended ? 0 : 1000) + PIECE_VALUES[a.type];
    const bRisk = (b.defended ? 0 : 1000) + PIECE_VALUES[b.type];
    return bRisk - aRisk;
  });

  const best = chooseBestMove(fen, 2);
  let suggestedMove: CoachInsight['suggestedMove'];
  if (best) {
    const pName = pieceName(best.piece);
    let reason: LocalizedText = {
      en: `Move your ${pName.en} to ${best.to} to improve your position.`,
      uk: `Пересунь ${pName.uk.toLowerCase()} на ${best.to} — це покращує твою позицію.`,
      cs: `Přesuň figuru (${pName.cs}) na pole ${best.to} — zlepšíš tím svou pozici.`,
      de: `Ziehe deinen ${pName.de} nach ${best.to}, um deine Stellung zu verbessern.`,
      pl: `Przesuń figurę (${pName.pl}) na pole ${best.to}, aby poprawić swoją pozycję.`,
      es: `Mueve tu ${pName.es} a ${best.to} para mejorar tu posición.`,
      fr: `Déplace ton ${pName.fr} en ${best.to} pour améliorer ta position.`,
    };
    if (best.captured) {
      const capName = pieceName(best.captured);
      reason = {
        en: `Capture Black's ${capName.en} on ${best.to} with your ${pName.en}!`,
        uk: `Забери чорну фігуру (${capName.uk.toLowerCase()}) на ${best.to} своїм ${pName.uk.toLowerCase()}!`,
        cs: `Seber černou figuru (${capName.cs}) na poli ${best.to} pomocí: ${pName.cs}!`,
        de: `Schlage den schwarzen ${capName.de} auf ${best.to} mit deinem ${pName.de}!`,
        pl: `Zbij czarną figurę (${capName.pl}) na polu ${best.to} za pomocą: ${pName.pl}!`,
        es: `¡Captura el ${capName.es} negro en ${best.to} con tu ${pName.es}!`,
        fr: `Capture la pièce noire (${capName.fr}) en ${best.to} avec ton ${pName.fr} !`,
      };
    } else if (best.san.includes('+')) {
      reason = {
        en: `Give check with your ${pName.en} on ${best.to}!`,
        uk: `Оголоси шах ходом ${pName.uk.toLowerCase()} на ${best.to}!`,
        cs: `Dej šach tahem (${pName.cs}) na pole ${best.to}!`,
        de: `Gib Schach mit deinem ${pName.de} auf ${best.to}!`,
        pl: `Daj szacha ruchem (${pName.pl}) na pole ${best.to}!`,
        es: `¡Da jaque con tu ${pName.es} en ${best.to}!`,
        fr: `Fais échec avec ton ${pName.fr} en ${best.to} !`,
      };
    } else if (best.san === 'O-O' || best.san === 'O-O-O') {
      reason = {
        en: `Castle now — tuck your King into safety and activate your Rook!`,
        uk: `Зроби рокіровку — сховай Короля в безпеку і активуй Туру!`,
        cs: `Udělej rošádu — ukryj Krále do bezpečí a zapoj Věž do hry!`,
        de: `Rochiere jetzt — bring deinen König in Sicherheit und aktiviere den Turm!`,
        pl: `Zrób roszadę — schowaj Króla w bezpiecznym miejscu i aktywuj Wieżę!`,
        es: `¡Enroca ahora: protege a tu Rey y activa la Torre!`,
        fr: `Fais le roque maintenant : mets ton Roi à l’abri et active ta Tour !`,
      };
    } else if (['e4', 'd4', 'e5', 'd5', 'f3', 'c3'].includes(best.to)) {
      reason = {
        en: `Bring your ${pName.en} to ${best.to} to control the center.`,
        uk: `Виведи ${pName.uk.toLowerCase()} на ${best.to}, щоб контролювати центр дошки.`,
        cs: `Vyviň figuru (${pName.cs}) na ${best.to}, abys ovládla střed šachovnice.`,
        de: `Ziehe deinen ${pName.de} nach ${best.to}, um das Zentrum zu kontrollieren.`,
        pl: `Wyprowadź figurę (${pName.pl}) na ${best.to}, aby kontrolować centrum.`,
        es: `Lleva tu ${pName.es} a ${best.to} para controlar el centro.`,
        fr: `Développe ton ${pName.fr} en ${best.to} pour contrôler le centre.`,
      };
    }
    suggestedMove = { from: best.from, to: best.to, reason };
  }

  if (game.inCheck()) {
    return {
      headline: {
        en: 'Your King is in CHECK!',
        uk: 'Твоєму Королю ШАХ!',
        cs: 'Tvůj Král je v ŠACHU!',
        de: 'Dein König steht im SCHACH!',
        pl: 'Twój Król ma SZACHA!',
        es: '¡Tu Rey está en JAQUE!',
        fr: 'Ton Roi est en ÉCHEC !',
      },
      detail: {
        en: 'Black is attacking your King. Move to safety, block the attack, or capture the attacker right now.',
        uk: 'Чорні атакують твого Короля. Потрібно негайно відійти в безпеку, перекрити лінію удару або побити нападника.',
        cs: 'Černý útočí na tvého Krále. Musíš hned ustoupit do bezpečí, zakrýt útok nebo útočníka sebrat.',
        de: 'Schwarz greift deinen König an. Ziehe in Sicherheit, blocke den Angriff oder schlage die angreifende Figur.',
        pl: 'Czarne atakują Twojego Króla. Ucieknij w bezpieczne miejsce, zasłoń atak albo zbij atakującą figurę.',
        es: 'Las negras atacan a tu Rey. Muévete a un lugar seguro, bloquea el ataque o captura al atacante.',
        fr: 'Les Noirs attaquent ton Roi. Mets-le à l’abri, bloque l’attaque ou capture l’attaquant tout de suite.',
      },
      threatSquares,
      suggestedMove,
    };
  }

  const hanging = attackedWhite.find((a) => !a.defended && PIECE_VALUES[a.type] >= 100);
  if (hanging) {
    threatSquares.push(hanging.square);
    const pn = pieceName(hanging.type);
    const aiP = lastAIMove ? pieceName(lastAIMove.piece) : null;
    return {
      headline: {
        en: `Watch out: ${pn.en} on ${hanging.square} is undefended!`,
        uk: `Обережно: ${pn.uk} на ${hanging.square} без захисту!`,
        cs: `Pozor: ${pn.cs} na ${hanging.square} není krytý!`,
        de: `Achtung: ${pn.de} auf ${hanging.square} ist ungedeckt!`,
        pl: `Uwaga: ${pn.pl} na ${hanging.square} jest bez obrony!`,
        es: `¡Cuidado: tu ${pn.es} en ${hanging.square} está indefenso!`,
        fr: `Attention : ton ${pn.fr} en ${hanging.square} n’est pas défendu !`,
      },
      detail: {
        en: `${aiP && lastAIMove ? `Black moved their ${aiP.en} to ${lastAIMove.to}. ` : ''}Your ${pn.en} on ${hanging.square} is under attack with no defender. Move it away or defend it!`,
        uk: `${aiP && lastAIMove ? `Чорні пішли ${aiP.uk.toLowerCase()} на ${lastAIMove.to}. ` : ''}Твій ${pn.uk.toLowerCase()} на ${hanging.square} зараз під ударом і ніким не прикритий. Відведи його або захисти!`,
        cs: `${aiP && lastAIMove ? `Černý zahrál ${aiP.cs} na ${lastAIMove.to}. ` : ''}Tvá figura (${pn.cs}) na ${hanging.square} je pod útokem a bez ochrany. Ustoupíš s ní, nebo ji pokryješ?`,
        de: `${aiP && lastAIMove ? `Schwarz zog ${aiP.de} nach ${lastAIMove.to}. ` : ''}Dein ${pn.de} auf ${hanging.square} ist angegriffen und ungedeckt. Ziehe ihn weg oder decke ihn!`,
        pl: `${aiP && lastAIMove ? `Czarne zagrały ${aiP.pl} na ${lastAIMove.to}. ` : ''}Twoja figura (${pn.pl}) na ${hanging.square} jest atakowana i niebroniona. Odejdź nią albo ją zasłoń!`,
        es: `${aiP && lastAIMove ? `Negras movieron ${aiP.es} a ${lastAIMove.to}. ` : ''}Tu ${pn.es} en ${hanging.square} está atacado y sin defensa. ¡Muévelo o defiéndelo!`,
        fr: `${aiP && lastAIMove ? `Les Noirs ont joué ${aiP.fr} en ${lastAIMove.to}. ` : ''}Ton ${pn.fr} en ${hanging.square} est attaqué sans défenseur. Déplace-le ou protège-le !`,
      },
      threatSquares,
      suggestedMove,
    };
  }

  if (lastAIMove) {
    const aiPiece = pieceName(lastAIMove.piece);
    if (lastAIMove.captured) {
      const lost = pieceName(lastAIMove.captured);
      return {
        headline: {
          en: `Black captured your ${lost.en} on ${lastAIMove.to}`,
          uk: `Чорні забрали твого ${lost.uk.toLowerCase()} на ${lastAIMove.to}`,
          cs: `Černý sebral tvou figuru (${lost.cs}) na ${lastAIMove.to}`,
          de: `Schwarz schlägt deinen ${lost.de} auf ${lastAIMove.to}`,
          pl: `Czarne zbiły Twoją figurę (${lost.pl}) na ${lastAIMove.to}`,
          es: `Las negras capturaron tu ${lost.es} en ${lastAIMove.to}`,
          fr: `Les Noirs ont capturé ton ${lost.fr} en ${lastAIMove.to}`,
        },
        detail: {
          en: 'Check if you can recapture safely, or keep developing your active pieces.',
          uk: 'Перевір, чи можеш ти відіграти фігуру у відповідь, або продовжуй атакувати центр.',
          cs: 'Podívej se, jestli můžeš bezpečně vzít zpět, nebo dál rozvíjej své figury do středu.',
          de: 'Prüfe, ob du sicher zurückschlagen kannst, oder entwickle deine Figuren weiter.',
          pl: 'Sprawdź, czy możesz bezpiecznie odbić figurę, albo dalej rozwijaj figury w centrum.',
          es: 'Comprueba si puedes recapturar con seguridad o sigue desarrollando tus piezas.',
          fr: 'Vérifie si tu peux reprendre en toute sécurité, ou continue de développer tes pièces.',
        },
        threatSquares: [lastAIMove.to],
        suggestedMove,
      };
    }

    return {
      headline: {
        en: `Black played: ${aiPiece.en} → ${lastAIMove.to}`,
        uk: `Чорні зіграли: ${aiPiece.uk} → ${lastAIMove.to}`,
        cs: `Černý zahrál: ${aiPiece.cs} → ${lastAIMove.to}`,
        de: `Schwarz spielte: ${aiPiece.de} → ${lastAIMove.to}`,
        pl: `Czarne zagrały: ${aiPiece.pl} → ${lastAIMove.to}`,
        es: `Negras jugaron: ${aiPiece.es} → ${lastAIMove.to}`,
        fr: `Les Noirs ont joué : ${aiPiece.fr} → ${lastAIMove.to}`,
      },
      detail: {
        en: 'Your turn! Ask yourself: are your pieces safe, is any enemy piece undefended, or which piece wants to join the center?',
        uk: 'Твій хід! Подумай: чи всі твої фігури в безпеці, чи є беззахисна фігура суперника, або яку фігуру варто вивести в центр?',
        cs: 'Jsi na tahu! Zkontroluj, zda jsou tvé figury v bezpečí, jestli soupeř něco nenechal nekryté, nebo kterou figuru zapojit do středu.',
        de: 'Du bist dran! Sind alle deine Figuren sicher, steht eine gegnerische Figur ungedeckt oder welche Figur will ins Zentrum?',
        pl: 'Twój ruch! Sprawdź, czy wszystkie Twoje figury są bezpieczne, czy rywal nie zostawił figury bez obrony lub którą warto wyprowadzić do centrum.',
        es: '¡Tu turno! Pregúntate: ¿están seguras tus piezas, hay alguna pieza rival indefensa o qué pieza quiere entrar al centro?',
        fr: 'À toi ! Vérifie si tes pièces sont en sécurité, si une pièce adverse est sans défense, ou quelle pièce développer au centre.',
      },
      threatSquares,
      suggestedMove,
    };
  }

  return {
    headline: {
      en: 'Your turn — open with confidence!',
      uk: 'Твій хід — починай сміливо!',
      cs: 'Jsi na tahu — začni směle!',
      de: 'Dein Zug — starte mutig!',
      pl: 'Twój ruch — zacznij śmiało!',
      es: '¡Tu turno — abre con confianza!',
      fr: 'À toi — commence avec confiance !',
    },
    detail: {
      en: 'Remember the 3 golden rules: claim the center, develop Knights & Bishops, and keep your King safe.',
      uk: 'Згадай 3 золоті правила: займи центр пішаком, виводь Конів і Слонів, і тримай Короля в безпеці.',
      cs: 'Vzpomeň si na 3 zlatá pravidla: obsadit střed pěšcem, vyvinout Jezdce a Střelce a chránit Krále.',
      de: 'Denk an die 3 goldenen Regeln: Zentrum besetzen, Springer & Läufer entwickeln und den König schützen.',
      pl: 'Pamiętaj o 3 złotych zasadach: zajmij centrum, wyprowadź Skoczki i Gońce, i chroń Króla.',
      es: 'Recuerda las 3 reglas de oro: domina el centro, desarrolla Caballos y Alfiles, y protege a tu Rey.',
      fr: 'Souviens-toi des 3 règles d’or : prends le centre, développe Cavaliers et Fous, et mets ton Roi à l’abri.',
    },
    threatSquares,
    suggestedMove,
  };
}
