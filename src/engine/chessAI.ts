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
    let reasonUk = `Пересунь ${pName.uk.toLowerCase()} на ${best.to} — це покращує твою позицію.`;
    let reasonCs = `Přesuň figuru (${pName.cs}) na pole ${best.to} — zlepšíš tím svou pozici.`;
    let reasonEn = `Move your ${pName.en} to ${best.to} to improve your position.`;
    if (best.captured) {
      const capName = pieceName(best.captured);
      reasonUk = `Забери чорну фігуру (${capName.uk.toLowerCase()}) на ${best.to} своїм ${pName.uk.toLowerCase()}!`;
      reasonCs = `Seber černou figuru (${capName.cs}) na poli ${best.to} pomocí: ${pName.cs}!`;
      reasonEn = `Capture Black's ${capName.en} on ${best.to} with your ${pName.en}!`;
    } else if (best.san.includes('+')) {
      reasonUk = `Оголоси шах ходом ${pName.uk.toLowerCase()} на ${best.to}!`;
      reasonCs = `Dej šach tahem (${pName.cs}) na pole ${best.to}!`;
      reasonEn = `Give check with your ${pName.en} on ${best.to}!`;
    } else if (best.san === 'O-O' || best.san === 'O-O-O') {
      reasonUk = `Зроби рокіровку — сховай Короля в безпеку і активуй Туру!`;
      reasonCs = `Udělej rošádu — ukryj Krále do bezpečí a zapoj Věž do hry!`;
      reasonEn = `Castle now — tuck your King into safety and activate your Rook!`;
    } else if (['e4', 'd4', 'e5', 'd5', 'f3', 'c3'].includes(best.to)) {
      reasonUk = `Виведи ${pName.uk.toLowerCase()} на ${best.to}, щоб контролювати центр дошки.`;
      reasonCs = `Vyviň figuru (${pName.cs}) na ${best.to}, abys ovládla střed šachovnice.`;
      reasonEn = `Bring your ${pName.en} to ${best.to} to control the center.`;
    }
    suggestedMove = {
      from: best.from,
      to: best.to,
      reason: { uk: reasonUk, cs: reasonCs, en: reasonEn },
    };
  }

  if (game.inCheck()) {
    return {
      headline: {
        uk: 'Твоєму Королю ШАХ!',
        cs: 'Tvůj Král je v ŠACHU!',
        en: 'Your King is in CHECK!',
      },
      detail: {
        uk: 'Чорні атакують твого Короля. Потрібно негайно відійти в безпеку, перекрити лінію удару або побити нападника.',
        cs: 'Černý útočí na tvého Krále. Musíš hned ustoupit do bezpečí, zakrýt útok nebo útočníka sebrat.',
        en: 'Black is attacking your King. Move to safety, block the attack, or capture the attacker right now.',
      },
      threatSquares,
      suggestedMove,
    };
  }

  const hanging = attackedWhite.find((a) => !a.defended && PIECE_VALUES[a.type] >= 100);
  if (hanging) {
    threatSquares.push(hanging.square);
    const pn = pieceName(hanging.type);
    const moveNoteUk = lastAIMove
      ? `Чорні пішли ${pieceName(lastAIMove.piece).uk.toLowerCase()} на ${lastAIMove.to}. `
      : '';
    const moveNoteCs = lastAIMove
      ? `Černý zahrál ${pieceName(lastAIMove.piece).cs} na ${lastAIMove.to}. `
      : '';
    const moveNoteEn = lastAIMove
      ? `Black moved their ${pieceName(lastAIMove.piece).en} to ${lastAIMove.to}. `
      : '';
    return {
      headline: {
        uk: `Обережно: ${pn.uk} на ${hanging.square} без захисту!`,
        cs: `Pozor: ${pn.cs} na ${hanging.square} není krytý!`,
        en: `Watch out: ${pn.en} on ${hanging.square} is undefended!`,
      },
      detail: {
        uk: `${moveNoteUk}Твій ${pn.uk.toLowerCase()} на ${hanging.square} зараз під ударом і ніким не прикритий. Відведи його або захисти іншою фігурою!`,
        cs: `${moveNoteCs}Tvá figura (${pn.cs}) na ${hanging.square} je pod útokem a bez ochrany. Ustoupíš s ní, nebo ji pokryješ?`,
        en: `${moveNoteEn}Your ${pn.en} on ${hanging.square} is under attack with no defender. Move it away or defend it!`,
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
          uk: `Чорні забрали твого ${lost.uk.toLowerCase()} на ${lastAIMove.to}`,
          cs: `Černý sebral tvou figuru (${lost.cs}) na ${lastAIMove.to}`,
          en: `Black captured your ${lost.en} on ${lastAIMove.to}`,
        },
        detail: {
          uk: `Перевір, чи можеш ти відіграти фігуру у відповідь, або продовжуй атакувати центр.`,
          cs: `Podívej se, jestli můžeš bezpečně vzít zpět, nebo dál rozvíjej své figury do středu.`,
          en: `Check if you can recapture safely, or keep developing your active pieces.`,
        },
        threatSquares: [lastAIMove.to],
        suggestedMove,
      };
    }

    return {
      headline: {
        uk: `Чорні зіграли: ${aiPiece.uk} → ${lastAIMove.to}`,
        cs: `Černý zahrál: ${aiPiece.cs} → ${lastAIMove.to}`,
        en: `Black played: ${aiPiece.en} → ${lastAIMove.to}`,
      },
      detail: {
        uk: `Твій хід! Подумай: чи всі твої фігури в безпеці, чи є беззахисна фігура суперника, або яку фігуру варто вивести в центр?`,
        cs: `Jsi na tahu! Zkontroluj, zda jsou tvé figury v bezpečí, jestli soupeř něco nenechal nekryté, nebo kterou figuru zapojit do středu.`,
        en: `Your turn! Ask yourself: are your pieces safe, is any enemy piece undefended, or which piece wants to join the center?`,
      },
      threatSquares,
      suggestedMove,
    };
  }

  return {
    headline: {
      uk: 'Твій хід — починай сміливо!',
      cs: 'Jsi na tahu — začni směle!',
      en: 'Your turn — open with confidence!',
    },
    detail: {
      uk: 'Згадай 3 золоті правила: займи центр пішаком, виводь Конів і Слонів, і тримай Короля в безпеці.',
      cs: 'Vzpomeň si na 3 zlatá pravidla: obsadit střed pěšcem, vyvinout Jezdce a Střelce a chránit Krále.',
      en: 'Remember the 3 golden rules: claim the center, develop Knights & Bishops, and keep your King safe.',
    },
    threatSquares,
    suggestedMove,
  };
}
