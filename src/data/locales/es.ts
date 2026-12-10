import type { LessonLocaleCopy } from './de';

export const LESSONS_ES: Record<string, LessonLocaleCopy> = {
  'meet-king': {
    title: 'El tablero y tu Rey',
    subtitle: 'La pieza más alta — coronada con una cruz de cristal',
    intro: 'Un tablero tiene 64 casillas. Recuerda la regla de oro: siempre hay una casilla clara en tu esquina inferior derecha. Juegas con cristal blanco y mueves primero. Tu Rey lleva una cruz y avanza 1 casilla en cualquier dirección.',
    completionSummary: 'Ya reconoces al Rey por su cruz y su paso de una casilla. ¡Siguiente: el Peón!',
    steps: [
      {
        prompt: 'Toca tu Rey blanco (la pieza alta con cruz) y avanza 1 casilla hacia adelante.',
        hint1: 'Busca la pieza blanca más alta en la primera fila. Tócala para ver adónde puede moverse.',
        hint3: 'Toca tu Rey en e1 y muévelo una casilla hacia adelante a e2.',
        wrongMoveFeedback: 'Ese paso lateral es legal, pero intenta dar un paso hacia adelante rumbo al centro.',
        successFeedback: '¡Genial! Acabas de hacer tu primera jugada de ajedrez. El objetivo es proteger a tu Rey y atrapar al del rival.',
      },
    ],
  },
  'pawn-step': {
    title: 'El primer paso del Peón',
    subtitle: 'Cabeza redonda · 1 o 2 casillas desde el inicio',
    intro: 'El Peón es la pieza más pequeña, con cabeza redonda. Solo avanza 1 casilla hacia adelante, ¡excepto en su primer movimiento, cuando puede dar un salto de 2 casillas!',
    completionSummary: 'Los peones avanzan de frente y pueden saltar dos casillas al empezar. ¡Ahora viene su regla sorpresa de captura!',
    steps: [
      {
        prompt: 'Usa el impulso inicial del peón frente a tu Rey: ¡avánzalo 2 casillas directo al centro!',
        hint1: 'Toca la pieza pequeña con cabeza redonda frente a tu Rey. Verás dos anillos dorados delante.',
        hint3: 'Mueve el peón de e2 directamente a e4: ¡la jugada inicial más icónica del ajedrez!',
        wrongMoveFeedback: 'Una casilla también es válida, ¡pero prueba el salto doble hasta la casilla resaltada e4!',
        successFeedback: '¡Exacto! Acabas de jugar el clásico e4, dominando el centro desde el primer segundo.',
      },
    ],
  },
  'pawn-capture': {
    title: 'El secreto del Peón: captura en diagonal',
    subtitle: 'Avanza recto, pero captura una casilla en diagonal',
    intro: 'Esta regla sorprende a todos al empezar: un peón NO puede capturar una pieza justo delante de él (lo bloquea). En su lugar, ¡captura 1 casilla en diagonal hacia adelante!',
    completionSummary: 'Ya dominas todos los secretos del peón. ¡Turno de la artillería pesada: la Torre!',
    steps: [
      {
        prompt: 'El peón negro de enfrente bloquea tu camino. ¡Captura en diagonal al otro peón negro!',
        hint1: 'Toca tu peón central: la pieza que puedes capturar brillará con un anillo coral.',
        hint3: 'Captura el peón negro en d5 en diagonal desde e4.',
        wrongMoveFeedback: 'Deja quieto a tu Rey: selecciona tu peón en e4 y captura en diagonal.',
        successFeedback: '¡Bingo! El peón camina recto y ataca en diagonal — ¡y tu captura ya está en la bandeja lateral!',
      },
    ],
  },
  'rook-route': {
    title: 'Las líneas rectas de la Torre',
    subtitle: 'Torre de cristal · se desliza en línea recta si el camino está libre',
    intro: 'La Torre tiene almenas en la parte superior. Se mueve en línea recta — adelante, atrás, izquierda o derecha — tantas casillas como haya libres, pero no puede saltar piezas.',
    completionSummary: 'Las Torres aman las columnas abiertas. ¡Siguiente: el elegante Alfil!',
    steps: [
      {
        prompt: 'Tu propio peón bloquea a la Torre hacia arriba. ¡Desliza la Torre a la derecha hasta la columna d, justo debajo del peón negro en d7!',
        hint1: 'El peón negro está en la columna d. ¿Qué casilla de la fila inferior queda justo debajo?',
        hint3: 'Mueve la Torre de a1 a d1 para abrir un disparo limpio.',
        wrongMoveFeedback: 'Desliza la Torre exactamente a d1, alineada debajo del peón negro en d7.',
        successFeedback: '¡Gran maniobra! La vía está libre: ¡cruza el tablero y captura ese peón!',
      },
      {
        prompt: '¡Sube por toda la columna y captura al peón negro en d7!',
        hint1: 'Toca tu Torre en d1: llega hasta el peón negro en d7.',
        hint3: 'Desliza tu Torre de d1 a d7 para capturar el peón.',
        wrongMoveFeedback: 'Tu Torre ya apunta directo a d7 — ¡captúralo ahora!',
        successFeedback: '¡Brillante! Rodeaste el obstáculo y te llevaste el objetivo.',
      },
    ],
  },
  'bishop-diagonal': {
    title: 'Las diagonales del Alfil',
    subtitle: 'Mitra afilada · se desliza en diagonal siempre por el mismo color',
    intro: 'El Alfil recorre diagonales libres a cualquier distancia. Dato curioso: ¡un Alfil que empieza en casilla clara se quedará en casillas claras toda la partida!',
    completionSummary: 'Las Torres dominan líneas rectas y los Alfiles las diagonales. ¡Ahora llega la estrella: el Caballo!',
    steps: [
      {
        prompt: 'Tu Alfil blanco en b1 ve al Caballo negro al otro lado de la diagonal. ¡Captúralo de un solo golpe!',
        hint1: 'Sigue la larga diagonal clara desde b1 hacia arriba y a la derecha.',
        hint3: 'Desliza tu Alfil de b1 a g6 y captura el Caballo negro.',
        wrongMoveFeedback: 'Tu Alfil llega hasta el Caballo negro en g6 en una sola jugada — ¡pruébalo!',
        successFeedback: '¡Disparo de francotirador! Los Alfiles dominan las diagonales largas.',
      },
    ],
  },
  'knight-jump': {
    title: 'El salto en “L” del Caballo de cristal',
    subtitle: '¡La única pieza capaz de saltar sobre otras piezas!',
    intro: 'El Caballo salta en forma de “L”: 2 casillas en una dirección y 1 hacia un lado. Es la ÚNICA pieza que salta sobre piezas propias o rivales, y en cada salto cambia el color de casilla.',
    completionSummary: 'Ya dominas la pieza más astuta del tablero. ¡Siguiente: la más poderosa, la Dama!',
    steps: [
      {
        prompt: 'Tu Caballo en d2 está rodeado de peones, ¡pero no le importa! Salta sobre ellos a e4 para acercarte a la Torre negra.',
        hint1: 'Toca tu Caballo de cristal en d2 y mira cómo salta por encima de los peones.',
        hint3: 'Salta con el Caballo de d2 a e4 (2 arriba y 1 a la derecha).',
        wrongMoveFeedback: '¡Buen salto! Intenta aterrizar justo en la casilla resaltada e4.',
        successFeedback: '¿Viste con qué elegancia saltó sobre los peones? ¡Esa es la magia del Caballo!',
      },
    ],
  },
  'queen-power': {
    title: 'La Dama — poder real',
    subtitle: 'Corona de cristal · combina el poder de la Torre y el Alfil',
    intro: 'La Dama es la pieza más fuerte del ajedrez. Se mueve tanto en línea recta (como la Torre) como en diagonal (como el Alfil) por todo el tablero. ¡Cuídala bien!',
    completionSummary: '¡Fase 1 completada! Conoces las 6 piezas. ¡Turno de la Fase 2: Jaque y Jaque Mate!',
    steps: [
      {
        prompt: 'La Torre negra en h7 está indefensa. ¡Captúrala con tu Dama en un solo barrido diagonal!',
        hint1: 'Tu Dama está en b1 — tócala y sigue la diagonal larga hasta h7.',
        hint3: 'Mueve tu Dama de b1 a h7 y captura la Torre negra.',
        wrongMoveFeedback: 'Tu Dama alcanza la Torre negra en h7 en una sola jugada — ¡captúrala ya!',
        successFeedback: '¡Impecable! Ya conoces las 6 piezas del ajedrez. ¡Ahora aprende cómo ganar!',
      },
    ],
  },
  'escape-check': {
    title: '¡Jaque! Salva a tu Rey',
    subtitle: 'Cuando atacan a tu Rey, debes responder de inmediato',
    intro: 'Cuando una pieza enemiga ataca a tu Rey, es “Jaque” (su casilla brilla en rojo). Nunca puedes ignorarlo: debes mover al Rey a salvo, bloquear el ataque o capturar al atacante.',
    completionSummary: 'Cuando un Rey en jaque NO tiene escapatoria, es JAQUE MATE y ganas la partida. ¡Vamos por tu primer mate!',
    steps: [
      {
        prompt: '¡La Torre negra en a1 da JAQUE a tu Rey por toda la primera fila! Mueve tu Rey a una casilla segura.',
        hint1: 'Toda la primera fila está bajo fuego, así que moverse de lado no sirve. ¿Adónde ir?',
        hint3: 'Da un paso hacia arriba a la segunda fila (d2, e2 o f2), fuera de la línea de la Torre.',
        wrongMoveFeedback: 'Tu Rey debe salir de la primera fila. ¡Da un paso hacia arriba a la fila 2!',
        successFeedback: '¡A salvo! Recuerda las 3 salidas del jaque: Mover · Bloquear · Capturar.',
      },
    ],
  },
  'first-checkmate': {
    title: '¡Tu primer Jaque Mate en 1!',
    subtitle: 'Rey y Dama trabajando en equipo',
    intro: 'El Rey negro está acorralado en h8. Tu Rey blanco en f6 le corta la fuga Y protege la casilla g7. ¡Coloca tu Dama justo frente a él para dar jaque mate!',
    completionSummary: '¡Acabas de dar tu primer jaque mate real! Siguiente: cómo evitar regalar tablas por Ahogado.',
    steps: [
      {
        prompt: '¡Da JAQUE MATE en una jugada! Coloca tu Dama donde tu propio Rey la proteja.',
        hint1: 'Si tu Dama va a g7, el Rey negro no puede capturarla porque tu Rey en f6 defiende g7.',
        hint3: 'Mueve tu Dama de g5 a g7: ¡el clásico mate protegido!',
        wrongMoveFeedback: 'Aún no es mate — lleva tu Dama directo a g7 donde tu Rey la respalda.',
        successFeedback: '¡¡JAQUE MATE!! ¡Felicidades por tu primer mate! El Rey negro no tiene salida.',
      },
    ],
  },
  'avoid-stalemate': {
    title: '¡Cuidado: la trampa del Ahogado!',
    subtitle: 'Sin jaque + sin jugadas legales = tablas en lugar de victoria',
    intro: 'Si mueves tu Dama a f7, el Rey negro en h8 NO estará en jaque pero no tendrá jugadas legales: ¡eso es AHOGADO (empate)! En cambio, da JAQUE MATE real en la octava fila.',
    completionSummary: '¡Fase 2 superada! Ya dominas las reglas del ajedrez. ¡Ahora viene lo mejor: táctica y trucos!',
    steps: [
      {
        prompt: '¡Evita el ahogado (f7)! Encuentra la jugada de Dama que da JAQUE MATE inmediato.',
        hint1: 'El mate SIEMPRE debe dar jaque. ¿Desde qué casilla de la última fila ataca la Dama a h8?',
        hint3: 'Sube tu Dama recto de e6 a e8: ¡jaque mate limpio en la última fila!',
        wrongMoveFeedback: '¡Cuidado! Necesitas dar JAQUE en la 8.ª fila para que el Rey no escape. ¡Prueba e8!',
        successFeedback: '¡Bravo! Distinguir Mate de Ahogado salva a los principiantes de perder victorias seguras.',
      },
    ],
  },
  'safe-capture': {
    title: 'Secreto #1: Detecta la pieza indefensa',
    subtitle: 'Antes de capturar, comprueba siempre quién defiende esa casilla',
    intro: 'El hábito #1 de los buenos jugadores: antes de comer una pieza, pregúntate “¿Está defendida?”. Tu Dama ve dos blancos: el Caballo negro en d5 (¡defendido por el peón de e6!) y el Alfil en a5 (¡totalmente solo!).',
    completionSummary: 'Preguntarte siempre quién protege cada pieza duplica tu nivel al instante. ¡Siguiente: la táctica más famosa!',
    steps: [
      {
        prompt: '¡Elige la captura segura! No entregues tu valiosa Dama por un Caballo defendido.',
        hint1: 'El peón negro en e6 defiende d5 en diagonal: es una trampa. ¿Qué pieza enemiga está sola?',
        hint3: '¡Captura el Alfil negro indefenso en a5 con tu Dama (d2 → a5)!',
        wrongMoveFeedback: '¡Cuidado! En d5 el peón de e6 recaptura tu Dama. Toma el Alfil gratis en a5.',
        successFeedback: '¡Buen ojo! Un Alfil gratis y tu Dama sigue completamente a salvo.',
      },
    ],
  },
  'knight-fork': {
    title: '¡La Horquilla Real con el Caballo!',
    subtitle: 'Ataca dos objetivos a la vez — tu rival solo podrá salvar uno',
    intro: 'La “horquilla” (doble ataque) es la táctica favorita del ajedrez. Tu Caballo de cristal en d5 puede saltar a una casilla que da JAQUE al Rey negro y ataca la Torre negra AL MISMO TIEMPO.',
    completionSummary: '¡Dominas la horquilla! Ahora aprende a empezar cualquier partida sin memorizar aperturas.',
    steps: [
      {
        prompt: '¡Encuentra el salto donde tu Caballo ataca al Rey (e8) y a la Torre (a8) a la vez!',
        hint1: '¿Qué casilla está a un salto en “L” tanto de e8 como de a8 al mismo tiempo?',
        hint3: '¡Salta con el Caballo de d5 a c7: JAQUE al Rey y ataque a la Torre!',
        wrongMoveFeedback: 'Busca la casilla que amenaza a AMBAS piezas negras a la vez (pista: c7).',
        successFeedback: '¡BRILLANTE! ¡Horquilla real! El Rey negro tuvo que huir a d7: ¡ahora reclama la Torre!',
      },
      {
        prompt: 'El Rey escapó dejando la Torre atrás. ¡Captúrala con tu Caballo!',
        hint1: 'Toca tu Caballo en c7 y captura la Torre negra en la esquina a8.',
        hint3: '¡Salta de c7 a a8 para llevarte la Torre!',
        wrongMoveFeedback: '¡Captura la Torre negra en a8 ahora mismo, te la ganaste!',
        successFeedback: '¡Espectacular! Acabas de ejecutar una auténtica combinación de dos jugadas.',
      },
    ],
  },
  'opening-principles': {
    title: '3 reglas de oro para abrir cualquier partida',
    subtitle: 'Sin memorizar aperturas — pura lógica de ajedrez',
    intro: '¡Aquí tienes el set completo de 32 piezas de cristal! No necesitas memorizar aperturas. Sigue 3 reglas de oro: 1) Domina el centro con un peón. 2) Saca Caballos y Alfiles. 3) Protege a tu Rey.',
    completionSummary: 'Ya sabes empezar cualquier partida con confianza. ¡Siguiente: una jugada especial llamada Enroque!',
    steps: [
      {
        prompt: 'Regla #1 — ¡El Centro! Avanza 2 casillas uno de tus peones centrales (e2 o d2).',
        hint1: 'Tus peones centrales están justo delante de tu Rey (e2) y tu Dama (d2).',
        hint3: 'Juega e2 → e4 (o d2 → d4): dominas el centro y abres paso a tu Alfil y tu Dama.',
        wrongMoveFeedback: 'Es legal, pero para un gran inicio domina el centro ya mismo con e2→e4 o d2→d4.',
        successFeedback: '¡Estupendo! Las negras respondieron e5. Ahora Regla #2: ¡saca un Caballo!',
      },
      {
        prompt: 'Regla #2 — ¡Desarrollo! Salta con uno de tus Caballos de cristal hacia el centro (g1→f3 o b1→c3).',
        hint1: 'Tus Caballos están junto a tus Torres en la primera fila (b1 y g1).',
        hint3: '¡Salta g1 → f3! Desarrollas una pieza y atacas enseguida al peón negro en e5.',
        wrongMoveFeedback: 'Saca un Caballo (g1→f3 o b1→c3): ¡los Caballos adoran el centro desde el inicio!',
        successFeedback: '¡Genial! Ya dominas el inicio. ¡Solo quedan 4 lecciones finales de jugadas especiales y táctica!',
      },
    ],
  },
  'castling': {
    title: 'Enroque — protege a tu Rey en un paso',
    subtitle: 'La única jugada donde se mueven dos piezas a la vez',
    intro: 'Cuando el camino entre tu Rey (e1) y tu Torre (h1) está vacío y ninguno se ha movido aún, puedes ENROCAR: mueve tu Rey 2 casillas a la derecha (g1) y tu Torre saltará automáticamente a f1.',
    completionSummary: '¡El enroque ya no tendrá secretos para ti! Siguiente: el momento más emocionante — la Coronación.',
    steps: [
      {
        prompt: '¡Toca tu Rey (e1) y muévelo 2 casillas a la derecha (g1) para hacer el enroque corto!',
        hint1: 'Las casillas entre tu Rey (e1) y la Torre derecha (h1) están libres. Toca el Rey y mira g1.',
        hint3: 'Mueve tu Rey de e1 a g1: ¡la Torre de h1 saltará sola a f1!',
        wrongMoveFeedback: 'Intenta enrocar: toca tu Rey en e1 y luego dos casillas a la derecha en g1.',
        successFeedback: '¡Magia! Acabas de enrocar: Rey protegido tras sus peones y Torre lista para entrar en juego.',
      },
    ],
  },
  'pawn-promotion': {
    title: '¡Coronación del Peón en Dama!',
    subtitle: 'Llega al otro extremo del tablero y estrena una Dama de cristal',
    intro: 'Todo humilde peón lleva una corona escondida: al llegar a la 8.ª fila se transforma al instante en una nueva Dama de cristal — ¡y aquí da JAQUE MATE inmediato!',
    completionSummary: '¡Coronación dominada! Siguiente: la segunda táctica más esencial después de la horquilla — la Clavada.',
    steps: [
      {
        prompt: '¡Empuja tu peón blanco a la última fila (b7 → b8) para coronar Dama y dar JAQUE MATE!',
        hint1: 'Tu peón en b7 está a un solo paso de la 8.ª fila. ¡Avánzalo!',
        hint3: 'Mueve tu peón de b7 a b8: ¡se convierte en Dama y da mate en la 8.ª fila!',
        wrongMoveFeedback: 'Deja quieto a tu Rey: empuja tu peón de b7 a b8 para coronar y dar mate.',
        successFeedback: '¡GUAU! ¡Coronación en Dama + JAQUE MATE en un solo movimiento! Nunca subestimes a un peón.',
      },
    ],
  },
  'the-pin': {
    title: 'La Clavada — inmoviliza al rival',
    subtitle: 'Una pieza delante de su Rey queda legalmente congelada',
    intro: 'Una “Clavada” ocurre cuando tu Alfil, Torre o Dama ataca una pieza rival que tiene a su Rey justo detrás. Esa pieza queda paralizada: ¡no puede moverse porque dejaría a su Rey en jaque!',
    completionSummary: 'Clavadas + Horquillas son tus superpoderes tácticos. ¡Última lección: cómo destruir el famoso Mate Pastor!',
    steps: [
      {
        prompt: '¡Desliza tu Alfil blanco (f1) a la diagonal de la Torre negra (e6) y el Rey (g8) para clavar la Torre!',
        hint1: 'La Torre negra (e6) y el Rey (g8) están en la misma diagonal clara. ¿Qué casilla alcanza tu Alfil de f1?',
        hint3: '¡Alfil f1 → c4 clava a la Torre negra en e6 directo contra su Rey en g8!',
        wrongMoveFeedback: 'Busca c4: desde ahí tu Alfil alinea tanto a la Torre (e6) como al Rey (g8).',
        successFeedback: '¡Clavada de manual! La Torre no pudo moverse, el Rey huyó — ¡ahora captura la Torre gratis!',
      },
      {
        prompt: '¡Captura la Torre negra en e6 con tu Alfil!',
        hint1: 'Toca tu Alfil en c4 y captura la Torre por la diagonal en e6.',
        hint3: '¡Alfil c4 → e6 gana la Torre sin perder nada!',
        wrongMoveFeedback: '¡Toma la Torre negra indefensa en e6 ahora mismo!',
        successFeedback: '¡Brillante! La clavada te dio una Torre entera — ¡ya luce en tu bandeja izquierda de cristal!',
      },
    ],
  },
  'scholars-mate-defense': {
    title: 'Defiéndete del Mate Pastor',
    subtitle: 'La trampa de 4 jugadas más famosa — y el movimiento tranquilo que la arruina',
    intro: '¡Alerta! Las negras sacaron rápido su Dama (h4) y su Alfil (c5) apuntando a tu casilla más débil f2 junto al Rey. Si lo ignoras, ¡D×f2# es mate! Detén todo el ataque con un solo movimiento calmado de peón.',
    completionSummary: '¡Completaste las 17 lecciones de DREAMHALL Chess! Dominas todas las piezas, enroque, coronación, jaque, mate, ahogado, horquillas, clavadas y defensa contra el Mate Pastor. ¡A jugar!',
    steps: [
      {
        prompt: '¡La Dama negra en h4 amenaza mate en f2! Bloquea el ataque y espanta a la Dama con g2 → g3.',
        hint1: 'Mira tu peón de g2 junto a f2: avanzar 1 casilla corta la amenaza sobre f2 y ataca a la Dama negra.',
        hint3: '¡Empuja g2 → g3! El mate queda bloqueado, e4 está defendido por Cc3 y la Dama debe retirarse.',
        wrongMoveFeedback: '¡Cuidado! Todavía te amenazan mate en f2. Bloquea y ahuyenta a la Dama con g2 → g3.',
        successFeedback: '¡¡FELICIDADES!! ¡Completaste TODAS las 17 lecciones de DREAMHALL Chess! ¡Hora de “Jugar contra IA”!',
      },
    ],
  },
};
