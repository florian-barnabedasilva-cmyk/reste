/* ============================================================
   BONNE FÊTE, ÉVELYNE — contenu du magazine
   ------------------------------------------------------------
   C'EST LE SEUL FICHIER À MODIFIER.

   Chaque page (« spread ») = un objet { l: ..., r: ... }
     l = page de GAUCHE   |   r = page de DROITE

   Types pour l (gauche) :
     cover  -> couverture        { t:'cover',  src }
     img    -> photo encadrée     { t:'img',    src, num? }
   Types pour r (droite) :
     intro  -> page de titre      { t:'intro',  kicker, title, sub, body[], sig }
     text   -> strophe du poème   { t:'text',   num, title, body[] }

   👉 Pour remplacer une photo : change le "src".
   👉 Le poème est écrit "d'un fils". Pour "d'une fille",
      modifie la strophe VIII ci-dessous.
   ============================================================ */

const MERE = "Évelyne";

const PAGES = [

  /* ---------- 0 · COUVERTURE + PAGE DE TITRE ---------- */
  {
    l: { t: 'cover', src: 'assets/cover.png' },
    r: {
      t: 'intro',
      kicker: 'Édition spéciale · Fête des Mères',
      title: 'À ma mère',
      sub: 'Évelyne',
      body: [
        "Il y a des femmes dont la force se lit dans le silence, et dont l'amour tient le monde debout.",
        "Voici treize strophes et treize souvenirs — un magazine entier pour une seule héroïne."
      ],
      sig: 'Ton fils, avec tout son amour.'
    }
  },

  /* ---------- I ---------- */
  {
    l: { t: 'img', src: 'assets/m01.jpg', num: 'I' },
    r: {
      t: 'text',
      num: 'Strophe I',
      title: 'Un nom comme une lumière',
      body: [
        "Dans le grand livre du temps où s'écrivent nos vies,",
        "Il est un nom sacré qui chasse mes ennuis.",
        "Un prénom doux et fort qui rime avec lumière,",
        "C'est le tien, Évelyne, ô ma superbe mère."
      ]
    }
  },

  /* ---------- II ---------- */
  {
    l: { t: 'img', src: 'assets/m02.jpg', num: 'II' },
    r: {
      t: 'text',
      num: 'Strophe II',
      title: 'Face aux tempêtes',
      body: [
        "Face aux vents de l'existence et face aux tempêtes,",
        "Jamais je ne t'ai vue baisser un jour la tête.",
        "Tu as ce cœur vaillant des femmes d'exception,",
        "Qui avancent toujours avec dévotion."
      ]
    }
  },

  /* ---------- III ---------- */
  {
    l: { t: 'img', src: 'assets/m03.jpg', num: 'III' },
    r: {
      t: 'text',
      num: 'Strophe III',
      title: "L'âme d'une guerrière",
      body: [
        "Une mère battante, une âme de guerrière,",
        "Qui sait porter le monde et briser les barrières.",
        "Quand la vie est trop lourde et le ciel est trop gris,",
        "Ton courage est l'exemple où mon esprit guérit."
      ]
    }
  },

  /* ---------- IV ---------- */
  {
    l: { t: 'img', src: 'assets/m04.jpg', num: 'IV' },
    r: {
      t: 'text',
      num: 'Strophe IV',
      title: 'Le roc',
      body: [
        "Tu as bravé les doutes, essuyé les orages,",
        "Laissant sur ton chemin des leçons de courage.",
        "Rien ne semble affaiblir ta force intérieure,",
        "Tu es ce roc solide où s'ancre mon bonheur."
      ]
    }
  },

  /* ---------- V ---------- */
  {
    l: { t: 'img', src: 'assets/m05.jpg', num: 'V' },
    r: {
      t: 'text',
      num: 'Strophe V',
      title: 'Mes silences',
      body: [
        "Pourtant, je sais ma pudeur et mes silences froids,",
        "Je ne sais pas toujours trouver les mots qu'il faut.",
        "Je garde dans mon cœur ce que je devrais dire,",
        "Et je cache mes élans derrière un sourire."
      ]
    }
  },

  /* ---------- VI ---------- */
  {
    l: { t: 'img', src: 'assets/m06.jpg', num: 'VI' },
    r: {
      t: 'text',
      num: 'Strophe VI',
      title: 'Sous mes airs distants',
      body: [
        "Je ne le montre pas, je reste un peu secret,",
        "Je garde mes pudeurs comme un voile discret.",
        "Mais sous mes airs distants et mes phrases légères,",
        "Brûle un amour immense, infini et sincère."
      ]
    }
  },

  /* ---------- VII ---------- */
  {
    l: { t: 'img', src: 'assets/m07.jpg', num: 'VII' },
    r: {
      t: 'text',
      num: 'Strophe VII',
      title: 'Rompre le silence',
      body: [
        "Aujourd'hui je veux rompre ce silence d'or,",
        "Et te dire bien haut que je t'aime si fort.",
        "Plus que les mots ne peuvent un jour l'exprimer,",
        "Mon amour pour toi, maman, ne fait que grandir."
      ]
    }
  },

  /* ---------- VIII ---------- */
  {
    l: { t: 'img', src: 'assets/m08.jpg', num: 'VIII' },
    r: {
      t: 'text',
      num: 'Strophe VIII',
      title: 'Mon horizon',
      body: [
        "Tu es mon horizon, mon repère et mon guide,",
        "Même quand mon visage reste un peu rigide.",
        "Chaque jour de ma vie, je sais ce que je te dois,",
        "Et la fierté d'un fils s'éveille à chaque pas."
        /* Pour "d'une fille" : remplace la ligne ci-dessus par
           "Et la fierté d'une fille s'éveille à chaque pas." */
      ]
    }
  },

  /* ---------- IX ---------- */
  {
    l: { t: 'img', src: 'assets/m09.jpg', num: 'IX' },
    r: {
      t: 'text',
      num: 'Strophe IX',
      title: 'Que ce jour te soit doux',
      body: [
        "Que cette fête des mères t'apporte la douceur,",
        "Un parfum de bonheur tout droit venu du cœur.",
        "Que les jours à venir soient légers et sereins,",
        "Pour effacer la peine et les lendemains vains."
      ]
    }
  },

  /* ---------- X ---------- */
  {
    l: { t: 'img', src: 'assets/m10.jpg', num: 'X' },
    r: {
      t: 'text',
      num: 'Strophe X',
      title: 'Un baume sur ton âme',
      body: [
        "Reçois ces quelques vers comme un cri de tendresse,",
        "Un baume sur ton âme, une douce caresse.",
        "Évelyne, ma force, mon modèle ici-bas,",
        "Le monde est bien plus beau quand je suis dans tes bras."
      ]
    }
  },

  /* ---------- XI ---------- */
  {
    l: { t: 'img', src: 'assets/m11.jpg', num: 'XI' },
    r: {
      t: 'text',
      num: 'Strophe XI',
      title: 'Merci',
      body: [
        "Merci pour tes combats, tes veilles, tes sacrifices,",
        "Pour avoir fait de moi ce que je suis aujourd'hui.",
        "Ta force est mon armure, ton nom est ma fierté,",
        "Et ton amour, maman, ma seule vérité."
      ]
    }
  },

  /* ---------- XII ---------- */
  {
    l: { t: 'img', src: 'assets/m12.jpg', num: 'XII' },
    r: {
      t: 'text',
      num: 'Strophe XII',
      title: 'Lis entre ces lignes',
      body: [
        "Regarde dans mes yeux ce que je n'ose dire,",
        "Lis entre ces lignes le plus pur des désirs :",
        "Te voir toujours heureuse, épanouie et fière,",
        "Toi, la plus incroyable et la plus forte des mères."
      ]
    }
  },

  /* ---------- XIII · FINALE ---------- */
  {
    l: { t: 'img', src: 'assets/m13.jpg', num: 'XIII' },
    r: {
      t: 'text',
      num: 'Strophe XIII · Finale',
      title: 'Bonne fête, maman',
      finale: true,
      body: [
        "Bonne fête, Évelyne, ô maman adorée,",
        "Que cette journée soit de joie colorée.",
        "Je t'aime tendrement, au-delà de l'espace,",
        "Et rien dans cet univers ton amour ne remplace."
      ]
    }
  }

];
