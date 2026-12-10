import type { LessonLocaleCopy } from './de';

export const LESSONS_FR: Record<string, LessonLocaleCopy> = {
  'meet-king': {
    title: 'L’échiquier et ton Roi',
    subtitle: 'La pièce la plus haute — couronnée d’une croix en cristal',
    intro: 'Un échiquier compte 64 cases. Retiens la règle d’or : une case claire se trouve toujours en bas à droite. Tu joues les blancs givrés et commences toujours. Ton Roi porte une croix et avance d’une case dans n’importe quelle direction.',
    completionSummary: 'Tu reconnais maintenant le Roi à sa croix et son pas d’une case. À suivre : le Pion !',
    steps: [
      {
        prompt: 'Clique sur ton Roi blanc (la grande pièce avec une croix) et avance d’une case vers l’avant.',
        hint1: 'Cherche la pièce blanche la plus haute sur la première rangée. Clique dessus pour voir les coups possibles.',
        hint3: 'Clique sur ton Roi en e1 et avance-le d’une case en e2.',
        wrongMoveFeedback: 'Ce pas de côté est légal, mais essaie d’avancer droit vers le centre !',
        successFeedback: 'Bravo ! Tu viens de jouer ton premier coup. Le but aux échecs est de protéger ton Roi et de piéger celui de l’adversaire.',
      },
    ],
  },
  'pawn-step': {
    title: 'Le premier pas du Pion',
    subtitle: 'Tête ronde · 1 ou 2 cases au tout premier coup',
    intro: 'Le Pion est la plus petite pièce, à tête ronde. Il avance toujours d’une case tout droit — sauf lors de son tout premier coup, où il peut bondir de 2 cases en avant !',
    completionSummary: 'Les pions avancent droit devant et peuvent sauter de deux cases au départ. Prochaine étape : leur capture surprenante !',
    steps: [
      {
        prompt: 'Utilise l’élan de départ du pion devant ton Roi : avance-le de 2 cases droit au centre !',
        hint1: 'Clique sur la petite pièce à tête ronde devant ton Roi. Deux anneaux dorés apparaissent devant elle.',
        hint3: 'Avance le pion de e2 directement en e4 — le coup d’ouverture le plus célèbre des échecs !',
        wrongMoveFeedback: 'Une case est légale aussi, mais essaie le double pas jusqu’à la case dorée e4 !',
        successFeedback: 'Parfait ! Tu viens de jouer le grand classique e4 pour prendre le centre.',
      },
    ],
  },
  'pawn-capture': {
    title: 'Le secret du Pion : prise en diagonale',
    subtitle: 'Marche tout droit, mais capture en diagonale',
    intro: 'Voici la règle qui surprend tous les débutants : un pion NE peut PAS prendre une pièce juste devant lui (elle le bloque). À la place, il capture d’une case en diagonale vers l’avant !',
    completionSummary: 'Tu connais tous les secrets du pion. Place à l’artillerie lourde : la Tour !',
    steps: [
      {
        prompt: 'Le pion noir devant toi bloque le passage. Capture l’autre pion noir en diagonale !',
        hint1: 'Clique sur ton pion au centre : la pièce prenable s’entoure d’un anneau corail.',
        hint3: 'Capture le pion noir en d5 en diagonale depuis e4.',
        wrongMoveFeedback: 'Laisse ton Roi tranquille — sélectionne ton pion en e4 et prends en diagonale.',
        successFeedback: 'Exactement ! Le pion marche droit et frappe en diagonale — et ta prise arrive sur ton plateau latéral !',
      },
    ],
  },
  'rook-route': {
    title: 'Les lignes droites de la Tour',
    subtitle: 'Tour en cristal · glisse en ligne droite tant que la voie est libre',
    intro: 'La Tour ressemble à un donjon crénelé. Elle glisse en ligne droite — avant, arrière, gauche ou droite — sur autant de cases libres qu’elle veut, mais ne saute jamais au-dessus des pièces.',
    completionSummary: 'Les Tours adorent les colonnes ouvertes. Place ensuite au Fou !',
    steps: [
      {
        prompt: 'Ton propre pion bloque la Tour vers le haut. Glisse la Tour à droite sur la colonne d, juste sous le pion noir en d7 !',
        hint1: 'Le pion noir est sur la colonne d. Quelle case de la première rangée s’aligne juste dessous ?',
        hint3: 'Glisse la Tour de a1 en d1 pour ouvrir une ligne de tir directe !',
        wrongMoveFeedback: 'Place ta Tour exactement en d1, droit sous le pion noir en d7.',
        successFeedback: 'Belle mise en place ! La colonne est libre : traverse l’échiquier et prends ce pion !',
      },
      {
        prompt: 'Remonte toute la colonne et capture le pion noir en d7 !',
        hint1: 'Clique sur ta Tour en d1 : elle atteint directement le pion en d7.',
        hint3: 'Glisse ta Tour de d1 en d7 pour capturer le pion.',
        wrongMoveFeedback: 'Ta Tour vise déjà d7 — capture le pion tout de suite !',
        successFeedback: 'Superbe ! Tu as contourné l’obstacle et remporté la cible.',
      },
    ],
  },
  'bishop-diagonal': {
    title: 'Les diagonales du Fou',
    subtitle: 'Mitre effilée · glisse en diagonale sur une seule couleur de cases',
    intro: 'Le Fou parcourt les diagonales libres sur toute la longueur. Petit secret : un Fou qui commence sur case claire restera sur cases claires toute la partie !',
    completionSummary: 'Aux Tours les lignes droites, aux Fous les diagonales. Voici maintenant la star du coffret : le Cavalier !',
    steps: [
      {
        prompt: 'Ton Fou blanc en b1 vise le Cavalier noir à l’autre bout de la diagonale. Capture-le d’un seul trait !',
        hint1: 'Suis la grande diagonale claire depuis b1 vers le haut à droite.',
        hint3: 'Glisse ton Fou de b1 en g6 et capture le Cavalier noir.',
        wrongMoveFeedback: 'Ton Fou atteint le Cavalier noir en g6 en un seul coup — essaie !',
        successFeedback: 'Tir de précision d’un bout à l’autre ! Les Fous règnent sur les grandes diagonales.',
      },
    ],
  },
  'knight-jump': {
    title: 'Le bond en « L » du Cavalier en cristal',
    subtitle: 'La seule pièce capable de sauter par-dessus les autres !',
    intro: 'Le Cavalier bondit en forme de « L » : 2 cases dans une direction, puis 1 sur le côté. C’est la SEULE pièce qui saute au-dessus des autres, et il change de couleur de case à chaque bond.',
    completionSummary: 'Tu maîtrises la pièce la plus rusée. À suivre : la plus puissante — la Dame !',
    steps: [
      {
        prompt: 'Ton Cavalier en d2 est encerclé par tes pions — aucun problème ! Saute par-dessus en e4 vers la Tour noire.',
        hint1: 'Clique sur ton Cavalier en cristal en d2 pour voir comment il enjambe les pions.',
        hint3: 'Saute avec le Cavalier de d2 en e4 (2 en haut, 1 à droite).',
        wrongMoveFeedback: 'Joli bond ! Essaie d’atterrir exactement sur la case surlignée e4.',
        successFeedback: 'Tu as vu avec quelle grâce il a franchi les pions ? C’est toute la magie du Cavalier !',
      },
    ],
  },
  'queen-power': {
    title: 'La Dame — puissance royale',
    subtitle: 'Couronne de cristal · réunit la force de la Tour et du Fou',
    intro: 'La Dame est la pièce la plus forte aux échecs. Elle glisse aussi bien en ligne droite (comme une Tour) qu’en diagonale (comme un Fou) sur tout l’échiquier. Protège-la bien !',
    completionSummary: 'Étape 1 terminée ! Tu connais les 6 pièces. Place à l’Étape 2 : Échec et Mat !',
    steps: [
      {
        prompt: 'La Tour noire en h7 est sans défense. Capture-la avec ta Dame d’un seul coup en diagonale !',
        hint1: 'Ta Dame est en b1 — clique dessus et suis la grande diagonale jusqu’en h7.',
        hint3: 'Glisse ta Dame de b1 en h7 pour capturer la Tour noire.',
        wrongMoveFeedback: 'Ta Dame atteint la Tour noire en h7 en un seul coup — prends-la maintenant !',
        successFeedback: 'Sans faute ! Tu connais désormais les 6 pièces. Place à l’art de gagner !',
      },
    ],
  },
  'escape-check': {
    title: 'Échec ! Sauve ton Roi',
    subtitle: 'Quand ton Roi est attaqué, tu dois réagir immédiatement',
    intro: 'Quand une pièce adverse attaque ton Roi, c’est « Échec » (sa case s’illumine en rouge). Impossible de l’ignorer : déplace le Roi en sécurité, bloque l’attaque ou capture l’attaquant.',
    completionSummary: 'Quand un Roi en échec n’a PLUS aucune issue, c’est ÉCHEC ET MAT ! Allons jouer ton premier mat.',
    steps: [
      {
        prompt: 'La Tour noire en a1 fait ÉCHEC à ton Roi sur toute la première rangée ! Mets ton Roi à l’abri.',
        hint1: 'Toute la première rangée est menacée, donc un pas de côté ne suffit pas. Où aller ?',
        hint3: 'Monte ton Roi sur la deuxième rangée (d2, e2 ou f2), hors de portée de la Tour.',
        wrongMoveFeedback: 'Ton Roi doit quitter la première rangée. Avance sur la 2e rangée !',
        successFeedback: 'En sécurité ! Retiens les 3 parades contre l’échec : Bouger · Bloquer · Capturer.',
      },
    ],
  },
  'first-checkmate': {
    title: 'Ton premier Échec et Mat en 1 coup !',
    subtitle: 'Roi et Dame jouent en équipe',
    intro: 'Le Roi noir est coincé dans le coin en h8. Ton Roi blanc en f6 lui coupe la fuite ET protège la case g7 ! Pose ta Dame juste devant lui pour faire mat.',
    completionSummary: 'Tu viens de réussir ton premier vrai mat ! Prochaine étape : éviter le piège du Pat (match nul).',
    steps: [
      {
        prompt: 'Fais ÉCHEC ET MAT en un coup ! Place ta Dame là où ton propre Roi la protège.',
        hint1: 'Si ta Dame va en g7, le Roi noir ne peut pas la prendre car ton Roi en f6 défend g7 !',
        hint3: 'Glisse ta Dame de g5 en g7 — le mat protégé classique !',
        wrongMoveFeedback: 'Pas encore mat — déplace ta Dame directement en g7 sous la protection de ton Roi !',
        successFeedback: 'ÉCHEC ET MAT !! Félicitations pour ton premier mat ! Le Roi noir n’a plus aucune issue.',
      },
    ],
  },
  'avoid-stalemate': {
    title: 'Attention : le piège du Pat !',
    subtitle: 'Pas d’échec + aucun coup légal = match nul au lieu de la victoire',
    intro: 'Ici, jouer ta Dame en f7 laisse le Roi noir en h8 SANS échec mais sans aucun coup légal — c’est PAT (nul) ! Donne plutôt un vrai ÉCHEC ET MAT sur la 8e rangée.',
    completionSummary: 'Étape 2 réussie ! Tu maîtrises toutes les règles. Place au plus amusant : tactique & secrets !',
    steps: [
      {
        prompt: 'Évite le piège du pat (f7) ! Trouve le coup de Dame qui donne immédiatement ÉCHEC ET MAT.',
        hint1: 'Un mat DOIT faire échec ! De quelle case de la dernière rangée la Dame attaque-t-elle h8 ?',
        hint3: 'Monte ta Dame tout droit de e6 en e8 — mat net sur la dernière rangée !',
        wrongMoveFeedback: 'Prudence ! Il faut faire ÉCHEC sur la 8e rangée pour empêcher toute fuite. Essaie e8 !',
        successFeedback: 'Bravo ! Distinguer mat et pat sauve des dizaines de parties gagnées aux débutants.',
      },
    ],
  },
  'safe-capture': {
    title: 'Secret n°1 : Repère la pièce sans défense',
    subtitle: 'Vérifie toujours si la pièce adverse a un garde du corps',
    intro: 'Le réflexe n°1 des bons joueurs : avant de capturer, demande-toi « Est-elle défendue ? ». Ta Dame voit deux cibles : le Cavalier noir en d5 (gardé par le pion e6 !) et le Fou en a5 (totalement seul !).',
    completionSummary: 'Vérifier qui protège chaque case double ton niveau d’un coup. À suivre : la tactique la plus célèbre !',
    steps: [
      {
        prompt: 'Choisis la capture sûre ! Ne sacrifie pas ta précieuse Dame pour un Cavalier défendu.',
        hint1: 'Le pion noir en e6 surveille d5 en diagonale : c’est un piège. Quelle pièce noire est toute seule ?',
        hint3: 'Capture le Fou noir sans défense en a5 avec ta Dame (d2 → a5) !',
        wrongMoveFeedback: 'Attention ! En d5 le pion e6 reprend ta Dame ! Prends plutôt le Fou gratuit en a5.',
        successFeedback: 'Bien vu ! Un Fou gratuit et ta Dame reste parfaitement en sécurité.',
      },
    ],
  },
  'knight-fork': {
    title: 'La Fourchette Royale du Cavalier !',
    subtitle: 'Attaque deux cibles à la fois — l’adversaire ne peut en sauver qu’une',
    intro: 'La « Fourchette » est la tactique préférée des joueurs. Ton Cavalier en cristal en d5 peut bondir sur une case qui fait ÉCHEC au Roi noir ET attaque la Tour noire en même temps !',
    completionSummary: 'Tu maîtrises la fourchette ! Voyons maintenant comment bien débuter chaque partie sans rien apprendre par cœur.',
    steps: [
      {
        prompt: 'Trouve le bond où ton Cavalier attaque le Roi (e8) et la Tour (a8) simultanément !',
        hint1: 'Quelle case se trouve à un saut en « L » à la fois de e8 et de a8 ?',
        hint3: 'Bondis de d5 en c7 — ÉCHEC au Roi et attaque sur la Tour !',
        wrongMoveFeedback: 'Cherche la case qui frappe LES DEUX pièces noires en même temps (indice : c7) !',
        successFeedback: 'BRILLANT ! Fourchette royale ! Le Roi noir fuit en d7 — empare-toi maintenant de la Tour !',
      },
      {
        prompt: 'Le Roi s’est enfui en abandonnant la Tour. Capture-la avec ton Cavalier !',
        hint1: 'Clique sur ton Cavalier en c7 et prends la Tour noire dans le coin a8.',
        hint3: 'Saute de c7 en a8 pour capturer la Tour !',
        wrongMoveFeedback: 'Prends la Tour noire en a8 tout de suite — tu l’as bien méritée !',
        successFeedback: 'Magnifique ! Tu viens d’exécuter une vraie combinaison en deux coups !',
      },
    ],
  },
  'opening-principles': {
    title: '3 règles d’or pour débuter une partie',
    subtitle: 'Sans rien mémoriser — pure logique d’échecs',
    intro: 'Voici le jeu complet de 32 pièces en cristal ! Pas besoin d’apprendre d’ouvertures par cœur. Suis 3 règles d’or : 1) Prends le centre avec un pion. 2) Sors Cavaliers & Fous. 3) Mets ton Roi à l’abri.',
    completionSummary: 'Tu sais désormais ouvrir une partie avec assurance. Place à un coup royal spécial : le Roque !',
    steps: [
      {
        prompt: 'Règle n°1 — Le Centre ! Avance de 2 cases un de tes pions centraux (e2 ou d2).',
        hint1: 'Tes pions centraux se trouvent juste devant ton Roi (e2) et ta Dame (d2).',
        hint3: 'Joue e2 → e4 (ou d2 → d4) : tu prends le centre et libères ton Fou et ta Dame !',
        wrongMoveFeedback: 'C’est légal, mais pour un départ solide prends tout de suite le centre avec e2→e4 ou d2→d4 !',
        successFeedback: 'Superbe ! Les Noirs répondent e5. Règle n°2 : développe un Cavalier !',
      },
      {
        prompt: 'Règle n°2 — Développement ! Saute avec un Cavalier en cristal vers le centre (g1→f3 ou b1→c3).',
        hint1: 'Tes Cavaliers sont à côté des Tours sur la première rangée (b1 et g1).',
        hint3: 'Saute g1 → f3 ! Tu développes une pièce tout en attaquant le pion noir en e5 !',
        wrongMoveFeedback: 'Développe un Cavalier (g1→f3 ou b1→c3) — les Cavaliers adorent le centre !',
        successFeedback: 'Parfait ! Tu maîtrises le départ. Plus que 4 leçons finales sur les coups spéciaux et la tactique !',
      },
    ],
  },
  'castling': {
    title: 'Le Roque — abriter ton Roi d’un geste',
    subtitle: 'Le seul coup aux échecs où deux pièces bougent ensemble',
    intro: 'Quand la voie entre ton Roi (e1) et ta Tour (h1) est libre et qu’aucun n’a bougé, tu peux ROQUER : déplace ton Roi de 2 cases à droite en g1, et la Tour passe automatiquement par-dessus en f1 !',
    completionSummary: 'Le roque n’a plus de secret pour toi. Prochaine étape : le moment le plus grisant — la Promotion !',
    steps: [
      {
        prompt: 'Clique sur ton Roi (e1) et déplace-le de 2 cases à droite en g1 pour faire le petit roque !',
        hint1: 'Les cases entre ton Roi (e1) et la Tour droite (h1) sont vides. Clique sur le Roi et vise g1.',
        hint3: 'Déplace ton Roi de e1 en g1 — la Tour h1 sautera automatiquement en f1 !',
        wrongMoveFeedback: 'Essaie le roque : clique sur ton Roi en e1, puis deux cases à droite en g1.',
        successFeedback: 'Magique ! Ton Roi est en sécurité derrière ses pions et ta Tour est prête au combat.',
      },
    ],
  },
  'pawn-promotion': {
    title: 'Promotion du Pion en Dame !',
    subtitle: 'Atteins le bout de l’échiquier pour couronner une nouvelle Dame',
    intro: 'Chaque modeste pion rêve d’une couronne : en atteignant la 8e rangée, il se transforme aussitôt en une nouvelle Dame en cristal — et ici il donne ÉCHEC ET MAT sur-le-champ !',
    completionSummary: 'Promotion maîtrisée ! À suivre : la deuxième tactique reine après la fourchette — le Clouage !',
    steps: [
      {
        prompt: 'Pousse ton pion blanc sur la dernière rangée (b7 → b8) pour le promouvoir en Dame et faire MAT !',
        hint1: 'Ton pion en b7 n’est qu’à un pas de la 8e rangée — avance-le !',
        hint3: 'Joue b7 → b8 : ton pion devient Dame et donne mat sur la 8e rangée !',
        wrongMoveFeedback: 'Laisse ton Roi en place — pousse le pion de b7 en b8 pour la promotion et le mat !',
        successFeedback: 'WAOUH ! Promotion en Dame + ÉCHEC ET MAT en un seul coup ! Ne sous-estime jamais un pion.',
      },
    ],
  },
  'the-pin': {
    title: 'Le Clouage — figer une pièce adverse',
    subtitle: 'Une pièce devant son Roi est légalement immobilisée',
    intro: 'Il y a « Clouage » quand ton Fou, ta Tour ou ta Dame attaque une pièce adverse alignée devant son Roi. Cette pièce est paralysée : bouger exposerait son Roi à un échec, ce qui est interdit !',
    completionSummary: 'Clouages + Fourchettes sont tes super-pouvoirs tactiques. Dernière leçon : contrer le célèbre Mat du berger !',
    steps: [
      {
        prompt: 'Glisse ton Fou blanc (f1) sur la diagonale de la Tour noire (e6) et du Roi (g8) pour clouer la Tour !',
        hint1: 'La Tour noire (e6) et le Roi (g8) sont sur la même diagonale claire. Quelle case rejoint ton Fou f1 ?',
        hint3: 'Fou f1 → c4 cloue la Tour noire en e6 droit devant son Roi en g8 !',
        wrongMoveFeedback: 'Cherche c4 : de là, ton Fou aligne à la fois la Tour (e6) et le Roi (g8) !',
        successFeedback: 'Clouage d’école ! La Tour était figée, le Roi a fui — capture maintenant la Tour gratuite !',
      },
      {
        prompt: 'Capture la Tour noire en e6 avec ton Fou !',
        hint1: 'Clique sur ton Fou en c4 et prends la Tour en diagonale en e6.',
        hint3: 'Fou c4 → e6 remporte la Tour gratuitement !',
        wrongMoveFeedback: 'Prends la Tour noire sans défense en e6 tout de suite !',
        successFeedback: 'Brillant ! Le clouage t’a offert une Tour entière — elle brille déjà sur ton plateau de cristal gauche !',
      },
    ],
  },
  'scholars-mate-defense': {
    title: 'Parer le Mat du berger',
    subtitle: 'Le piège en 4 coups le plus connu — et le coup calme qui le détruit',
    intro: 'Alerte ! Les Noirs ont sorti vite leur Dame (h4) et leur Fou (c5) droit sur ta case la plus faible f2 près du Roi. Si tu l’ignores, D×f2# est mat ! Brise toute l’attaque avec un seul coup calme de pion.',
    completionSummary: 'Toutes les 17 leçons sont terminées ! Tu connais les pièces, le roque, la promotion, échec, mat, pat, fourchettes, clouages et parade du mat du berger. À toi de jouer !',
    steps: [
      {
        prompt: 'La Dame noire en h4 menace mat en f2 ! Bloque l’attaque et chasse la Dame avec g2 → g3 !',
        hint1: 'Regarde ton pion g2 près de f2 : avancer d’une case coupe la menace sur f2 ET attaque la Dame noire !',
        hint3: 'Joue g2 → g3 ! Le mat est bloqué, ton pion e4 est gardé par Cc3 et la Dame doit reculer !',
        wrongMoveFeedback: 'Attention ! Les Noirs menacent toujours mat en f2. Bloque et chasse la Dame avec g2 → g3 !',
        successFeedback: 'FÉLICITATIONS !! Tu as terminé TOUTES les 17 leçons de DREAMHALL Chess ! Direction « Jouer contre l’IA » !',
      },
    ],
  },
};
