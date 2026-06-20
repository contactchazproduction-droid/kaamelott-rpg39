export const COMBAT_ENNEMIS = {
  bandit: {
    nom: "Bandit de Grand Chemin", description: "Il a l'air moins convaincu par son métier que prévu.",
    emoji: "🗡️", pv: 20, pvMax: 20, attaque: [2, 7], defense: 1,
    loot: "🪙 Bourse du Bandit",
    fuiteTexte: "Le bandit vous regarde fuir et hausse les épaules.",
    victoireTexte: "— Vous auriez pu juste me donner ce que je voulais, dit-il par terre. — Vous vouliez quoi ? — Je sais plus. La quête de sens je crois.",
    defaiteTexte: "Le bandit vous fouille. Il trouve 3 sous et une croûte de pain. — C'est tout ? — C'est tout. — C'est triste. Il vous laisse partir par pitié."
  },
  chevalier_noir: {
    nom: "Chevalier Noir Mystérieux", description: "Son armure est noire. Son cheval est noir. Sa cape est noire. Il a fait des efforts.",
    emoji: "🖤", pv: 32, pvMax: 32, attaque: [4, 9], defense: 4,
    loot: "⚔️ Épée du Chevalier Noir",
    fuiteTexte: "— C'est ça la chevalerie moderne, grommelle le Chevalier Noir dans votre dos.",
    victoireTexte: "Le Chevalier Noir enlève son heaume. C'est un homme d'une cinquantaine d'années avec une moustache. — J'faisais ça pour l'ambiance. — C'est réussi. — Merci.",
    defaiteTexte: "— Vous m'avez amusé. Partez. Mais travaillez votre garde."
  },
  gobelin: {
    nom: "Gobelin Syndiqué", description: "Il porte un badge 'CGT des Créatures Magiques'. Il est en grève mais fait des heures sup quand même.",
    emoji: "👺", pv: 16, pvMax: 16, attaque: [1, 6], defense: 0,
    loot: "📋 Tract Syndical du Gobelin",
    fuiteTexte: "— De toute façon j'aurais dû prendre ma pause, crie le gobelin.",
    victoireTexte: "— OK OK. Tenez. C'est dans notre convention collective d'offrir un butin en cas de défaite.",
    defaiteTexte: "Le gobelin vous assomme puis s'excuse. — Désolé. C'est dans ma fiche de poste."
  },
  tournoi_chevalier: {
    nom: "Sir Gauvain le Prétentieux", description: "Il participe au tournoi depuis 15 ans. Il n'a jamais gagné mais il a une belle armure.",
    emoji: "🏆", pv: 24, pvMax: 24, attaque: [3, 8], defense: 2,
    loot: "🎖️ Médaille du Tournoi",
    fuiteTexte: "— Lâche ! crie Sir Gauvain. Il avait l'air soulagé en réalité.",
    victoireTexte: "Sir Gauvain enlève son gantelet. — Bien joué. Entre nous, j'en avais marre de ce tournoi de toute façon.",
    defaiteTexte: "— Vous avez du potentiel, dit Sir Gauvain en vous aidant à vous relever. Repassez dans 10 ans."
  },
  spectre: {
    nom: "Spectre du Village Hanté", description: "Il hante ce village depuis 300 ans. Il commence à s'ennuyer.",
    emoji: "👻", pv: 18, pvMax: 18, attaque: [2, 8], defense: 0,
    loot: "🕯️ Flamme Spectrale",
    fuiteTexte: "— Tout le monde fuit, soupire le spectre. Même les chevaliers.",
    victoireTexte: "Le spectre se dissout lentement. — Enfin quelqu'un de courageux. Merci. Je peux partir maintenant.",
    defaiteTexte: "Le spectre vous traverse. C'est froid. — Allez-vous-en, dit-il. Vous êtes moins intéressant que prévu."
  },
  garde_leodagan: {
    nom: "Garde de Léodagan", description: "Il est payé pour ne laisser passer personne. Il prend ça très au sérieux.",
    emoji: "🛡️", pv: 22, pvMax: 22, attaque: [3, 7], defense: 3,
    loot: "🔑 Clé des Terres de Léodagan",
    fuiteTexte: "— Voilà c'est ça, partez, grogne le garde. C'est plus simple pour tout le monde.",
    victoireTexte: "— Vous battez bien pour quelqu'un qui vient chercher une coupe. Passez.",
    defaiteTexte: "— Revenez avec une autorisation écrite de Léodagan. Ou pas. Mais revenez pas sans."
  },
  gardien_ultime: {
    nom: "Gérard, le Gardien Ultime", description: "1000 ans de gardiennage. Un cardigan. Des pouvoirs dévastateurs. Il est fatigué mais redoutable.",
    emoji: "🧙‍♂️", pv: 50, pvMax: 50, attaque: [5, 11], defense: 5,
    loot: "🏆 LE VRAI SAINT GRAAL",
    fuiteTexte: "— On ne fuit pas le Gardien Ultime, dit Gérard, presque déçu. Vous revenez quand vous êtes prêt.",
    victoireTexte: "Gérard s'effondre, vaincu et libéré après mille ans.",
    defaiteTexte: "Gérard vous épargne d'un geste las. — Pas encore. Revenez plus fort. Reposez-vous. Mangez. Revenez."
  },
  dragon: {
    nom: "Dragon Myope", description: "Un dragon énorme et furieux. Myope, certes, mais ça le rend juste plus dangereux : il frappe partout.",
    emoji: "🐉", pv: 60, pvMax: 60, attaque: [5, 11], defense: 4, boss: true,
    loot: "⚙️ Joint d'Étanchéité Sacré",
    fuiteTexte: "— REVENEZ ! J'avais même pas mes lunettes ! crie le dragon.",
    victoireTexte: "Le dragon s'écroule dans un fracas, essoufflé. — Bon... vous l'avez mérité, votre joint. C'était... dans le tas de gauche. Enfin je crois. Je vois rien.",
    defaiteTexte: "Le dragon vous souffle dessus et vous roulez hors de la caverne, roussi. — REVENEZ QUAND VOUS VOULEZ ! crie-t-il, étrangement amical."
  },
  nain_champion: {
    nom: "Bata le Marteau", description: "Le champion des Nains forgerons. Trapu comme un tonneau, dur comme l'enclume.",
    emoji: "🔨", pv: 30, pvMax: 30, attaque: [3, 8], defense: 4,
    loot: "⚙️ Joint Forgé par les Nains",
    fuiteTexte: "— Tu fuis ? Dommage, je commençais à m'amuser ! rigole Bata.",
    victoireTexte: "Bata s'écroule en riant. — Beau combat l'humain !",
    defaiteTexte: "Bata vous met au tapis d'un coup de marteau amical. — Reviens quand tu veux ! T'es pas mauvais !"
  },
  entite_graal: {
    nom: "L'Entité du Graal", description: "Mille ans de magie noire accumulée, prenant la forme d'une silhouette verdâtre et furieuse. Le boss final.",
    emoji: "🏆", pv: 85, pvMax: 85, attaque: [6, 13], defense: 5, boss: true,
    loot: "🏆 Graal Détruit (deux moitiés)",
    fuiteTexte: "— TU NE PEUX PAS FUIR LE DESTIN DE CAMELOT ! On ne fuit pas ce combat.",
    victoireTexte: "L'Entité hurle une dernière fois et se disloque en mille éclats de lumière. Le Graal est détruit. Camelot est sauvé.",
    defaiteTexte: "L'Entité vous repousse d'une vague de magie. — INSUFFISANT. Mais Merlin vous tire en arrière : — On réessaie ! Reprenez des forces !"
  },
  creature_eau: {
    nom: "La Carpe Maudite", description: "Une créature d'eau noire, jadis un beau poisson, corrompue par le Graal. Gluante et rancunière.",
    emoji: "🌊", pv: 42, pvMax: 42, attaque: [4, 9], defense: 2,
    loot: "🐟 Écaille de Carpe Maudite",
    fuiteTexte: "— GLOUB. TU FUIS ? LÂCHE ! gargouille la créature.",
    victoireTexte: "La créature se disloque en éclaboussures. L'eau s'éclaircit déjà.",
    defaiteTexte: "La créature vous engloutit dans une vague et vous recrache sur la berge. — GLOUB. REVIENS QUAND TU SAIS NAGER."
  },
  spectre_corrompu: {
    nom: "Spectre du Graal", description: "Un ancien chevalier corrompu par le Graal maudit, envoyé pour vous arrêter. Il brille d'une lueur verte malsaine.",
    emoji: "👻", pv: 50, pvMax: 50, attaque: [5, 10], defense: 3, boss: true,
    loot: "💚 Éclat de Corruption",
    fuiteTexte: "— LE GRAAL TE RATTRAPERA, murmure le spectre.",
    victoireTexte: "Le spectre se libère de l'emprise verte. — Merci... chevalier... avant de s'évanouir, apaisé.",
    defaiteTexte: "Le spectre vous submerge de magie verte. Merlin vous tire en arrière à temps. — Pas comme ça ! Reprends-toi !"
  },
  graal_veritable: {
    nom: "Le Graal Véritable", description: "La vraie forme du Graal maudit : un colosse de lumière verte et de rage millénaire. Le combat ultime.",
    emoji: "💚", pv: 110, pvMax: 110, attaque: [7, 15], defense: 6, boss: true,
    loot: "🏆 Graal Détruit (deux moitiés)",
    fuiteTexte: "— IL N'Y A PAS D'ÉCHAPPATOIRE AU DESTIN !",
    victoireTexte: "Dans un hurlement final, le Graal véritable se fissure, puis explose en mille éclats de lumière. Le silence revient enfin sur Camelot.",
    defaiteTexte: "Le Graal vous balaie d'une vague de magie pure. — On n'abandonne PAS, hurle Merlin en vous relevant. Camelot compte sur toi !"
  }
};
