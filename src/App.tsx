import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Chess, Move, Square } from 'chess.js';
import {
  BookOpen,
  Camera,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Copy,
  Eye,
  EyeOff,
  Film,
  Globe,
  Grid,
  Lightbulb,
  List,
  RotateCcw,
  Sparkles,
  Swords,
  Undo2,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { CrystalBoard3D } from './components/CrystalBoard3D';
import { BoardPiece, BoardVisualState, CameraPreset } from './scene/CrystalChessScene';
import type { PieceType } from './scene/pieceGeometries';
import { LESSONS, Lesson } from './data/lessons';
import {
  analyzePositionForPlayer,
  chooseAIMove,
  CoachInsight,
  Difficulty,
} from './engine/chessAI';
import { crystalSound } from './audio/crystalSound';
import {
  BilingualText,
  detectBrowserLang,
  Lang,
  LANGUAGES,
  SUPPORTED_LANGS,
  t,
  UI_TEXT,
} from './i18n/translations';

type AppMode = 'learn' | 'play' | 'demo';
type DemoPreset = 'fork' | 'fullset';

interface SavedState {
  lang: Lang;
  mode: 'learn' | 'play';
  lessonIdx: number;
  completedIds: string[];
  playFen: string;
  playHistory: string[];
  difficulty: Difficulty;
  showCoords: boolean;
  soundOn: boolean;
}

const STORAGE_KEY = 'dreamhall_chess_v1';
const LEGACY_STORAGE_KEY = 'lumiere_crystal_chess_v1';
const START_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

function loadSavedState(): Partial<SavedState> {
  try {
    const raw =
      localStorage.getItem(STORAGE_KEY) ?? localStorage.getItem(LEGACY_STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Partial<SavedState>;
  } catch {
    return {};
  }
}

function boardPiecesFromChess(game: Chess): BoardPiece[] {
  const pieces: BoardPiece[] = [];
  const board = game.board();
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const p = board[r][c];
      if (!p) continue;
      pieces.push({
        square: `${'abcdefgh'[c]}${8 - r}`,
        type: p.type,
        color: p.color,
      });
    }
  }
  return pieces;
}

const PIECE_ORDER: PieceType[] = ['q', 'r', 'b', 'n', 'p'];
const PIECE_POINTS: Record<PieceType, number> = {
  q: 9,
  r: 5,
  b: 3,
  n: 3,
  p: 1,
  k: 0,
};
const PIECE_GLYPH_BLACK: Record<PieceType, string> = {
  q: '♛',
  r: '♜',
  b: '♝',
  n: '♞',
  p: '♟',
  k: '♚',
};
const PIECE_GLYPH_WHITE: Record<PieceType, string> = {
  q: '♕',
  r: '♖',
  b: '♗',
  n: '♘',
  p: '♙',
  k: '♔',
};

function computeCapturedDiff(
  initialFen: string,
  currentGame: Chess
): {
  capturedByWhite: PieceType[];
  capturedByBlack: PieceType[];
  whiteAdvantage: number;
} {
  const initGame = new Chess(initialFen);
  const countSide = (g: Chess, color: 'w' | 'b') => {
    const counts: Record<PieceType, number> = { q: 0, r: 0, b: 0, n: 0, p: 0, k: 0 };
    for (const row of g.board()) {
      for (const p of row) {
        if (p && p.color === color) counts[p.type]++;
      }
    }
    return counts;
  };

  const initW = countSide(initGame, 'w');
  const curW = countSide(currentGame, 'w');
  const initB = countSide(initGame, 'b');
  const curB = countSide(currentGame, 'b');

  const capturedByWhite: PieceType[] = [];
  const capturedByBlack: PieceType[] = [];

  for (const pt of PIECE_ORDER) {
    const missingB = Math.max(0, initB[pt] - curB[pt]);
    for (let i = 0; i < missingB; i++) capturedByWhite.push(pt);
    const missingW = Math.max(0, initW[pt] - curW[pt]);
    for (let i = 0; i < missingW; i++) capturedByBlack.push(pt);
  }

  const wPoints = PIECE_ORDER.reduce((acc, pt) => acc + curW[pt] * PIECE_POINTS[pt], 0);
  const bPoints = PIECE_ORDER.reduce((acc, pt) => acc + curB[pt] * PIECE_POINTS[pt], 0);

  return {
    capturedByWhite,
    capturedByBlack,
    whiteAdvantage: wPoints - bPoints,
  };
}

function findKingSquare(game: Chess, color: 'w' | 'b'): string | null {
  const board = game.board();
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const p = board[r][c];
      if (p && p.type === 'k' && p.color === color) {
        return `${'abcdefgh'[c]}${8 - r}`;
      }
    }
  }
  return null;
}

export default function App() {
  const saved = useMemo(() => loadSavedState(), []);

  // Persistent personal preferences (auto-detect browser language on first visit)
  const initialLang: Lang =
    saved.lang && SUPPORTED_LANGS.includes(saved.lang)
      ? saved.lang
      : detectBrowserLang();
  const [lang, setLang] = useState<Lang>(initialLang);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const langMenuRef = useRef<HTMLDivElement | null>(null);
  const [mode, setMode] = useState<AppMode>(saved.mode ?? 'learn');
  const [showCoords, setShowCoords] = useState<boolean>(saved.showCoords ?? true);
  const [soundOn, setSoundOn] = useState<boolean>(saved.soundOn ?? true);
  const [cameraPreset, setCameraPreset] = useState<CameraPreset>('play');
  const [cameraTrigger, setCameraTrigger] = useState(0);

  // Learn state
  const [lessonIdx, setLessonIdx] = useState<number>(
    Math.min(Math.max(saved.lessonIdx ?? 0, 0), LESSONS.length - 1)
  );
  const [completedIds, setCompletedIds] = useState<string[]>(saved.completedIds ?? []);
  const [lessonStepIdx, setLessonStepIdx] = useState(0);
  const [lessonFen, setLessonFen] = useState<string>(LESSONS[Math.min(Math.max(saved.lessonIdx ?? 0, 0), LESSONS.length - 1)].fen);
  const [lessonDone, setLessonDone] = useState(false);
  const [lessonFeedback, setLessonFeedback] = useState<{
    tone: 'neutral' | 'success' | 'warn';
    text: BilingualText;
  } | null>(null);
  const [hintLevel, setHintLevel] = useState<0 | 1 | 2 | 3>(0);
  const [showLessonList, setShowLessonList] = useState(false);

  // Play vs AI state
  const [difficulty, setDifficulty] = useState<Difficulty>(saved.difficulty ?? 'gentle');
  const [playFen, setPlayFen] = useState<string>(saved.playFen ?? START_FEN);
  const [playHistory, setPlayHistory] = useState<string[]>(saved.playHistory ?? []);
  const [playFenStack, setPlayFenStack] = useState<string[]>([saved.playFen ?? START_FEN]);
  const [aiThinking, setAiThinking] = useState(false);
  const [coachInsight, setCoachInsight] = useState<CoachInsight>(() =>
    analyzePositionForPlayer(saved.playFen ?? START_FEN, null)
  );
  const [playHintLevel, setPlayHintLevel] = useState<0 | 1 | 2>(0);

  // Isolated Demo / Studio Showcase state (never overwrites personal progress)
  const [demoPreset, setDemoPreset] = useState<DemoPreset>('fork');
  const [demoFen, setDemoFen] = useState<string>(LESSONS[11].fen); // Royal Knight Fork
  const [demoStepIdx, setDemoStepIdx] = useState(0);
  const [demoDone, setDemoDone] = useState(false);
  const [demoHintLevel, setDemoHintLevel] = useState<0 | 1 | 2 | 3>(0);
  const [demoFeedback, setDemoFeedback] = useState<{
    tone: 'neutral' | 'success' | 'warn';
    text: BilingualText;
  } | null>(null);
  const [studioMinimalUI, setStudioMinimalUI] = useState(false);

  // Shared interactive selection & last-move visuals
  const [selectedSquare, setSelectedSquare] = useState<string | null>(null);
  const [lastMove, setLastMove] = useState<{ from: string; to: string } | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const replyTimerRef = useRef<number | null>(null);

  const currentLesson: Lesson = LESSONS[lessonIdx];
  const forkLesson: Lesson = LESSONS[11]; // Knight Fork lesson for Demo mode

  // Sync audio flag
  useEffect(() => {
    crystalSound.enabled = soundOn;
  }, [soundOn]);

  // Sync HTML document language attribute
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // Close language dropdown on outside click or Escape
  useEffect(() => {
    if (!langMenuOpen) return;
    const handlePointer = (e: MouseEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(e.target as Node)) {
        setLangMenuOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLangMenuOpen(false);
    };
    document.addEventListener('mousedown', handlePointer);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handlePointer);
      document.removeEventListener('keydown', handleKey);
    };
  }, [langMenuOpen]);

  // Persist personal progress (never save Demo mode into personal progress)
  useEffect(() => {
    try {
      const payload: SavedState = {
        lang,
        mode: mode === 'demo' ? 'learn' : mode,
        lessonIdx,
        completedIds,
        playFen,
        playHistory,
        difficulty,
        showCoords,
        soundOn,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  }, [lang, mode, lessonIdx, completedIds, playFen, playHistory, difficulty, showCoords, soundOn]);

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      if (replyTimerRef.current) window.clearTimeout(replyTimerRef.current);
    };
  }, []);

  const triggerCamera = (preset: CameraPreset) => {
    setCameraPreset(preset);
    setCameraTrigger((c) => c + 1);
  };

  const selectLesson = useCallback((idx: number) => {
    if (replyTimerRef.current) window.clearTimeout(replyTimerRef.current);
    const lesson = LESSONS[idx];
    setLessonIdx(idx);
    setLessonFen(lesson.fen);
    setLessonStepIdx(0);
    setLessonDone(false);
    setLessonFeedback(null);
    setHintLevel(0);
    setSelectedSquare(null);
    setLastMove(null);
    setShowLessonList(false);
  }, []);

  const resetCurrentLesson = () => {
    selectLesson(lessonIdx);
  };

  const switchDemoPreset = (preset: DemoPreset) => {
    if (replyTimerRef.current) window.clearTimeout(replyTimerRef.current);
    setDemoPreset(preset);
    setSelectedSquare(null);
    setLastMove(null);
    setDemoDone(false);
    setDemoStepIdx(0);
    setDemoFeedback(null);
    setDemoHintLevel(0);
    if (preset === 'fork') {
      setDemoFen(forkLesson.fen);
      triggerCamera('play');
    } else {
      setDemoFen(START_FEN);
      triggerCamera('cinema');
    }
  };

  const enterMode = (nextMode: AppMode) => {
    if (replyTimerRef.current) window.clearTimeout(replyTimerRef.current);
    setSelectedSquare(null);
    setLastMove(null);
    setAiThinking(false);
    setStudioMinimalUI(false);
    setMode(nextMode);
    if (nextMode === 'demo') {
      switchDemoPreset('fork');
    } else {
      triggerCamera('play');
    }
  };

  // Active FEN for whichever mode we are in
  const activeFen = mode === 'learn' ? lessonFen : mode === 'play' ? playFen : demoFen;

  const activeGame = useMemo(() => {
    try {
      return new Chess(activeFen);
    } catch {
      return new Chess(START_FEN);
    }
  }, [activeFen]);

  // Legal targets for the currently selected square
  const legalTargets = useMemo(() => {
    if (!selectedSquare) return [];
    const moves = activeGame.moves({ square: selectedSquare as Square, verbose: true });
    return moves.map((m) => ({
      square: m.to,
      isCapture: Boolean(m.captured),
    }));
  }, [activeGame, selectedSquare]);

  // Handle a player move in Learn or Demo-Fork mode
  const handleGuidedMove = useCallback(
    (
      from: string,
      to: string,
      lesson: Lesson,
      stepIdx: number,
      currentFen: string,
      isDemo: boolean
    ) => {
      const game = new Chess(currentFen);
      let move: Move | null = null;
      try {
        move = game.move({ from, to, promotion: 'q' });
      } catch {
        return false;
      }
      if (!move) return false;

      const uci = `${from}${to}`;
      const step = lesson.steps[stepIdx];
      const accepted =
        step.acceptedMoves.length === 0 || step.acceptedMoves.includes(uci);

      if (!accepted) {
        crystalSound.invalid();
        const fb = { tone: 'warn' as const, text: step.wrongMoveFeedback };
        if (isDemo) setDemoFeedback(fb);
        else setLessonFeedback(fb);
        setSelectedSquare(null);
        return true;
      }

      // Accepted move!
      const nextFen = game.fen();
      setLastMove({ from, to });
      setSelectedSquare(null);

      if (game.isCheckmate()) crystalSound.success();
      else if (game.inCheck()) crystalSound.check();
      else if (move.captured) crystalSound.capture();
      else crystalSound.move();

      if (isDemo) {
        setDemoFen(nextFen);
        setDemoHintLevel(0);
        setDemoFeedback({ tone: 'success', text: step.successFeedback });
      } else {
        setLessonFen(nextFen);
        setHintLevel(0);
        setLessonFeedback({ tone: 'success', text: step.successFeedback });
      }

      const hasMoreSteps = stepIdx + 1 < lesson.steps.length;

      if (step.replyMove && hasMoreSteps) {
        const reply = step.replyMove;
        replyTimerRef.current = window.setTimeout(() => {
          const g2 = new Chess(nextFen);
          const rf = reply.slice(0, 2);
          const rt = reply.slice(2, 4);
          try {
            const rm = g2.move({ from: rf, to: rt, promotion: 'q' });
            if (rm) {
              crystalSound.move();
              setLastMove({ from: rf, to: rt });
              if (isDemo) {
                setDemoFen(g2.fen());
                setDemoStepIdx(stepIdx + 1);
              } else {
                setLessonFen(g2.fen());
                setLessonStepIdx(stepIdx + 1);
              }
            }
          } catch {
            // ignore
          }
        }, 650);
      } else if (hasMoreSteps) {
        if (isDemo) setDemoStepIdx(stepIdx + 1);
        else setLessonStepIdx(stepIdx + 1);
      } else {
        // Lesson completed!
        window.setTimeout(() => crystalSound.success(), 180);
        if (isDemo) {
          setDemoDone(true);
        } else {
          setLessonDone(true);
          setCompletedIds((prev) => (prev.includes(lesson.id) ? prev : [...prev, lesson.id]));
        }
      }

      return true;
    },
    []
  );

  // Handle a player move in Play vs AI mode (or Demo Full Set)
  const handleFreeMove = useCallback(
    (from: string, to: string, isDemoFullSet: boolean) => {
      if (aiThinking) return false;
      const currentFen = isDemoFullSet ? demoFen : playFen;
      const game = new Chess(currentFen);
      if (game.turn() !== 'w' || game.isGameOver()) return false;

      let move: Move | null = null;
      try {
        move = game.move({ from, to, promotion: 'q' });
      } catch {
        return false;
      }
      if (!move) return false;

      const afterPlayerFen = game.fen();
      setLastMove({ from, to });
      setSelectedSquare(null);
      setPlayHintLevel(0);

      if (game.isCheckmate()) crystalSound.success();
      else if (game.inCheck()) crystalSound.check();
      else if (move.captured) crystalSound.capture();
      else crystalSound.move();

      if (isDemoFullSet) {
        setDemoFen(afterPlayerFen);
      } else {
        setPlayFen(afterPlayerFen);
        setPlayHistory((h) => [...h, move!.san]);
        setPlayFenStack((s) => [...s, afterPlayerFen]);
      }

      if (game.isGameOver()) {
        if (!isDemoFullSet) {
          setCoachInsight(analyzePositionForPlayer(afterPlayerFen, null));
        }
        return true;
      }

      // Schedule instant, natural-feeling AI reply
      setAiThinking(true);
      replyTimerRef.current = window.setTimeout(() => {
        const aiMove = chooseAIMove(afterPlayerFen, isDemoFullSet ? 'gentle' : difficulty);
        if (!aiMove) {
          setAiThinking(false);
          return;
        }
        const g2 = new Chess(afterPlayerFen);
        const applied = g2.move(aiMove);
        const afterAIFen = g2.fen();

        setLastMove({ from: applied.from, to: applied.to });
        if (g2.isCheckmate()) crystalSound.invalid();
        else if (g2.inCheck()) crystalSound.check();
        else if (applied.captured) crystalSound.capture();
        else crystalSound.move();

        if (isDemoFullSet) {
          setDemoFen(afterAIFen);
        } else {
          setPlayFen(afterAIFen);
          setPlayHistory((h) => [...h, applied.san]);
          setPlayFenStack((s) => [...s, afterAIFen]);
          setCoachInsight(analyzePositionForPlayer(afterAIFen, applied));
        }
        setAiThinking(false);
      }, 480);

      return true;
    },
    [aiThinking, demoFen, difficulty, playFen]
  );

  // Board square click handler
  const handleSquareClick = useCallback(
    (square: string) => {
      if (aiThinking) return;
      if (mode === 'learn' && lessonDone) return;
      if (mode === 'demo' && demoPreset === 'fork' && demoDone) return;

      const piece = activeGame.get(square as Square);

      // If a square is already selected, try moving there
      if (selectedSquare) {
        if (selectedSquare === square) {
          setSelectedSquare(null);
          return;
        }

        // If user clicked another of their own White pieces, switch selection cleanly
        if (piece && piece.color === 'w') {
          crystalSound.select();
          setSelectedSquare(square);
          return;
        }

        const isLegal = legalTargets.some((t) => t.square === square);
        if (isLegal) {
          if (mode === 'learn') {
            handleGuidedMove(
              selectedSquare,
              square,
              currentLesson,
              lessonStepIdx,
              lessonFen,
              false
            );
          } else if (mode === 'demo' && demoPreset === 'fork') {
            handleGuidedMove(
              selectedSquare,
              square,
              forkLesson,
              demoStepIdx,
              demoFen,
              true
            );
          } else {
            handleFreeMove(selectedSquare, square, mode === 'demo');
          }
          return;
        } else {
          crystalSound.invalid();
          setSelectedSquare(null);
          return;
        }
      }

      // Otherwise select a White piece
      if (piece && piece.color === 'w' && activeGame.turn() === 'w') {
        crystalSound.select();
        setSelectedSquare(square);
      }
    },
    [
      activeGame,
      aiThinking,
      currentLesson,
      demoDone,
      demoFen,
      demoPreset,
      demoStepIdx,
      forkLesson,
      handleFreeMove,
      handleGuidedMove,
      legalTargets,
      lessonDone,
      lessonFen,
      lessonStepIdx,
      mode,
      selectedSquare,
    ]
  );

  // Undo in Free Play (rolls back both AI reply and player's previous move)
  const handleUndoPlay = () => {
    if (aiThinking || playFenStack.length <= 1) return;
    const stepsBack = playFenStack.length >= 3 ? 2 : 1;
    const nextStack = playFenStack.slice(0, playFenStack.length - stepsBack);
    const nextHistory = playHistory.slice(0, Math.max(0, playHistory.length - stepsBack));
    const prevFen = nextStack[nextStack.length - 1];
    setPlayFenStack(nextStack);
    setPlayHistory(nextHistory);
    setPlayFen(prevFen);
    setSelectedSquare(null);
    setLastMove(null);
    setPlayHintLevel(0);
    setCoachInsight(analyzePositionForPlayer(prevFen, null));
    crystalSound.select();
  };

  const handleNewGame = () => {
    if (replyTimerRef.current) window.clearTimeout(replyTimerRef.current);
    setAiThinking(false);
    setPlayFen(START_FEN);
    setPlayHistory([]);
    setPlayFenStack([START_FEN]);
    setSelectedSquare(null);
    setLastMove(null);
    setPlayHintLevel(0);
    setCoachInsight(analyzePositionForPlayer(START_FEN, null));
    crystalSound.move();
  };

  const handleCopyForChat = async () => {
    const label =
      mode === 'learn'
        ? `${t(currentLesson.title, lang)} (FEN: ${activeFen})`
        : `Free Play — Moves: ${playHistory.join(' ') || 'Start'} | FEN: ${activeFen}`;
    const chatLead: Record<Lang, string> = {
      en: `Let's discuss this chess position: ${label}`,
      uk: `Розбери зі мною цю шахову позицію: ${label}`,
      cs: `Rozeber se mnou tuto šachovou pozici: ${label}`,
      de: `Lass uns diese Schachstellung analysieren: ${label}`,
      pl: `Omów ze mną tę pozycję szachową: ${label}`,
      es: `Analicemos esta posición de ajedrez: ${label}`,
      fr: `Analysons cette position d'échecs : ${label}`,
    };
    try {
      await navigator.clipboard.writeText(chatLead[lang]);
    } catch {
      // fallback ignored
    }
    setToast(t(UI_TEXT.copiedToast, lang));
    window.setTimeout(() => setToast(null), 2600);
  };

  const baselineFen =
    mode === 'learn'
      ? currentLesson.fen
      : mode === 'demo' && demoPreset === 'fork'
      ? forkLesson.fen
      : START_FEN;

  const capturedSummary = useMemo(
    () => computeCapturedDiff(baselineFen, activeGame),
    [baselineFen, activeGame]
  );

  // Compute 3D visual state for Three.js board
  const visualState: BoardVisualState = useMemo(() => {
    const pieces = boardPiecesFromChess(activeGame);
    const checkSquare = activeGame.inCheck()
      ? findKingSquare(activeGame, activeGame.turn())
      : null;

    let highlightSquares: { square: string; tone: 'gold' | 'threat' | 'goal' }[] = [];
    let hintArrow: { from: string; to: string } | null = null;

    if (mode === 'learn' && !lessonDone) {
      const step = currentLesson.steps[lessonStepIdx];
      if (step.highlights) highlightSquares = [...step.highlights];
      if (hintLevel >= 2) {
        highlightSquares.push({ square: step.hintPiece, tone: 'gold' });
      }
      if (hintLevel >= 3) {
        hintArrow = step.hintArrow;
      }
    } else if (mode === 'demo' && demoPreset === 'fork' && !demoDone) {
      const step = forkLesson.steps[demoStepIdx];
      if (step.highlights) highlightSquares = [...step.highlights];
      if (demoHintLevel >= 2) {
        highlightSquares.push({ square: step.hintPiece, tone: 'gold' });
      }
      if (demoHintLevel >= 3) {
        hintArrow = step.hintArrow;
      }
    } else if (mode === 'play') {
      for (const sq of coachInsight.threatSquares) {
        highlightSquares.push({ square: sq, tone: 'threat' });
      }
      if (playHintLevel >= 1 && coachInsight.suggestedMove) {
        highlightSquares.push({
          square: coachInsight.suggestedMove.from,
          tone: 'gold',
        });
      }
      if (playHintLevel >= 2 && coachInsight.suggestedMove) {
        hintArrow = {
          from: coachInsight.suggestedMove.from,
          to: coachInsight.suggestedMove.to,
        };
      }
    }

    return {
      pieces,
      capturedByWhite: capturedSummary.capturedByWhite,
      capturedByBlack: capturedSummary.capturedByBlack,
      selectedSquare,
      legalTargets,
      lastMove,
      checkSquare,
      highlightSquares,
      hintArrow,
      showCoordinates: showCoords,
    };
  }, [
    activeGame,
    capturedSummary,
    coachInsight,
    currentLesson,
    demoDone,
    demoHintLevel,
    demoPreset,
    demoStepIdx,
    forkLesson,
    hintLevel,
    lastMove,
    legalTargets,
    lessonDone,
    lessonStepIdx,
    mode,
    playHintLevel,
    selectedSquare,
    showCoords,
  ]);

  const activeStep = currentLesson.steps[lessonStepIdx];
  const demoStep = forkLesson.steps[demoStepIdx];
  const progressPct = Math.round((completedIds.length / LESSONS.length) * 100);

  const gameOverMessage = useMemo<BilingualText | null>(() => {
    if (mode !== 'play') return null;
    if (activeGame.isCheckmate()) {
      return activeGame.turn() === 'b'
        ? UI_TEXT.gameCheckmateWin
        : UI_TEXT.gameCheckmateLoss;
    }
    if (activeGame.isDraw()) return UI_TEXT.gameDraw;
    return null;
  }, [activeGame, mode]);

  return (
    <div className="atelier-shell">
      {/* Top Studio Header */}
      {!studioMinimalUI && (
        <header className="top-bar">
          <div className="brand-lockup">
            <span className="brand-title">{t(UI_TEXT.brandTitle, lang)}</span>
            <span className="brand-sub">{t(UI_TEXT.brandSub, lang)}</span>
          </div>

          <nav className="mode-tabs" aria-label="Mode">
            <button
              className={`mode-tab ${mode === 'learn' ? 'active' : ''}`}
              onClick={() => enterMode('learn')}
            >
              <BookOpen size={14} />
              {t(UI_TEXT.modeLearn, lang)}
            </button>
            <button
              className={`mode-tab ${mode === 'play' ? 'active' : ''}`}
              onClick={() => enterMode('play')}
            >
              <Swords size={14} />
              {t(UI_TEXT.modePlay, lang)}
            </button>
            <button
              className={`mode-tab ${mode === 'demo' ? 'active' : ''}`}
              onClick={() => enterMode('demo')}
            >
              <Film size={14} />
              {t(UI_TEXT.modeShowcase, lang)}
            </button>
          </nav>

          <div className="top-controls">
            <button
              className={`icon-pill ${showCoords ? 'active' : ''}`}
              onClick={() => setShowCoords((v) => !v)}
              title={t(UI_TEXT.coordsLabel, lang)}
            >
              <Grid size={14} />
              <span>{t(UI_TEXT.coordsLabel, lang)}</span>
            </button>

            <button
              className={`icon-pill ${soundOn ? 'active' : ''}`}
              onClick={() => setSoundOn((v) => !v)}
              title={t(UI_TEXT.soundOn, lang)}
            >
              {soundOn ? <Volume2 size={14} /> : <VolumeX size={14} />}
            </button>

            <div className="lang-dropdown" ref={langMenuRef}>
              <button
                className={`icon-pill lang-trigger ${langMenuOpen ? 'active' : ''}`}
                onClick={() => setLangMenuOpen((v) => !v)}
                aria-haspopup="listbox"
                aria-expanded={langMenuOpen}
              >
                <Globe size={13} />
                <span className="lang-trigger-code">
                  {LANGUAGES.find((l) => l.code === lang)?.short ?? 'EN'}
                </span>
                <ChevronDown size={13} />
              </button>

              {langMenuOpen && (
                <div className="lang-menu" role="listbox" aria-label="Language">
                  {LANGUAGES.map((item) => (
                    <button
                      key={item.code}
                      role="option"
                      aria-selected={lang === item.code}
                      className={`lang-option ${lang === item.code ? 'active' : ''}`}
                      onClick={() => {
                        setLang(item.code);
                        setLangMenuOpen(false);
                      }}
                    >
                      <span className="lang-option-left">
                        <span className="lang-option-code">{item.short}</span>
                        <span className="lang-option-name">{item.native}</span>
                      </span>
                      {lang === item.code && <Check size={13} color="#dfc28a" />}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </header>
      )}

      {/* Main Workspace */}
      <main className="workspace">
        {/* 3D Crystal Chess Stage */}
        <section className="stage-viewport">
          <CrystalBoard3D
            visualState={visualState}
            cameraPreset={cameraPreset}
            cameraTrigger={cameraTrigger}
            onSquareClick={handleSquareClick}
          />

          {studioMinimalUI && (
            <>
              <div className="cinema-badge">
                <h2>
                  <em>{t(UI_TEXT.cinemaTagline, lang)}</em>
                </h2>
                <p>DREAMHALL CHESS · CRYSTAL EDITION</p>
              </div>
              <button
                className="icon-pill restore-ui-btn"
                onClick={() => setStudioMinimalUI(false)}
              >
                <Eye size={14} />
                {t(UI_TEXT.showUiBtn, lang)}
              </button>
            </>
          )}

          {/* Camera Preset Dock */}
          <div className="camera-dock">
            <button
              className={`cam-btn ${cameraPreset === 'play' ? 'active' : ''}`}
              onClick={() => triggerCamera('play')}
            >
              <Camera size={13} />
              {t(UI_TEXT.camPlay, lang)}
            </button>
            <button
              className={`cam-btn ${cameraPreset === 'closeup' ? 'active' : ''}`}
              onClick={() => triggerCamera('closeup')}
            >
              {t(UI_TEXT.camCloseup, lang)}
            </button>
            <button
              className={`cam-btn ${cameraPreset === 'top' ? 'active' : ''}`}
              onClick={() => triggerCamera('top')}
            >
              {t(UI_TEXT.camTop, lang)}
            </button>
            <button
              className={`cam-btn ${cameraPreset === 'cinema' ? 'active' : ''}`}
              onClick={() => triggerCamera('cinema')}
            >
              <Sparkles size={13} />
              {t(UI_TEXT.camCinema, lang)}
            </button>
          </div>
        </section>

        {/* Right Editorial Coach Panel */}
        {!studioMinimalUI && (
          <aside className="coach-panel">
            {/* ==================== LEARN MODE ==================== */}
            {mode === 'learn' && (
              <>
                <div className="panel-scroll">
                  <div className="eyebrow-row">
                    <span className="eyebrow">
                      {t(UI_TEXT.lessonProgress, lang)} {currentLesson.number}{' '}
                      {t(UI_TEXT.of, lang)} {LESSONS.length} · {progressPct}%
                    </span>
                    <button
                      className="icon-pill"
                      onClick={() => setShowLessonList((v) => !v)}
                    >
                      <List size={13} />
                      {t(UI_TEXT.allLessonsBtn, lang)}
                    </button>
                  </div>

                  <div className="progress-track">
                    <div
                      className="progress-fill"
                      style={{ width: `${Math.max(6, progressPct)}%` }}
                    />
                  </div>

                  {showLessonList ? (
                    <div className="lesson-list">
                      {(['pieces', 'goal', 'tactics'] as const).map((stage) => {
                        const heading =
                          stage === 'pieces'
                            ? UI_TEXT.stagePieces
                            : stage === 'goal'
                            ? UI_TEXT.stageGoal
                            : UI_TEXT.stageTactics;
                        return (
                          <React.Fragment key={stage}>
                            <div className="stage-heading">{t(heading, lang)}</div>
                            {LESSONS.filter((l) => l.stage === stage).map((l) => {
                              const idx = LESSONS.findIndex((x) => x.id === l.id);
                              const done = completedIds.includes(l.id);
                              return (
                                <button
                                  key={l.id}
                                  className={`lesson-item ${idx === lessonIdx ? 'active' : ''}`}
                                  onClick={() => selectLesson(idx)}
                                >
                                  <span className="lesson-item-title">
                                    <span className="lesson-item-num">
                                      {String(l.number).padStart(2, '0')}
                                    </span>
                                    {t(l.title, lang)}
                                  </span>
                                  {done && (
                                    <CheckCircle2 size={15} color="#7fd4a8" />
                                  )}
                                </button>
                              );
                            })}
                          </React.Fragment>
                        );
                      })}
                    </div>
                  ) : (
                    <>
                      <h1 className="lesson-title">{t(currentLesson.title, lang)}</h1>
                      <p className="lesson-subtitle">{t(currentLesson.subtitle, lang)}</p>
                      <p className="lesson-intro">{t(currentLesson.intro, lang)}</p>

                      {/* Active Step Mission */}
                      {!lessonDone ? (
                        <div className="coach-card">
                          <div className="coach-card-label">
                            <Sparkles size={13} />
                            {t(UI_TEXT.coachHeader, lang)}
                          </div>
                          <p>{t(activeStep.prompt, lang)}</p>
                        </div>
                      ) : (
                        <div className="coach-card tone-success">
                          <div className="coach-card-label">
                            <CheckCircle2 size={14} />
                            {t(UI_TEXT.completed, lang)}
                          </div>
                          <p>{t(currentLesson.completionSummary, lang)}</p>
                        </div>
                      )}

                      {/* Feedback on move */}
                      {lessonFeedback && (
                        <div
                          className={`coach-card ${
                            lessonFeedback.tone === 'success'
                              ? 'tone-success'
                              : lessonFeedback.tone === 'warn'
                              ? 'tone-warn'
                              : ''
                          }`}
                        >
                          <p>{t(lessonFeedback.text, lang)}</p>
                        </div>
                      )}

                      {/* Progressive Hint Display */}
                      {!lessonDone && hintLevel > 0 && (
                        <div className="coach-card tone-hint">
                          <div className="coach-card-label">
                            <Lightbulb size={13} />
                            {t(UI_TEXT.hintBtn, lang)} {hintLevel}/3
                          </div>
                          <p>
                            {hintLevel === 1
                              ? t(activeStep.hint1, lang)
                              : hintLevel === 2
                              ? t(UI_TEXT.hintFocusPiece, lang).replace(
                                  '{sq}',
                                  activeStep.hintPiece
                                )
                              : t(activeStep.hint3, lang)}
                          </p>
                        </div>
                      )}
                    </>
                  )}
                </div>

                {/* Learn Footer Actions */}
                <div className="panel-footer">
                  {!lessonDone && !showLessonList && (
                    <div className="btn-row">
                      <button
                        className="btn"
                        onClick={() =>
                          setHintLevel((h) => (h < 3 ? ((h + 1) as 1 | 2 | 3) : 3))
                        }
                        disabled={hintLevel >= 3}
                      >
                        <Lightbulb size={14} />
                        {hintLevel === 0
                          ? t(UI_TEXT.hintBtn, lang)
                          : hintLevel === 1
                          ? t(UI_TEXT.moreHintBtn, lang)
                          : t(UI_TEXT.showMoveBtn, lang)}
                      </button>
                      <button className="btn btn-ghost" onClick={resetCurrentLesson}>
                        <RotateCcw size={14} />
                        {t(UI_TEXT.retryBtn, lang)}
                      </button>
                    </div>
                  )}

                  <div className="btn-row">
                    <button
                      className="btn btn-ghost"
                      disabled={lessonIdx === 0}
                      onClick={() => selectLesson(lessonIdx - 1)}
                    >
                      <ChevronLeft size={15} />
                      {t(UI_TEXT.prevLessonBtn, lang)}
                    </button>

                    {lessonIdx < LESSONS.length - 1 ? (
                      <button
                        className={`btn ${lessonDone ? 'btn-primary' : ''}`}
                        onClick={() => selectLesson(lessonIdx + 1)}
                      >
                        {t(UI_TEXT.nextLessonBtn, lang)}
                        <ChevronRight size={15} />
                      </button>
                    ) : (
                      <button
                        className="btn btn-primary"
                        onClick={() => enterMode('play')}
                      >
                        <Swords size={14} />
                        {t(UI_TEXT.modePlay, lang)}
                      </button>
                    )}
                  </div>
                </div>
              </>
            )}

            {/* ==================== PLAY VS AI MODE ==================== */}
            {mode === 'play' && (
              <>
                <div className="panel-scroll">
                  <div className="eyebrow-row">
                    <span className="eyebrow">
                      {aiThinking
                        ? t(UI_TEXT.aiThinking, lang)
                        : t(UI_TEXT.yourTurn, lang)}
                    </span>
                    <button className="icon-pill" onClick={handleCopyForChat}>
                      <Copy size={12} />
                      {t(UI_TEXT.copyChatBtn, lang)}
                    </button>
                  </div>

                  <h1 className="lesson-title">{t(UI_TEXT.modePlay, lang)}</h1>

                  <div>
                    <div className="stage-heading" style={{ marginTop: 0 }}>
                      {t(UI_TEXT.difficultyLabel, lang)}
                    </div>
                    <div className="diff-group">
                      {(
                        [
                          ['gentle', UI_TEXT.diffGentle],
                          ['club', UI_TEXT.diffClub],
                          ['atelier', UI_TEXT.diffAtelier],
                        ] as const
                      ).map(([key, label]) => (
                        <button
                          key={key}
                          className={`diff-pill ${difficulty === key ? 'active' : ''}`}
                          onClick={() => setDifficulty(key)}
                        >
                          {t(label, lang)}
                        </button>
                      ))}
                    </div>
                  </div>

                  {gameOverMessage ? (
                    <div className="coach-card tone-success">
                      <div className="coach-card-label">
                        <Sparkles size={13} />
                        {t(UI_TEXT.coachHeader, lang)}
                      </div>
                      <p>{t(gameOverMessage, lang)}</p>
                    </div>
                  ) : (
                    <div
                      className={`coach-card ${
                        coachInsight.threatSquares.length > 0 || activeGame.inCheck()
                          ? 'tone-warn'
                          : ''
                      }`}
                    >
                      <div className="coach-card-label">
                        <Sparkles size={13} />
                        {t(coachInsight.headline, lang)}
                      </div>
                      <p>{t(coachInsight.detail, lang)}</p>
                    </div>
                  )}

                  {playHintLevel > 0 && coachInsight.suggestedMove && (
                    <div className="coach-card tone-hint">
                      <div className="coach-card-label">
                        <Lightbulb size={13} />
                        {t(UI_TEXT.hintBtn, lang)}
                      </div>
                      <p>{t(coachInsight.suggestedMove.reason, lang)}</p>
                    </div>
                  )}

                  {/* Captured Pieces & Material Advantage Tray Summary */}
                  <div className="captured-panel">
                    <div className="captured-row">
                      <span className="captured-label">
                        {t(UI_TEXT.capturedWhiteLabel, lang)}
                      </span>
                      <span className="captured-pieces">
                        {capturedSummary.capturedByWhite.length > 0 ? (
                          capturedSummary.capturedByWhite.map((pt, i) => (
                            <span key={`w-${i}`} className="captured-glyph">
                              {PIECE_GLYPH_BLACK[pt]}
                            </span>
                          ))
                        ) : (
                          <span className="captured-empty">
                            {t(UI_TEXT.capturedNone, lang)}
                          </span>
                        )}
                        {capturedSummary.whiteAdvantage > 0 && (
                          <span className="adv-badge">
                            +{capturedSummary.whiteAdvantage}
                          </span>
                        )}
                      </span>
                    </div>
                    <div className="captured-row">
                      <span className="captured-label">
                        {t(UI_TEXT.capturedBlackLabel, lang)}
                      </span>
                      <span className="captured-pieces">
                        {capturedSummary.capturedByBlack.length > 0 ? (
                          capturedSummary.capturedByBlack.map((pt, i) => (
                            <span key={`b-${i}`} className="captured-glyph">
                              {PIECE_GLYPH_WHITE[pt]}
                            </span>
                          ))
                        ) : (
                          <span className="captured-empty">
                            {t(UI_TEXT.capturedNone, lang)}
                          </span>
                        )}
                        {capturedSummary.whiteAdvantage < 0 && (
                          <span className="adv-badge">
                            +{Math.abs(capturedSummary.whiteAdvantage)}
                          </span>
                        )}
                      </span>
                    </div>
                  </div>

                  {playHistory.length > 0 ? (
                    <div className="move-history">
                      {Array.from({ length: Math.ceil(playHistory.length / 2) }).map(
                        (_, i) => (
                          <span key={i} className="move-chip">
                            <span className="move-num">{i + 1}.</span>
                            {playHistory[i * 2]} {playHistory[i * 2 + 1] ?? ''}
                          </span>
                        )
                      )}
                    </div>
                  ) : (
                    <p className="lesson-intro">{t(UI_TEXT.freePlayIntro, lang)}</p>
                  )}
                </div>

                <div className="panel-footer">
                  <div className="btn-row">
                    <button
                      className="btn"
                      disabled={aiThinking || Boolean(gameOverMessage) || playHintLevel >= 2}
                      onClick={() =>
                        setPlayHintLevel((h) => (h < 2 ? ((h + 1) as 1 | 2) : 2))
                      }
                    >
                      <Lightbulb size={14} />
                      {playHintLevel === 0
                        ? t(UI_TEXT.hintBtn, lang)
                        : t(UI_TEXT.showMoveBtn, lang)}
                    </button>
                    <button
                      className="btn btn-ghost"
                      disabled={aiThinking || playFenStack.length <= 1}
                      onClick={handleUndoPlay}
                    >
                      <Undo2 size={14} />
                      {t(UI_TEXT.undoBtn, lang)}
                    </button>
                  </div>
                  <div className="btn-row">
                    <button className="btn btn-ghost" onClick={handleNewGame}>
                      <RotateCcw size={14} />
                      {t(UI_TEXT.newGameBtn, lang)}
                    </button>
                  </div>
                </div>
              </>
            )}

            {/* ==================== DEMO / STUDIO SHOWCASE MODE ==================== */}
            {mode === 'demo' && (
              <>
                <div className="panel-scroll">
                  <div className="eyebrow-row">
                    <span className="eyebrow">{t(UI_TEXT.demoBannerTitle, lang)}</span>
                    <button
                      className="icon-pill"
                      onClick={() => setStudioMinimalUI(true)}
                    >
                      <EyeOff size={13} />
                      {t(UI_TEXT.cleanFrameBtn, lang)}
                    </button>
                  </div>

                  <h1 className="lesson-title">
                    {demoPreset === 'fork'
                      ? t(forkLesson.title, lang)
                      : t(UI_TEXT.demoFullSetTitle, lang)}
                  </h1>
                  <p className="lesson-intro">{t(UI_TEXT.demoBannerSub, lang)}</p>

                  <div className="diff-group">
                    <button
                      className={`diff-pill ${demoPreset === 'fork' ? 'active' : ''}`}
                      onClick={() => switchDemoPreset('fork')}
                    >
                      {t(UI_TEXT.demoForkTab, lang)}
                    </button>
                    <button
                      className={`diff-pill ${demoPreset === 'fullset' ? 'active' : ''}`}
                      onClick={() => switchDemoPreset('fullset')}
                    >
                      {t(UI_TEXT.demoFullSetTab, lang)}
                    </button>
                  </div>

                  {demoPreset === 'fork' && (
                    <>
                      {!demoDone ? (
                        <div className="coach-card">
                          <div className="coach-card-label">
                            <Sparkles size={13} />
                            {t(UI_TEXT.coachHeader, lang)}
                          </div>
                          <p>{t(demoStep.prompt, lang)}</p>
                        </div>
                      ) : (
                        <div className="coach-card tone-success">
                          <div className="coach-card-label">
                            <CheckCircle2 size={14} />
                            {t(UI_TEXT.completed, lang)}
                          </div>
                          <p>{t(forkLesson.steps[1].successFeedback, lang)}</p>
                        </div>
                      )}

                      {demoFeedback && (
                        <div
                          className={`coach-card ${
                            demoFeedback.tone === 'success'
                              ? 'tone-success'
                              : demoFeedback.tone === 'warn'
                              ? 'tone-warn'
                              : ''
                          }`}
                        >
                          <p>{t(demoFeedback.text, lang)}</p>
                        </div>
                      )}

                      {!demoDone && demoHintLevel > 0 && (
                        <div className="coach-card tone-hint">
                          <div className="coach-card-label">
                            <Lightbulb size={13} />
                            {t(UI_TEXT.hintBtn, lang)}
                          </div>
                          <p>
                            {demoHintLevel < 3
                              ? t(demoStep.hint1, lang)
                              : t(demoStep.hint3, lang)}
                          </p>
                        </div>
                      )}
                    </>
                  )}
                </div>

                <div className="panel-footer">
                  {demoPreset === 'fork' && (
                    <div className="btn-row">
                      <button
                        className="btn"
                        disabled={demoDone || demoHintLevel >= 3}
                        onClick={() =>
                          setDemoHintLevel((h) => (h < 3 ? ((h + 1) as 1 | 2 | 3) : 3))
                        }
                      >
                        <Lightbulb size={14} />
                        {demoHintLevel < 2
                          ? t(UI_TEXT.hintBtn, lang)
                          : t(UI_TEXT.showMoveBtn, lang)}
                      </button>
                      <button
                        className="btn btn-ghost"
                        onClick={() => switchDemoPreset('fork')}
                      >
                        <RotateCcw size={14} />
                        {t(UI_TEXT.retryBtn, lang)}
                      </button>
                    </div>
                  )}
                  <button className="btn btn-primary" onClick={() => enterMode('learn')}>
                    {t(UI_TEXT.exitDemo, lang)}
                  </button>
                </div>
              </>
            )}
          </aside>
        )}
      </main>

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}
