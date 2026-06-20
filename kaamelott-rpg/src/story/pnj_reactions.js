// Système de réactivité des PNJ : petites répliques injectées dans les scènes
// selon les "faits marquants" du parcours du joueur. Ton : vannes Kaamelott.
//
// Chaque réaction a :
//  - condition(ctx) : renvoie true si la réplique s'applique (ctx = { inventaire, stats, affection, history, cervoiseCount, chapitre, niveau })
//  - lieux : tableau de mots-clés de lieu/sceneId où la réplique peut apparaître (vide = partout)
//  - texte : la réplique ajoutée (string)
//  - id : identifiant unique (pour éviter de répéter la même trop souvent)

export const PNJ_REACTIONS = [
  // === EXCALIBUR RENDUE ===
  {
    id: "excalibur_rendue_bohort",
    condition: (c) => c.inventaire.some(i => i.includes("Respect de la Table Ronde")),
    lieux: ["camelot", "table_ronde", "sav", "guichet"],
    texte: "— C'est vous qui avez rendu Excalibur, murmure un témoin admiratif. Bohort en parle encore. Il en pleure, même.",
  },
  {
    id: "excalibur_rendue_leodagan",
    condition: (c) => c.inventaire.some(i => i.includes("Respect de la Table Ronde")),
    lieux: ["leodagan", "domaine", "village"],
    texte: "— Rendre une épée magique. Volontairement. Faut être sacrément naïf, grommelle un soldat de Léodagan. Ou sacrément noble. J'arrive pas à décider.",
  },

  // === EXCALIBUR GARDÉE ===
  {
    id: "excalibur_gardee",
    condition: (c) => c.inventaire.some(i => i.includes("Excalibur")) && !c.inventaire.some(i => i.includes("Respect de la Table Ronde")),
    lieux: ["village", "taverne", "guichet"],
    texte: "— Il se balade avec Excalibur comme si de rien n'était, chuchote quelqu'un. Y'en a qui ont du culot.",
  },

  // === CERVOISES (ivrogne) ===
  {
    id: "cervoise_demetra",
    condition: (c) => c.cervoiseCount >= 2,
    lieux: ["taverne", "demetra", "sanglier"],
    texte: "— Encore vous ? lance Demetra. À ce rythme, je vais vous facturer un abonnement.",
  },
  {
    id: "cervoise_general",
    condition: (c) => c.cervoiseCount >= 3,
    lieux: ["village", "camelot"],
    texte: "Un villageois vous reconnaît : — Ah, c'est le chevalier qui tient pas l'alcool ! On parle de vous à la taverne.",
  },

  // === FUITE (lâcheté élevée) ===
  {
    id: "lachete_surnom",
    condition: (c) => (c.stats.lachete || 0) >= 10,
    lieux: ["village", "camelot", "taverne"],
    texte: "— Tiens, 'Jambes-de-Lièvre' ! lance un gamin. C'est comme ça qu'on vous appelle, maintenant. À cause de toutes vos fuites.",
  },

  // === ÉNIGME MERLIN RÉSOLUE ===
  {
    id: "merlin_vexe",
    condition: (c) => c.history.includes("merlin_reussi"),
    lieux: ["merlin", "tour", "sav", "grotte"],
    texte: "— Ah, le petit malin qui a résolu mon énigme, marmonne Merlin. J'avais pas fini de l'expliquer, hein. C'était de la triche.",
  },

  // === ROMANCE DEMETRA ===
  {
    id: "romance_demetra_lancelot",
    condition: (c) => (c.affection.demetra || 0) >= 4,
    lieux: ["taverne", "village", "camelot"],
    texte: "Lancelot vous croise et vous fait un clin d'œil : — Alors, Demetra ? Au moins l'un de nous deux ose. Moi j'en suis toujours aux regards.",
  },

  // === ROMANCE GUENIÈVRE ===
  {
    id: "romance_gueni_danger",
    condition: (c) => (c.affection.guenievre || 0) >= 4,
    lieux: ["camelot", "table_ronde"],
    texte: "Lancelot vous fixe d'un regard noir. Lui aussi a remarqué vos coups d'œil vers la Reine. La concurrence est rude.",
  },

  // === BEAUCOUP DE COMBATS ===
  {
    id: "guerrier_reputation",
    condition: (c) => (c.gameStats?.combatsGagnes || 0) >= 3,
    lieux: ["village", "taverne", "camelot"],
    texte: "— On dit que vous avez la main lourde, glisse un villageois. Les bandits du coin évitent la route depuis votre passage.",
  },

  // === NIVEAU ÉLEVÉ ===
  {
    id: "niveau_legende",
    condition: (c) => (c.niveau || 1) >= 5,
    lieux: ["camelot", "village", "sav"],
    texte: "Les gens se retournent sur votre passage. Votre réputation vous précède désormais. Vous êtes devenu quelqu'un.",
  },

  // === CUISINIER ===
  {
    id: "cuisinier_vanne",
    condition: (c) => c.selectedClass === "cuisinier",
    lieux: ["taverne", "village", "guichet"],
    texte: "— Un chevalier-cuisinier, ricane un passant. Vous comptez vaincre le mal à coups de louche ?",
  },

  // ========================================================
  // ===== FOURNÉE DE VANNES (style Kaamelott / Naheulbeuk) =
  // ========================================================

  // --- NAHEULBEUK : le râleur de service ---
  {
    id: "naheulbeuk_temps",
    condition: () => true,
    lieux: ["foret", "route", "montagne"],
    texte: "Un aventurier croisé sur le chemin soupire : — Moi je dis qu'on devrait faire une pause. On fait QUE marcher dans ce jeu. J'ai mal aux pieds, j'ai faim, et personne m'écoute jamais.",
  },
  {
    id: "naheulbeuk_nain",
    condition: () => true,
    lieux: ["forge", "grotte", "caverne"],
    texte: "Un nain bougon vous toise : — Toi aussi tu viens piller des trucs ? Tout le monde vient piller des trucs. Y'a plus de respect pour le travail honnête du minerai.",
  },
  {
    id: "naheulbeuk_elfe",
    condition: () => true,
    lieux: ["foret", "lac", "sanctuaire"],
    texte: "Une voix flûtée résonne : — Personnellement, MOI, je trouve que la nature est merveilleuse. Un autre voyageur grogne : — Ta gueule l'elfe.",
  },
  {
    id: "naheulbeuk_statistiques",
    condition: (c) => (c.niveau || 1) >= 3,
    lieux: ["taverne", "village"],
    texte: "Un type avec un grimoire vous arrête : — Vous avez lancé combien de dés depuis le début ? Parce que statistiquement, vous devriez être mort. Plusieurs fois.",
  },
  {
    id: "naheulbeuk_inventaire",
    condition: (c) => c.inventaire.length >= 6,
    lieux: ["village", "taverne", "guichet"],
    texte: "— Vous trimballez TOUT ça ? s'étonne un marchand. Vous avez un sac sans fond ou quoi ? C'est pas réaliste, votre histoire.",
  },

  // --- KAAMELOTT : les bras cassés de la Table Ronde ---
  {
    id: "kaamelott_perceval",
    condition: () => true,
    lieux: ["camelot", "table_ronde", "village"],
    texte: "Perceval vous arrête, l'air grave : — C'est pas faux. Vous le fixez. — ...J'ai rien dit. — Ah. Bah c'est pas faux quand même.",
  },
  {
    id: "kaamelott_karadoc",
    condition: () => true,
    lieux: ["taverne", "sanglier", "village"],
    texte: "Un gros chevalier attablé lève le nez de son assiette : — Le gras, c'est la vie. Vous voulez du pâté ? J'ai du pâté. J'ai toujours du pâté.",
  },
  {
    id: "kaamelott_leodagan_guerre",
    condition: (c) => (c.gameStats?.combatsGagnes || 0) >= 2,
    lieux: ["camelot", "leodagan", "domaine"],
    texte: "Léodagan vous tape dans le dos : — Enfin quelqu'un qui tape avant de discuter ! Moi je dis qu'on règle 90% des problèmes à l'épée. Les 10% restants, à la hache.",
  },
  {
    id: "kaamelott_arthur_desespoir",
    condition: (c) => (c.stats.incomprehension || 0) >= 8,
    lieux: ["camelot", "table_ronde"],
    texte: "Arthur se masse les tempes : — J'ai l'impression de gérer un royaume de bras cassés. Vous comprenez quelque chose à ce que vous faites, au moins ? — Pas vraiment Sire. — Voilà. VOILÀ.",
  },
  {
    id: "kaamelott_bohort_peur",
    condition: (c) => (c.stats.lachete || 0) >= 7,
    lieux: ["camelot", "table_ronde", "village"],
    texte: "Bohort accourt vers vous : — Enfin quelqu'un de prudent ! On me traite de couard, mais fuir c'est juste... de la stratégie défensive avancée ! N'est-ce pas ?",
  },
  {
    id: "kaamelott_dame_lac_blasee",
    condition: () => true,
    lieux: ["lac"],
    texte: "Une voix mystique monte des eaux : — Encore un chevalier au bord de mon lac. Vous savez que je suis pas un guichet d'accueil touristique, hein ?",
  },

  // --- Vannes méta / quatrième mur (esprit des deux) ---
  {
    id: "meta_pnj_figurant",
    condition: () => true,
    lieux: ["village", "taverne"],
    texte: "Un villageois sans nom vous fixe : — Moi je suis juste un PNJ de décor. J'ai même pas de réplique prévue. Enfin... j'en avais pas. Jusqu'à maintenant. C'est troublant.",
  },
  {
    id: "meta_richesse",
    condition: (c) => c.inventaire.some(i => i.includes("pièces")),
    lieux: ["taverne", "village", "guichet"],
    texte: "— Vous avez trois pièces et demi ? glisse un voleur déçu. C'est même pas la peine de vous détrousser. Gardez votre misère, l'ami.",
  },
];

// Pioche UNE réaction pertinente pour la scène courante (ou null)
// On évite de répéter une réaction déjà montrée (via reactionsShown).
// Les réactions "spécifiques" au parcours sont prioritaires sur les génériques.
export function getPnjReaction(sceneId, lieu, ctx, reactionsShown = []) {
  const key = (sceneId + " " + (lieu || "")).toLowerCase();
  const candidates = PNJ_REACTIONS.filter(r => {
    if (reactionsShown.includes(r.id)) return false;
    if (!r.condition(ctx)) return false;
    if (r.lieux && r.lieux.length > 0) {
      return r.lieux.some(l => key.includes(l));
    }
    return true;
  });
  if (candidates.length === 0) return null;

  // Priorité : les réactions spécifiques (condition non triviale) passent avant les génériques.
  // On détecte le générique en testant la condition avec un contexte vide.
  const emptyCtx = { inventaire: [], stats: {}, affection: {}, history: [], cervoiseCount: 0, chapitre: 1, niveau: 1, selectedClass: null, gameStats: {} };
  const specifiques = candidates.filter(r => {
    try { return !r.condition(emptyCtx); } catch { return true; }
  });
  const pool = specifiques.length > 0 ? specifiques : candidates;

  // Si on n'a QUE des génériques (pas de réaction spécifique au parcours),
  // on n'en affiche qu'environ 1 scène sur 2 pour ne pas saturer le joueur.
  if (specifiques.length === 0) {
    if (Math.abs(hashString(sceneId)) % 2 !== 0) return null;
  }

  // Déterministe selon la scène (pas de clignotement au re-render)
  const idx = Math.abs(hashString(sceneId)) % pool.length;
  return pool[idx];
}

// Petit hash déterministe pour choisir une réaction stable par scène
function hashString(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = ((h << 5) - h + str.charCodeAt(i)) | 0;
  }
  return h;
}
