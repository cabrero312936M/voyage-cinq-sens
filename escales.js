// Les 12 premières escales, écrites à la main. Les 183 autres sont dans monde.js (généré par outils/monde/construire.py).
// c = couleur sombre de la fiche, s = couleur « allumée » sur la carte, d = dessin (viewBox 240 x 110, trait de sol compris).
// gouter, boire, voir, sentir : [texte, [libellé du lien, adresse], ...]. lire, ecouter, regarder : une liste de 3 ou 4 de ces choix.
// arte : [titre, numéro et nom dans l'adresse arte.tv, dernier jour en ligne ou "", description]. Passé ce jour, la ligne disparaît toute seule.
// prep : [jours avant le départ, texte]. Les tâches communes à toutes les escales sont dans app.js (COMMUN).
const SP = "https://open.spotify.com/album/", AZ = "https://www.aroma-zone.com/", AF = AZ + "info/fiche-technique/";
window.ESCALES = {
  JP: {
    titre: "Escale au Japon", ville: "Kyoto", intro: "Une soirée à Kyoto sans quitter le salon.", c: "#1F3A5F", s: "#E4573D",
    d: `<circle cx="120" cy="50" r="42" fill="#C8432B"/><path d="M62 34Q120 46 178 34L176 44Q120 54 64 44ZM76 56H164V63H76ZM84 44H94L92 104H82ZM146 44H156L158 104H148ZM116 50H124V56H116Z" fill="#fff"/>`,
    lire: [
      ["Quelques pages de <em>Chronique japonaise</em>, de Nicolas Bouvier."],
      ["<em>Kyôto</em>, de Yasunari Kawabata : deux jumelles séparées à la naissance, au fil des saisons de la ville."],
      ["<em>Le Pavillon d'or</em>, de Yukio Mishima : un jeune moine obsédé par la beauté du temple."],
      ["<em>Les Années douces</em>, de Hiromi Kawakami : un amour lent, entre deux verres de saké."]
    ],
    gouter: ["Soupe miso et onigiri."],
    boire: ["Thé vert sencha avec le repas ; le soir, un hojicha (thé vert grillé), plus doux."],
    ecouter: [
      ["<em>Haru no umi</em>, de Michio Miyagi, pour le koto. Sur l'album, le titre s'appelle « The Sea in Spring ».", ["Album sur Spotify", SP + "5XvUeeBUlcyC63gmZduSmy"]],
      ["<em>Music for Nine Post Cards</em>, de Hiroshi Yoshimura (1982) : claviers très calmes, parfaits pendant le thé.", ["Album sur Spotify", SP + "4h5av08hHhOyyINApKfnEE"]],
      ["<em>BTTB</em>, de Ryuichi Sakamoto (1999) : du piano seul.", ["Album sur Spotify", SP + "6Enc6biUV1W5fTxM39xWwo"]]
    ],
    regarder: [
      ["<em>Dans un jardin qu'on dirait éternel</em>, de Tatsushi Ōmori (2018), autour de la cérémonie du thé."],
      ["<em>Voyage à Tokyo</em>, de Yasujirō Ozu (1953) : des parents âgés rendent visite à leurs enfants, trop occupés."],
      ["<em>Mon voisin Totoro</em>, de Hayao Miyazaki (1988), pour une soirée en famille."],
      ["<em>Perfect Days</em>, de Wim Wenders (2023) : les journées d'un homme qui nettoie les toilettes de Tokyo et aime les arbres."]
    ],
    arte: [
      ["Quand le riz devient saké", "130066-001-F/360-reportage", "2027-04-02", "Une maître-brasseuse du village d'Ine. 52 min."],
      ["Mont Fuji, une tradition japonaise", "088420-003-A/des-volcans-et-des-hommes", "2029-12-31", "Le volcan des peintres et des pèlerins. 27 min."],
      ["Un billet de train pour Hokkaido", "119492-000-A/un-billet-de-train-pour-hokkaido", "2027-03-21", "Le nord du pays, vu du train. 44 min."],
      ["Voyage en cuisine : le kaiseki", "119582-071-A/voyage-en-cuisine", "2028-03-31", "Le grand repas japonais, version zen. 30 min."]
    ],
    voir: ["Une visite de temples à Kyoto."], vr: "Kyoto temple 360 VR",
    sentir: ["Une mouillette de hinoki, sortie de son sachet à l'entrée du temple.", ["Bois d'Hinoki sur Aroma-Zone", AF + "fragrance-cosmetique-naturelle-bois-dhinoki-aroma-zone"]],
    ambiance: { "Lumière": "lanterne ou lumière douce et basse", "Température": "neutre, sans surchauffer", "Son": "pluie sur un temple pendant le repas", "Toucher et table": "yukata, coussins au sol, bols", "Langue": "konnichiwa (bonjour), arigatō (merci), kanpai (santé)", "Geste": "plier un origami" },
    courses: { "Cuisine": ["Pâte miso et bouillon dashi", "Tofu soyeux, wakamé, ciboule", "Riz japonais (ou riz rond)", "Feuilles de nori", "Saumon ou prunes umeboshi", "Thé vert sencha et hojicha"], "Ambiance": ["Parfum de hinoki", "Papier à origami"] },
    prep: [[0, "Cuire le riz et former les onigiri dans l'heure qui suit"]]
  },
  CU: {
    titre: "Escale à Cuba", ville: "La Havane", intro: "Une soirée à La Havane sans quitter le salon.", c: "#0F5257", s: "#F0963A",
    d: `<circle cx="145" cy="62" r="40" fill="#E58A2B"/><path d="M94 104Q104 70 98 38L106 37Q114 70 104 104ZM102 38Q80 18 56 34Q82 30 102 40ZM102 38Q96 10 68 8Q92 18 100 40ZM102 38Q116 8 146 12Q118 20 104 40ZM102 38Q126 22 150 40Q124 34 102 42Z" fill="#fff"/>`,
    lire: [
      ["<em>Notre agent à La Havane</em>, de Graham Greene."],
      ["<em>Le Vieil Homme et la Mer</em>, d'Ernest Hemingway : un pêcheur, un espadon, trois jours en mer. Court."],
      ["<em>Électre à La Havane</em>, de Leonardo Padura : une enquête de Mario Conde dans la chaleur de l'été."],
      ["<em>Le Néant quotidien</em>, de Zoé Valdés : une femme née avec la révolution, et ses désillusions."]
    ],
    gouter: ["Ropa vieja, riz aux haricots noirs et un mojito, avec ou sans rhum."],
    boire: ["Un cafecito, café serré et sucré ; le soir, une infusion de menthe fraîche."],
    ecouter: [
      ["<em>Buena Vista Social Club</em>, à commencer par <em>Chan Chan</em>.", ["Album sur Spotify", SP + "5qcOy8sMqROZ0VEfK8LJZt"]],
      ["<em>Lágrimas Negras</em>, de Bebo Valdés et Diego El Cigala (2003) : un pianiste cubain et une voix flamenca.", ["Album sur Spotify", SP + "5skz8PefKkk7huSazT5hkT"]],
      ["<em>Buenos Hermanos</em>, d'Ibrahim Ferrer (2003) : boléros et sons, tout en douceur.", ["Album sur Spotify", SP + "3oPg2VmRHEMdsxeh4pftSb"]]
    ],
    regarder: [
      ["<em>Fraise et chocolat</em>, de Tomás Gutiérrez Alea et Juan Carlos Tabío (1993)."],
      ["<em>Buena Vista Social Club</em>, de Wim Wenders (1999) : les musiciens du disque, chez eux et sur scène."],
      ["<em>Soy Cuba</em>, de Mikhaïl Kalatozov (1964) : quatre histoires et des images en noir et blanc stupéfiantes."],
      ["<em>Mémoires du sous-développement</em>, de Tomás Gutiérrez Alea (1968) : un bourgeois resté seul à La Havane."]
    ],
    arte: [
      ["La Havane, mythique eldorado de la fête", "117717-000-A/la-havane-mythique-eldorado-de-la-fete", "2027-03-21", "Les nuits des années 1950, et leur envers. 43 min."],
      ["Cuba : l'île qui vacille", "131253-000-A/cuba-l-ile-qui-vacille", "2029-04-18", "Reportage sur la crise actuelle, plus grave. 25 min."],
      ["Voyage en cuisine : le cuban sandwich", "119582-127-A/voyage-en-cuisine", "2028-09-07", "La saveur cubaine passée en Floride. 30 min."]
    ],
    voir: ["Une balade à 360° dans la vieille Havane et sur le Malecón."], vr: "Havana Cuba 360 VR",
    sentir: ["Vanille au café du matin, mangue à l'apéritif, quelques feuilles de menthe froissées pour l'ambiance.", ["Divine Vanille sur Aroma-Zone", AF + "fragrance-cosmetique-naturelle-divine-vanille-aroma-zone"], ["Mangue tropicale sur Aroma-Zone", AF + "fragrance-cosmetique-naturelle-mangue-tropicale-aroma-zone"]],
    ambiance: { "Lumière": "orangée", "Température": "un peu plus chaud", "Son": "bruits de rue et de mer pendant le repas", "Toucher et table": "chemise en lin, verres à mojito, nappe colorée", "Langue": "hola (bonjour), gracias (merci), salud (santé)", "Geste": "une partie de dominos" },
    courses: { "Cuisine": ["Paleron de bœuf", "Tomates, poivrons, oignons, ail", "Cumin et origan", "Haricots noirs et riz", "Citrons verts, menthe, sucre de canne", "Eau gazeuse, rhum (facultatif)", "Café moulu"], "Ambiance": ["Parfums de vanille et de mangue"] },
    prep: [[1, "Faire tremper les haricots noirs, s'ils sont secs"], [0, "Lancer la ropa vieja dès l'après-midi : elle mijote environ 3 heures"]]
  },
  JM: {
    titre: "Escale en Jamaïque", ville: "Negril", intro: "Une soirée en Jamaïque sans quitter le salon.", c: "#1D5C36", s: "#F2C230",
    d: `<circle cx="120" cy="48" r="34" fill="#F2C230"/><path d="M30 92L85 40L120 74L150 52L210 92Z" fill="#fff"/>`,
    lire: [
      ["<em>La Prisonnière des Sargasses</em>, de Jean Rhys."],
      ["<em>Brève histoire de sept meurtres</em>, de Marlon James : autour de l'attentat contre Bob Marley, en 1976. Long et violent."],
      ["<em>By the rivers of Babylon</em>, de Kei Miller : une journée dans un quartier de Kingston, entre légende et colère."],
      ["<em>L'Authentique Pearline Portious</em>, de Kei Miller : une naissance, des napperons colorés et une femme qui prédit."]
    ],
    gouter: ["Poulet jerk et riz aux haricots rouges et coco."],
    boire: ["Un café Blue Mountain (cher) ou un café doux ; le soir, une infusion d'hibiscus au gingembre."],
    ecouter: [
      ["<em>Exodus</em>, de Bob Marley and the Wailers.", ["Album sur Spotify", SP + "655KljKIXl42fiNDMKivbY"]],
      ["<em>Funky Kingston</em>, de Toots and the Maytals (1973) : du reggae qui sent la soul.", ["Album sur Spotify", SP + "029odeqOrzAcAxp4DQXmGe"]],
      ["<em>Marcus Garvey</em>, de Burning Spear (1975) : plus grave, plus profond.", ["Album sur Spotify", SP + "2YsfYi8B9pEuts9qwa3TSN"]]
    ],
    regarder: [
      ["<em>The Harder They Come</em>, de Perry Henzell (1972), avec Jimmy Cliff."],
      ["<em>Rockers</em>, de Theodoros Bafaloukos (1978) : une comédie jouée par les musiciens de Kingston eux-mêmes."],
      ["<em>Rasta Rockett</em>, de Jon Turteltaub (1993) : une équipe jamaïcaine de bobsleigh. Le choix léger."],
      ["<em>Marley</em>, de Kevin Macdonald (2012) : le portrait complet du musicien."]
    ],
    arte: [
      ["Invitation au voyage : la Jamaïque", "120083-066-A/invitation-au-voyage", "2027-03-28", "Un polar, le rastafarisme et un pudding de patates douces. 46 min."],
      ["The Cimarons", "128861-000-A/the-cimarons", "2027-03-31", "Les pionniers du reggae en Europe. 1 h 40."],
      ["Bob Marley au cinéma", "117679-015-A/bob-marley-au-cinema", "2027-02-14", "Ses chansons dans les films. 21 min."]
    ],
    voir: ["Une balade à 360° aux chutes de Dunn's River ou sur la plage de Negril."], vr: "Jamaica Negril Dunn's River 360 VR",
    sentir: ["Ananas au début de la soirée, mangue au dessert.", ["Ananas des îles sur Aroma-Zone", AF + "fragrance-cosmetique-naturelle-ananas-des-iles-aroma-zone"], ["Mangue tropicale sur Aroma-Zone", AF + "fragrance-cosmetique-naturelle-mangue-tropicale-aroma-zone"]],
    ambiance: { "Lumière": "chaude, jaune et verte", "Température": "un peu plus chaud", "Son": "vagues et chants d'oiseaux", "Toucher et table": "tenue légère, pieds nus, tissu coloré", "Langue": "wah gwaan (salut), tenk yuh (merci), cheers (santé)", "Geste": "une partie de dominos" },
    courses: { "Cuisine": ["Cuisses de poulet", "Piment antillais, thym, ciboule, ail", "Quatre-épices (piment de la Jamaïque), sauce soja", "Citrons verts, gingembre frais, sucre", "Riz, haricots rouges, lait de coco", "Café, fleurs d'hibiscus séchées"], "Ambiance": ["Parfums d'ananas et de mangue"] },
    prep: [[1, "Faire mariner le poulet au frais. Porter des gants pour couper le piment"]]
  },
  MN: {
    titre: "Escale en Mongolie", ville: "la steppe", billet: "Steppe", intro: "Une soirée dans la steppe sans quitter le salon.", c: "#5A3A1E", s: "#D98A4A",
    d: `<circle cx="160" cy="44" r="30" fill="#E58A2B"/><path d="M58 68L120 32L182 68ZM66 72H174V104H132V82H108V104H66Z" fill="#fff"/>`,
    lire: [
      ["<em>Ciel bleu</em>, de Galsan Tschinag, une enfance dans l'Altaï."],
      ["<em>Le Monde gris</em>, de Galsan Tschinag : la suite de <em>Ciel bleu</em>, quand l'enfant part à l'école."],
      ["<em>Le Loup mongol</em>, d'Homéric, prix Médicis 1998 : Gengis Khan raconté par son compagnon Bo'ortchou."],
      ["<em>Yeruldelgger</em>, de Ian Manook : un commissaire entre Oulan-Bator et la steppe. Un polar rude."]
    ],
    gouter: ["Des buuz, raviolis à la viande cuits à la vapeur."],
    boire: ["Suutei tsai (thé au lait salé) ; le soir, une infusion d'argousier."],
    ecouter: [
      ["<em>The Gereg</em>, de The HU : chant de gorge, instruments mongols et rock.", ["Album sur Spotify", SP + "2QO1etZZ02yEcnAENH8KBJ"]],
      ["<em>Ulaan</em>, d'Enji (2023) : une voix mongole et un jazz tout en retenue.", ["Album sur Spotify", SP + "0lZMi1nyBgePKUPbGO6Gat"]],
      ["<em>Gobi</em>, d'Egschiglen : vièles, chant de gorge et grands espaces, sans guitare électrique.", ["Album sur Spotify", SP + "3BsT7eSMtQz8qvoYNO4c7o"]]
    ],
    regarder: [
      ["<em>L'Histoire du chameau qui pleure</em>, de Byambasuren Davaa et Luigi Falorni (2003)."],
      ["<em>Le Chien jaune de Mongolie</em>, de Byambasuren Davaa (2005) : une petite fille nomade et le chien qu'elle veut garder."],
      ["<em>Urga</em>, de Nikita Mikhalkov (1991), Lion d'or à Venise. Tourné du côté chinois, en Mongolie-Intérieure."],
      ["<em>La Femme des steppes, le flic et l'œuf</em>, de Wang Quan'an (2019) : une bergère, un chameau et une nuit de garde."]
    ],
    arte: [
      ["La Mongolie, voyage au pays des nomades", "117703-000-A/la-mongolie-voyage-au-pays-des-nomades", "2027-04-07", "Le quotidien d'une famille et de son troupeau. 44 min."],
      ["Mongolie, la voie de l'aigle", "120953-000-A/mongolie-la-voie-de-l-aigle", "2027-02-26", "Une jeune Kazakhe veut devenir maître aigle. 1 h 28."],
      ["Mongolie, la vallée des ours", "112872-000-A/mongolie-la-vallee-des-ours", "2027-05-20", "La taïga, à la frontière sibérienne. 1 h 28."],
      ["Mongolie, l'homme qui aimait les chevaux", "117728-005-A/360-reportage", "2027-07-23", "La place du cheval chez les nomades. 32 min."]
    ],
    voir: ["Une balade à 360° dans la steppe et sous une yourte."], vr: "Mongolia steppe yurt 360 VR",
    sentir: ["Du cèdre sur mouillette, pour évoquer le bois d'un poêle.", ["Huile essentielle de cèdre sur Aroma-Zone", AF + "huile-essentielle-cedre-de-latlas-bio-aroma-zone"]], he: 1,
    ambiance: { "Lumière": "basse, façon poêle", "Température": "un peu plus frais, avec un plaid", "Son": "vent de la steppe", "Toucher et table": "chaussons de laine, bols, coussins au sol", "Langue": "sain bain uu (bonjour), bayarlalaa (merci)", "Geste": "jouer aux dés ou aux osselets" },
    courses: { "Cuisine": ["Farine de blé", "Bœuf ou agneau haché", "Oignon, ail, sel, poivre", "Thé noir, lait, sel", "Infusion d'argousier"], "Ambiance": ["Huile essentielle de cèdre", "Un cuit-vapeur, si vous n'en avez pas"] },
    prep: [[0, "Préparer la pâte des buuz et la laisser reposer 30 minutes"]]
  },

  MA: {
    titre: "Escale au Maroc", ville: "Fès", intro: "Une soirée dans un patio de Fès, porte close sur la médina.", c: "#7A2E1D", s: "#E8794A",
    d: `<path d="M56 104V10H184V104H156V66A38 38 0 1 0 84 66V104Z" fill="#fff"/><circle cx="120" cy="56" r="16" fill="#F0B541"/><path d="M96 104V92H144V104Z" fill="#F0B541"/><path d="M66 20h8v8h-8zM166 20h8v8h-8zM66 36h8v8h-8zM166 36h8v8h-8z" fill="#7A2E1D"/>`,
    lire: [
      ["<em>La Boîte à merveilles</em>, d'Ahmed Sefrioui (1954) : la vie d'une maison de Fès, vue par un enfant de six ans."],
      ["<em>Rêves de femmes</em>, de Fatima Mernissi : une enfance dans un harem de Fès, dans les années 1940."],
      ["<em>La Nuit sacrée</em>, de Tahar Ben Jelloun, prix Goncourt 1987 : une femme élevée comme un garçon reprend sa vie."],
      ["<em>Le Pain nu</em>, de Mohamed Choukri : une jeunesse de misère à Tanger. Très cru."]
    ],
    gouter: ["Tajine de poulet au citron confit et aux olives, avec du pain pour saucer."],
    boire: ["Thé vert à la menthe, versé de haut pour le faire mousser ; le soir, une infusion de verveine."],
    ecouter: [
      ["<em>Ba Yourki</em>, du maître gnaoua Mahmoud Guinia : voix, luth guembri et crotales. Extrait de l'album <em>Colours of the Night</em>.", ["Titre sur Spotify", "https://open.spotify.com/track/5s9XYQX25gjRmr3FuGxolq"]],
      ["<em>Handmade</em>, de Hindi Zahra (2010) : folk et blues, en anglais et en berbère.", ["Album sur Spotify", SP + "3O27Ua3B2AdRId0pvaclBQ"]],
      ["<em>Soul of Morocco</em>, d'Oum (2013) : une voix chaude, entre jazz et musiques du désert.", ["Album sur Spotify", SP + "5vhFyr2dzXQBMFPcQs55ji"]]
    ],
    regarder: [
      ["<em>Le Bleu du caftan</em>, de Maryam Touzani (2022), dans l'atelier d'un tailleur de la médina de Salé."],
      ["<em>Adam</em>, de Maryam Touzani (2019) : deux femmes et une petite boulangerie de Casablanca."],
      ["<em>Haut et fort</em>, de Nabil Ayouch (2021) : des adolescents de Casablanca apprennent le rap."],
      ["<em>Ali Zaoua, prince de la rue</em>, de Nabil Ayouch (2000) : des enfants des rues et un rêve de marin."]
    ],
    arte: [
      ["Maroc, les femmes de la vallée des roses", "131009-000-A/maroc-les-femmes-de-la-vallee-des-roses", "2027-12-22", "La récolte de la rose de Damas, au printemps. 44 min."],
      ["Voyage en cuisine : le tajine", "119582-112-A/voyage-en-cuisine", "2028-06-16", "À regarder avant de cuisiner le vôtre. 31 min."],
      ["Bienvenue à Tanger ! La ville des rêves", "122157-002-A/bienvenue-a-tanger-la-ville-des-reves", "2027-05-16", "Le port des peintres et des écrivains. 44 min."],
      ["Bienvenue à Marrakech !", "115009-000-A/bienvenue-a-marrakech", "2027-03-21", "La ville ocre, au pied de l'Atlas. 44 min."]
    ],
    voir: ["Une marche à 360° dans la médina de Fès, puis une nuit dans les dunes de Merzouga."], vr: "Fes Morocco medina 360 VR",
    sentir: ["De la fleur d'oranger, au moment du thé. Une cuillère d'eau de fleur d'oranger dans un bol d'eau tiède suffit aussi.", ["Brume Fleur d'oranger sur Aroma-Zone", AF + "brume-de-soin-parfumee-fleur-doranger"]],
    ambiance: { "Lumière": "lanterne ajourée ou bougies, ombres sur les murs", "Température": "douce", "Son": "fontaine et oiseaux d'un patio", "Toucher et table": "plateau en métal, petits verres, coussins, plat partagé", "Langue": "salam (bonjour), choukran (merci), bsaha (à votre santé)", "Geste": "servir le thé en levant la théière" },
    courses: { "Cuisine": ["Cuisses de poulet", "Citrons confits et olives vertes", "Oignons, ail, coriandre, persil", "Gingembre, curcuma, cumin, safran", "Pain rond ou semoule", "Thé vert gunpowder, menthe fraîche, sucre", "Verveine"], "Ambiance": ["Fleur d'oranger (parfum ou eau de cuisine)"] },
    prep: [[0, "Lancer le tajine 1 h 30 avant de passer à table, à feu doux"]]
  },
  IT: {
    titre: "Escale en Italie", ville: "Naples", intro: "Une soirée à Naples, fenêtre ouverte sur la baie.", c: "#24407A", s: "#F4D03F",
    d: `<circle cx="178" cy="34" r="20" fill="#F4D03F"/><path d="M14 92L84 34Q92 42 102 40Q112 44 120 34L196 92Z" fill="#fff"/><path d="M168 92H214L206 102H176ZM190 90V62L210 86H190Z" fill="#F4D03F"/>`,
    lire: [
      ["<em>L'Amie prodigieuse</em>, d'Elena Ferrante : deux filles dans un quartier pauvre de Naples, dans les années 1950."],
      ["<em>Montedidio</em>, d'Erri De Luca : un garçon de treize ans, un boomerang et un quartier de Naples. Court et lumineux."],
      ["<em>La Peau</em>, de Curzio Malaparte : Naples en 1943, à l'arrivée des Américains. Féroce."],
      ["<em>Gomorra</em>, de Roberto Saviano : l'enquête sur la Camorra."]
    ],
    gouter: ["Spaghetti alla puttanesca : tomate, olives, câpres et anchois."],
    boire: ["Un café très serré ; le soir, un petit limoncello glacé ou une infusion de citron."],
    ecouter: [
      ["<em>Nero a metà</em>, de Pino Daniele (1980) : la chanson napolitaine rencontre le blues.", ["Album sur Spotify", SP + "6QyOTma5ECfOpdVXlIKNre"]],
      ["<em>Tu vuò fà l'americano… e altri successi</em>, de Renato Carosone : les succès napolitains des années 1950.", ["Album sur Spotify", SP + "7oXJiP6fFMxvIzG1te0wHB"]],
      ["<em>Bar Mediterraneo</em>, de Nu Genea (2022) : du funk ensoleillé, chanté en napolitain.", ["Album sur Spotify", SP + "1PBw30oj8VdileUpLUzhhS"]]
    ],
    regarder: [
      ["<em>Le Facteur (Il postino)</em>, de Michael Radford (1994), avec Massimo Troisi, tourné en partie sur l'île de Procida."],
      ["<em>L'Or de Naples</em>, de Vittorio De Sica (1954) : des histoires de quartier, avec Sophia Loren en pizzaïola."],
      ["<em>Voyage en Italie</em>, de Roberto Rossellini (1954) : un couple se défait entre Naples et Pompéi."],
      ["<em>La Main de Dieu</em>, de Paolo Sorrentino (2021) : sa jeunesse à Naples, au temps de Maradona."]
    ],
    arte: [
      ["Invitation au voyage : Naples", "120083-063-A/invitation-au-voyage", "2027-04-02", "<em>L'Amie prodigieuse</em>, les chansons, la ville. 46 min."],
      ["Baïes, l'Atlantide romaine", "120857-000-A/baies-l-atlantide-romaine", "2027-02-28", "Une ville de plaisir engloutie, près du Vésuve. 54 min."],
      ["Vivre sur un supervolcan en Italie", "118267-002-A/arte-regards", "2029-04-01", "Les champs Phlégréens, aux portes de Naples. 31 min."],
      ["Voyage en cuisine : la pizza napolitaine", "119582-047-A/voyage-en-cuisine", "2028-03-03", "L'originale. 31 min."]
    ],
    voir: ["Une visite à 360° de Pompéi, au pied du Vésuve."], vr: "Pompeii 360 VR",
    sentir: ["Du citron de Sicile à l'apéritif : un zeste frotté entre les doigts, ou une goutte sur mouillette.", ["Citron de Sicile sur Aroma-Zone", AF + "huile-essentielle-citron-aroma-zone"]], he: 1,
    ambiance: { "Lumière": "franche et dorée, puis bougies", "Température": "un peu plus chaud", "Son": "scooters, voix et vaisselle d'une ruelle", "Toucher et table": "nappe à carreaux, citrons dans un saladier", "Langue": "ciao (salut), grazie (merci), salute (santé)", "Geste": "une partie de scopa, le jeu de cartes italien" },
    courses: { "Cuisine": ["Spaghetti", "Tomates pelées en boîte", "Olives noires, câpres, filets d'anchois", "Ail, piment, persil, huile d'olive", "Café moulu fin", "Citrons non traités", "Limoncello (facultatif)"], "Ambiance": ["Huile essentielle de citron, ou les zestes", "Jeu de cartes italiennes (facultatif)"] },
    prep: [[1, "Mettre le limoncello et les petits verres au congélateur"]]
  },
  IS: {
    titre: "Escale en Islande", ville: "les fjords de l'Ouest", billet: "Fjords de l'Ouest", intro: "Une veillée dans les fjords de l'Ouest, pendant qu'il neige dehors.", c: "#173B4D", s: "#6FD6B4",
    d: `<path d="M10 40Q50 6 90 30T170 22T232 34Q190 40 160 42T86 50T10 40Z" fill="#6FD6B4"/><path d="M14 104L66 50L98 80L140 44L226 104Z" fill="#fff"/><path d="M104 104V88L118 76L132 88V104Z" fill="#D8482F"/><path d="M115 92h6v7h-6z" fill="#FFE08A"/>`,
    lire: [
      ["<em>Entre ciel et terre</em>, de Jón Kalman Stefánsson : des pêcheurs de morue, la nuit polaire, et un poème qui coûte une vie."],
      ["<em>Miss Islande</em>, d'Auður Ava Ólafsdóttir : dans les années 1960, une jeune femme veut écrire, on veut l'élire miss."],
      ["<em>La Cité des jarres</em>, d'Arnaldur Indriðason : une enquête du commissaire Erlendur, sous la pluie de Reykjavik."],
      ["<em>La Cloche d'Islande</em>, de Halldór Laxness, prix Nobel 1955 : une grande fresque du XVIIIe siècle."]
    ],
    gouter: ["Plokkfiskur : cabillaud et pommes de terre écrasés dans une sauce blanche, avec du pain de seigle beurré."],
    boire: ["Du café filtre, en grande quantité ; le soir, une infusion de thym."],
    ecouter: [
      ["<em>Ágætis byrjun</em>, de Sigur Rós (1999), à écouter lumières éteintes.", ["Album sur Spotify", SP + "1DMMv1Kmoli3Y9fVEZDUVC"]],
      ["<em>Homogenic</em>, de Björk (1997) : des cordes et des rythmes volcaniques.", ["Album sur Spotify", SP + "0HMsmYvoT1h2x1C4di5faf"]],
      ["<em>Island Songs</em>, d'Ólafur Arnalds (2016) : enregistré dans différents lieux de l'île.", ["Album sur Spotify", SP + "5CcftaBCfWfGMRnF2MwDic"]]
    ],
    regarder: [
      ["<em>Béliers</em>, de Grímur Hákonarson (2015) : deux frères éleveurs, voisins, qui ne se parlent plus."],
      ["<em>Woman at War</em>, de Benedikt Erlingsson (2018) : une chef de chœur sabote des lignes électriques. Drôle et vif."],
      ["<em>Des chevaux et des hommes</em>, de Benedikt Erlingsson (2013) : la vie d'une vallée, vue par ses chevaux."],
      ["<em>Godland</em>, de Hlynur Pálmason (2022) : un prêtre danois traverse l'île à la fin du XIXe siècle."]
    ],
    arte: [
      ["Féerique Islande", "065798-000-A/feerique-islande", "2027-03-21", "La plus grande île volcanique du monde. 44 min."],
      ["Islande, la magie des laves de Reykjanes", "088420-012-A/des-volcans-et-des-hommes", "2029-12-31", "Les coulées de lave, près de Reykjavik. 27 min."],
      ["Islande : vivre avec la lave", "118265-025-A/arte-regards", "2030-01-06", "Le quotidien à Grindavik. 30 min."],
      ["En Islande, on sauve les macareux", "111750-001-A/arte-regards", "2029-02-01", "Le petit oiseau au bec coloré. 31 min."]
    ],
    voir: ["Des aurores boréales à 360°, puis la lagune glaciaire de Jökulsárlón."], vr: "Iceland northern lights 360 VR",
    sentir: ["Du pin sylvestre, pour l'air froid et le bois près du poêle.", ["Pin sylvestre sur Aroma-Zone", AF + "huile-essentielle-pin-sylvestre-aroma-zone"]], he: 1,
    ambiance: { "Lumière": "presque rien : une lampe et une bougie", "Température": "pièce fraîche, gros pull", "Son": "vent et ressac", "Toucher et table": "laine, chaussettes épaisses, grand bol fumant", "Langue": "halló (bonjour), takk (merci), skál (santé)", "Geste": "lire à voix haute, comme aux veillées d'autrefois" },
    courses: { "Cuisine": ["Dos de cabillaud", "Pommes de terre", "Oignon, beurre, farine, lait", "Pain de seigle", "Café à filtre", "Thym"], "Ambiance": ["Huile essentielle de pin sylvestre"] },
    prep: [[0, "Cuire les pommes de terre à l'avance : le plat se termine en 20 minutes"]]
  },
  IN: {
    titre: "Escale en Inde", ville: "Bombay", intro: "Une soirée à Bombay, entre la cuisine et le balcon.", c: "#6A1F4B", s: "#FF9E3D",
    d: `<circle cx="120" cy="42" r="38" fill="#FF9E3D"/><path d="M118 8h4v10h-4zM92 58Q88 40 104 32Q116 26 120 16Q124 26 136 32Q152 40 148 58ZM76 60H164V104H134V84Q134 74 120 68Q106 74 106 84V104H76ZM44 104V40L50 28L56 40V104ZM184 104V40L190 28L196 40V104Z" fill="#fff"/>`,
    lire: [
      ["<em>L'Équilibre du monde</em>, de Rohinton Mistry : quatre inconnus sous le même toit, en 1975. Un gros roman, à entamer bien avant le voyage."],
      ["<em>Les Enfants de minuit</em>, de Salman Rushdie : un enfant né à Bombay à l'instant même de l'indépendance."],
      ["<em>Le Dieu des Petits Riens</em>, d'Arundhati Roy : deux jumeaux, un drame et la moiteur du Kerala."],
      ["<em>Le Tigre blanc</em>, d'Aravind Adiga : la revanche d'un chauffeur. Drôle et noir."]
    ],
    gouter: ["Dal de lentilles corail, riz basmati et naans."],
    boire: ["Masala chai, thé noir au lait et aux épices ; le soir, un lait chaud au curcuma."],
    ecouter: [
      ["<em>Three Ragas</em>, de Ravi Shankar. Commencez par le <em>Raga Jog</em>, un raga du soir.", ["Album sur Spotify", SP + "43YJMEMJzfeuyMuRHs8R8s"]],
      ["<em>Call of the Valley</em>, de Shivkumar Sharma, Brijbhushan Kabra et Hariprasad Chaurasia : santour, guitare et flûte, la journée d'un berger.", ["Album sur Spotify", SP + "0fDzIMDhfPA8lgELDXMiuh"]],
      ["<em>Traveller</em>, d'Anoushka Shankar (2011) : le sitar rencontre le flamenco.", ["Album sur Spotify", SP + "4jFcBi0IeDLS4hY7X2eA4f"]]
    ],
    regarder: [
      ["<em>The Lunchbox</em>, de Ritesh Batra (2013) : une gamelle livrée à la mauvaise personne, et des lettres qui suivent."],
      ["<em>Salaam Bombay!</em>, de Mira Nair (1988) : la vie des enfants des rues de la ville."],
      ["<em>All We Imagine as Light</em>, de Payal Kapadia (2024), Grand Prix à Cannes : trois femmes dans le Bombay d'aujourd'hui."],
      ["<em>Le Salon de musique</em>, de Satyajit Ray (1958) : un seigneur ruiné donne un dernier concert."]
    ],
    arte: [
      ["Inde, le marché aux fleurs", "114619-007-A/marches-du-monde", "2028-01-20", "À Madurai, le jasmin est roi : à voir avec le parfum. 27 min."],
      ["Voyage en cuisine : le Bombay Duck", "126457-118-A/voyage-en-cuisine", "2029-06-29", "Le poisson séché des pêcheurs de la ville. 30 min."],
      ["Voyage en cuisine : le samosa", "126457-114-A/voyage-en-cuisine", "2029-06-21", "Avec un détour par le Crawford Market. 31 min."],
      ["Invitation au voyage : l'Inde", "132125-001-A/invitation-au-voyage", "2027-02-07", "Littérature, patrimoine et nature. 46 min."]
    ],
    voir: ["Une balade à 360° dans les rues de Bombay, ou le Taj Mahal au lever du jour."], vr: "Mumbai India 360 VR",
    sentir: ["Du jasmin à la tombée du jour ; quelques gousses de cardamome écrasées pendant que le thé infuse.", ["Jasmin sambac sur Aroma-Zone", AZ + "en/product/jasmine-sambac-absolute"]],
    ambiance: { "Lumière": "petites bougies posées partout", "Température": "un peu plus chaud", "Son": "rue animée, puis pluie de mousson", "Toucher et table": "tissu vif, plateau en métal, petits bols", "Langue": "namaste (bonjour), shukriya (merci)", "Geste": "dessiner un rangoli, motif de sol en poudre colorée ou en riz" },
    courses: { "Cuisine": ["Lentilles corail", "Oignon, ail, gingembre, tomates", "Cumin, curcuma, garam masala, coriandre", "Riz basmati et naans", "Thé noir, lait, cardamome, cannelle, clous de girofle"], "Ambiance": ["Parfum de jasmin", "Petites bougies"] },
    prep: [[14, "Si vous avez choisi L'Équilibre du monde, le commencer : plus de 700 pages"], [0, "Préparer le dal l'après-midi : il est meilleur réchauffé"]]
  },
  PE: {
    titre: "Escale au Pérou", ville: "Lima", intro: "Une soirée à Lima, face au Pacifique et dos aux Andes.", c: "#7B1E2B", s: "#F2674A",
    d: `<circle cx="66" cy="32" r="20" fill="#F2B33D"/><path d="M96 104L142 12Q150 6 156 18L200 104Z" fill="#fff"/><path d="M16 104V94H60V84H96V74H122V104Z" fill="#F2B33D"/><path d="M26 88h12v6H26zM68 76h12v8H68z" fill="#fff"/>`,
    lire: [
      ["<em>Les Fleuves profonds</em>, de José María Arguedas : un adolescent entre le monde quechua et celui des Blancs, dans les Andes."],
      ["<em>La Ville et les Chiens</em>, de Mario Vargas Llosa : les cadets d'un collège militaire de Lima."],
      ["<em>Avril rouge</em>, de Santiago Roncagliolo : un procureur enquête à Ayacucho pendant la Semaine sainte."],
      ["<em>Le Temple du Soleil</em>, d'Hergé : Tintin chez les Incas, pour une lecture en famille."]
    ],
    gouter: ["Ceviche de poisson blanc au citron vert, patate douce et maïs."],
    boire: ["Une chicha morada, boisson au maïs violet, si vous en trouvez, ou un jus d'ananas ; le soir, une infusion de citronnelle."],
    ecouter: [
      ["<em>Eco de Sombras</em>, de Susana Baca, grande voix afro-péruvienne.", ["Album sur Spotify", SP + "4XGLISdM0trVxq0V0gqsUI"]],
      ["<em>The Roots of Chicha 2</em>, compilation (2010) : la cumbia psychédélique péruvienne, guitares en avant.", ["Album sur Spotify", SP + "27W4MFIxPAAXGQnBlVVSnI"]],
      ["<em>Voice of the Xtabay</em>, d'Yma Sumac (1950) : une voix qui passe du grave au suraigu.", ["Album sur Spotify", SP + "5DEspvhf3vc7hhnEE2kuG0"]]
    ],
    regarder: [
      ["<em>Fausta (La teta asustada)</em>, de Claudia Llosa (2009), Ours d'or à Berlin. Un film grave, porté par le chant."],
      ["<em>Mon père (Retablo)</em>, d'Álvaro Delgado-Aparicio (2017) : un fils d'artisan découvre le secret de son père."],
      ["<em>Wiñaypacha</em>, d'Óscar Catacora (2017) : un vieux couple attend son fils, seul à 5 000 mètres. Tourné en langue aymara."],
      ["<em>Aguirre, la colère de Dieu</em>, de Werner Herzog (1972) : des conquistadors perdus sur un fleuve d'Amazonie."]
    ],
    arte: [
      ["Sur les traces de l'eau des Incas", "126226-000-A/sur-les-traces-de-l-eau-des-incas", "2027-04-17", "Un vieux réseau de canaux dans les Andes. 53 min."],
      ["La géographie sacrée des Incas", "072420-004-A/enquetes-archeologiques", "2029-12-31", "Avec l'archéologue Peter Eeckhout. 27 min."],
      ["Pérou, le marché aux souhaits", "114619-002-A/marches-du-monde", "2028-01-20", "À Puno, au bord du lac Titicaca. 27 min."],
      ["Voyage en cuisine : le ceviche", "119582-061-A/voyage-en-cuisine", "2028-03-16", "À regarder avant de préparer le vôtre. 31 min."]
    ],
    voir: ["Le Machu Picchu à 360°, dans la brume du matin."], vr: "Machu Picchu 360 VR",
    sentir: ["Du palo santo, bois sacré des forêts sèches du nord du pays.", ["Palo santo sur Aroma-Zone", AZ + "en/guide/palo-santo-essential-oil"]], he: 1,
    ambiance: { "Lumière": "claire pour le repas, puis très basse", "Température": "neutre, avec un châle", "Son": "vagues du Pacifique, puis vent des hauteurs", "Toucher et table": "tissu rayé, laine d'alpaga, bols en terre", "Langue": "hola (bonjour), gracias (merci), salud (santé) et sulpayki (merci en quechua)", "Geste": "tresser un bracelet de laine" },
    courses: { "Cuisine": ["Poisson blanc très frais (cabillaud, lieu, bar)", "Citrons verts (6 à 8)", "Oignon rouge, coriandre, piment", "Patate douce et maïs", "Jus d'ananas ou chicha morada", "Citronnelle à infuser"], "Ambiance": ["Palo santo", "Brins de laine colorés"] },
    prep: [[8, "Acheter le poisson et le congeler 7 jours : il sera mangé cru"], [1, "Décongeler le poisson au réfrigérateur"], [0, "Mariner le poisson 10 à 15 minutes, juste avant de servir"]]
  },
  SN: {
    titre: "Escale au Sénégal", ville: "Dakar", intro: "Une soirée à Dakar, du thé qui n'en finit pas.", c: "#14513F", s: "#F6B73C",
    d: `<circle cx="172" cy="46" r="32" fill="#F6B73C"/><path d="M84 104Q94 76 86 54Q70 52 58 38Q74 46 86 44Q80 26 66 20Q84 22 94 40Q96 20 90 8Q106 20 106 40Q118 22 136 18Q122 28 116 46Q130 46 144 36Q134 54 114 56Q108 78 120 104Z" fill="#fff"/><g fill="#fff"><circle cx="56" cy="36" r="10"/><circle cx="66" cy="18" r="11"/><circle cx="90" cy="10" r="9"/><circle cx="136" cy="17" r="11"/><circle cx="146" cy="35" r="9"/></g>`,
    lire: [
      ["<em>Une si longue lettre</em>, de Mariama Bâ (1979) : une veuve écrit à son amie d'enfance. Court et bouleversant."],
      ["<em>Les Bouts de bois de Dieu</em>, d'Ousmane Sembène : la grève des cheminots du Dakar-Niger, en 1947."],
      ["<em>L'Aventure ambiguë</em>, de Cheikh Hamidou Kane : un enfant entre l'école coranique et l'école française."],
      ["<em>Le Ventre de l'Atlantique</em>, de Fatou Diome : une sœur en France, un frère sur l'île, et le rêve de partir."]
    ],
    gouter: ["Poulet yassa : oignons fondants, citron et moutarde, avec du riz."],
    boire: ["Bissap, infusion froide d'hibiscus à la menthe ; le soir, l'ataya, thé vert à la menthe servi en trois fois, de plus en plus doux."],
    ecouter: [
      ["<em>Pirates Choice</em>, d'Orchestra Baobab : le Dakar des années 1980, avec une forte touche cubaine.", ["Album sur Spotify", SP + "2BHnjJOJuuwg5JGMgsEsND"]],
      ["<em>Egypt</em>, de Youssou N'Dour (2004) : sa voix avec un orchestre du Caire.", ["Album sur Spotify", SP + "6mXwkyIb7zdwsZ9OoQtB4f"]],
      ["<em>Djam Leelii</em>, de Baaba Maal et Mansour Seck : deux amis, deux guitares, le fleuve Sénégal.", ["Album sur Spotify", SP + "3fI60xJqLkfhnbAf907JsS"]]
    ],
    regarder: [
      ["<em>Atlantique</em>, de Mati Diop (2019), Grand Prix à Cannes : un amour, l'océan et des fantômes."],
      ["<em>La Noire de…</em>, d'Ousmane Sembène (1966) : une jeune Dakaroise employée à Antibes. Une heure, inoubliable."],
      ["<em>Touki Bouki</em>, de Djibril Diop Mambéty (1973) : deux amoureux, une moto et Paris en tête."],
      ["<em>Hyènes</em>, de Djibril Diop Mambéty (1992) : une femme très riche revient se venger de son village."]
    ],
    arte: [
      ["Nomade des mers : Sénégal, Dakar", "062238-002-A/nomade-des-mers-les-escales-de-l-innovation", "2029-10-31", "Une escale en catamaran, côté inventions simples. 27 min."],
      ["Sénégal : arbres de vie", "110701-000-A/senegal-arbres-de-vie-2022", "2052-10-24", "Ceux qui replantent la forêt. 13 min."],
      ["Voyage en cuisine : le poulet yassa", "119582-035-A/voyage-en-cuisine", "2028-01-30", "Votre plat du soir. 30 min."],
      ["Voyage en cuisine : le thiéboudiène", "119582-013-A/voyage-en-cuisine", "2027-12-08", "L'autre grand plat du pays, au poisson. 30 min."]
    ],
    voir: ["Une visite à 360° de l'île de Gorée, puis d'un marché de Dakar."], vr: "Dakar Senegal Gorée 360 VR",
    sentir: ["Du vétiver, racine à l'odeur de terre et de bois, au moment de l'ataya.", ["Vétiver sur Aroma-Zone", AF + "huile-essentielle-vetiver-aroma-zone"]], he: 1,
    ambiance: { "Lumière": "chaude, puis presque noire", "Température": "un peu plus chaud", "Son": "vagues et voix du quartier", "Toucher et table": "un seul grand plat partagé, natte ou tapis, tissu wax", "Langue": "salamalekum (bonjour), jërëjëf (merci)", "Geste": "transvaser le thé d'un verre à l'autre pour le faire mousser" },
    courses: { "Cuisine": ["Cuisses de poulet", "Oignons (1 kg)", "Citrons, moutarde, ail, piment", "Riz", "Fleurs d'hibiscus séchées", "Thé vert gunpowder, menthe fraîche, sucre"], "Ambiance": ["Huile essentielle de vétiver"] },
    prep: [[1, "Faire mariner le poulet et les oignons au frais"], [1, "Préparer le bissap et le garder au réfrigérateur"]]
  },
  VN: {
    titre: "Escale au Vietnam", ville: "Saïgon", intro: "Une soirée à Saïgon, au bruit de la pluie chaude.", c: "#1E4D3B", s: "#FF6B57",
    d: `<circle cx="120" cy="42" r="30" fill="#F2C230"/><path d="M18 92Q22 40 38 34Q56 32 62 92ZM160 92Q166 26 184 20Q204 24 212 92ZM60 92Q66 60 76 58Q88 60 90 92Z" fill="#fff"/><path d="M98 92H160L150 102H108Z" fill="#E4573D"/><path d="M116 92V76L130 66L144 76V92Z" fill="#E4573D"/><path d="M112 78L130 62L148 78Z" fill="#fff"/>`,
    lire: [
      ["<em>Terre des oublis</em>, de Duong Thu Huong : un homme que l'on croyait mort à la guerre revient au village."],
      ["<em>L'Amant</em>, de Marguerite Duras, prix Goncourt 1984 : Saïgon et le Mékong, à la fin des années 1920."],
      ["<em>Ru</em>, de Kim Thúy : de Saïgon au Québec, par petites touches. Court."],
      ["<em>Le Chagrin de la guerre</em>, de Bảo Ninh : la guerre vue par un ancien soldat du Nord."]
    ],
    gouter: ["Bò bún : vermicelles de riz, bœuf sauté à la citronnelle, herbes fraîches et cacahuètes."],
    boire: ["Café glacé au lait concentré ; le soir, un thé au lotus ou au jasmin."],
    ecouter: [
      ["<em>Dragonfly</em>, de Huong Thanh et Nguyên Lê (2001) : le chant vietnamien et le jazz.", ["Album sur Spotify", SP + "74byuumQiaciLl60cT0YDL"]],
      ["<em>Moon and Wind</em>, de Huong Thanh (1999) : son premier disque avec Nguyên Lê.", ["Album sur Spotify", SP + "2PhBTOPmIBmk7P2gPE5Ov8"]],
      ["<em>Magical Nights</em>, de Phương Tâm : surf, twist et soul dans le Saïgon de 1964 à 1966.", ["Album sur Spotify", SP + "06szfYCT8qEaxJZrqoZ12a"]]
    ],
    regarder: [
      ["<em>L'Odeur de la papaye verte</em>, de Tran Anh Hung (1993). Ce Saïgon a été reconstruit en studio, en région parisienne : déjà un voyage sans partir."],
      ["<em>À la verticale de l'été</em>, de Tran Anh Hung (2000) : trois sœurs à Hanoï."],
      ["<em>Cyclo</em>, de Tran Anh Hung (1995), Lion d'or à Venise : un jeune conducteur de cyclo-pousse à Saïgon. Dur."],
      ["<em>L'Arbre aux papillons d'or</em>, de Pham Thien An (2023) : un retour au village, en trois heures très lentes et très belles."],
      ["<em>Indochine</em>, de Régis Wargnier (1992), avec Catherine Deneuve, pour la baie d'Ha Long."]
    ],
    arte: [
      ["Voyage en cuisine : le pho", "119582-073-A/voyage-en-cuisine", "2028-04-09", "La soupe préférée des Vietnamiens. 30 min."],
      ["Voyage en cuisine : le nem", "119582-089-A/voyage-en-cuisine", "2028-05-11", "Le rouleau, et comment le réussir. 31 min."],
      ["Vietnam, des ponts pour sauver les singes", "111684-001-A/360-reportage", "2027-03-09", "Le douc, singe aux cinq couleurs. 32 min."],
      ["Vietnam", "RC-015017/vietnam", "2028-09-29", "La grande série d'histoire sur la guerre, éprouvante."]
    ],
    voir: ["La baie d'Ha Long à 360°, entre les pains de sucre."], vr: "Ha Long Bay Vietnam 360 VR",
    sentir: ["De la citronnelle : une tige fraîche écrasée en cuisine, ou une goutte sur mouillette.", ["Lemongrass sur Aroma-Zone", AF + "huile-essentielle-lemongrass-bio-aroma-zone"]], he: 1,
    ambiance: { "Lumière": "lampions ou guirlande", "Température": "un peu plus chaud", "Son": "pluie de mousson et scooters au loin", "Toucher et table": "baguettes, grands bols, herbes au centre de la table", "Langue": "xin chào (bonjour), cảm ơn (merci), dô ! (santé)", "Geste": "rouler soi-même un rouleau de printemps" },
    courses: { "Cuisine": ["Vermicelles de riz", "Bœuf à émincer", "Citronnelle fraîche, ail, échalotes", "Menthe, coriandre, salade, carotte, concombre", "Nuoc-mâm, citrons verts, cacahuètes", "Café et lait concentré sucré", "Thé au lotus ou au jasmin", "Galettes de riz"], "Ambiance": ["Huile essentielle de lemongrass, ou une tige fraîche"] },
    prep: [[0, "Mariner le bœuf une heure avec la citronnelle et l'ail"], [0, "Préparer le café à l'avance et des glaçons"]]
  },
  NZ: {
    titre: "Escale en Nouvelle-Zélande", ville: "Whangara", intro: "Une soirée à Whangara, sur la côte des baleines.", c: "#123F5C", s: "#8FD0E8",
    d: `<circle cx="184" cy="30" r="16" fill="#F2C230"/><path d="M112 96Q118 72 110 58Q96 38 62 36Q58 20 48 14Q82 10 102 24Q116 34 120 46Q124 34 138 24Q158 10 192 14Q182 20 178 36Q144 38 130 58Q122 72 128 96Z" fill="#fff"/><path d="M60 96Q80 84 100 94T140 94T180 96" fill="none" stroke="#8FD0E8" stroke-width="5" stroke-linecap="round"/>`,
    lire: [
      ["<em>La Baleine tatouée</em>, de Witi Ihimaera : à Whangara, une fillette maorie et l'ancêtre venu à dos de baleine."],
      ["<em>La Garden-party</em>, de Katherine Mansfield : des nouvelles fines comme de la porcelaine."],
      ["<em>Les Luminaires</em>, d'Eleanor Catton : la ruée vers l'or de 1866. Un très gros roman à énigmes."],
      ["<em>Un ange à ma table</em>, de Janet Frame : l'écrivaine raconte sa vie, de l'enfance pauvre à l'hôpital, puis aux livres."]
    ],
    gouter: ["Une tourte au bœuf et au fromage, la « mince and cheese pie », puis une pavlova aux kiwis."],
    boire: ["Un flat white, café au lait velouté ; le soir, de l'eau chaude au citron et au miel de manuka."],
    ecouter: [
      ["<em>Woodface</em>, de Crowded House (1991), pour <em>Weather with You</em>.", ["Album sur Spotify", SP + "1QSoW668F9DVj8Rk9azF7h"]],
      ["<em>Te Ao Mārama</em>, de Lorde (2021) : cinq chansons en langue maorie.", ["Album sur Spotify", SP + "0fPuf1jv42CH5okF6MjKmE"]],
      ["<em>Based on a True Story</em>, de Fat Freddy's Drop (2005) : dub et soul de Wellington.", ["Album sur Spotify", SP + "2X3zMA6ukFES6FKCcKHwQP"]]
    ],
    regarder: [
      ["<em>La Leçon de piano</em>, de Jane Campion (1993), Palme d'or : un piano posé sur une plage du bout du monde."],
      ["<em>Paï</em>, de Niki Caro (2002) : le film tiré de <em>La Baleine tatouée</em>, tourné à Whangara."],
      ["<em>Un ange à ma table</em>, de Jane Campion (1990) : la vie de Janet Frame."],
      ["<em>À la poursuite de Ricky Baker</em>, de Taika Waititi (2016) : un garçon et un vieil ours en cavale dans la forêt. Très drôle."]
    ],
    arte: [
      ["Invitation au voyage : la Nouvelle-Zélande", "120083-067-A/invitation-au-voyage", "2027-04-04", "Katherine Mansfield, les abeilles, une truite. 46 min."],
      ["Nouvelle-Zélande, le trésor des Maoris", "072419-014-A/les-maitres-des-abeilles", "2029-12-31", "Le miel aux vertus rares du cap Reinga. 26 min."],
      ["L'odyssée des baleines à bosse", "116868-000-A/l-odyssee-des-baleines-a-bosse", "2028-03-31", "Une jeune baleine et sa mère, des tropiques au grand Sud. 44 min."],
      ["Le dessous des cartes : la Nouvelle-Zélande", "114573-013-A/le-dessous-des-cartes", "2031-01-10", "Le pays, en cartes. 13 min."]
    ],
    voir: ["Le fjord de Milford Sound à 360°, vu d'un bateau ou du ciel."], vr: "Milford Sound New Zealand 360 VR",
    sentir: ["Du manuka, l'arbuste du miel, à l'odeur douce et boisée.", ["Manuka sur Aroma-Zone", AF + "huile-essentielle-manuka-aroma-zone"]], he: 1,
    ambiance: { "Lumière": "fin de journée, bleutée", "Température": "fraîche, avec un plaid en laine", "Son": "ressac et oiseaux de forêt", "Toucher et table": "laine, bois brut, galets", "Langue": "kia ora (bonjour, et aussi merci)", "Geste": "jouer aux figures de ficelle, le whai maori" },
    courses: { "Cuisine": ["Bœuf haché, oignon, bouillon", "Cheddar", "Pâte brisée et pâte feuilletée", "Blancs d'œufs, sucre, crème, kiwis", "Café et lait", "Miel de manuka, citron"], "Ambiance": ["Huile essentielle de manuka", "Un mètre de ficelle"] },
    prep: [[1, "Cuire la meringue de la pavlova et la laisser refroidir dans le four"], [0, "Garnir la pavlova au dernier moment"]]
  }
};
