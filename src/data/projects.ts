// Sources and attribution in docs/archivo.md. The first three projects appear on Home.
export const projects = [
  {
    photo: "salon",
    material: null,
    es: {
      slug: "salon-con-chimenea",
      title: "Salón con chimenea tallada",
      type: "Interiorismo",
      intro:
        "Una chimenea de piedra clara preside un salón con pavimento en damero.",
      body: "El marco de la chimenea reúne molduras rectas y relieves vegetales. En el suelo, una cenefa oscura delimita la zona de estar.",
    },
    en: {
      slug: "fireplace-salon",
      title: "Salon with a carved fireplace",
      type: "Interiors",
      intro: "A pale stone fireplace anchors a room with a chequered floor.",
      body: "Straight mouldings frame carved leaves around the hearth. A dark stone border marks out the seating area.",
    },
    fr: {
      slug: "salon-avec-cheminee",
      title: "Salon avec cheminée sculptée",
      type: "Intérieur",
      intro: "Une cheminée en pierre claire domine un salon au sol en damier.",
      body: "Des moulures droites encadrent les motifs végétaux du foyer. Au sol, une bande sombre délimite le coin salon.",
    },
  },
  {
    photo: "lavabo",
    material: null,
    es: {
      slug: "lavabo-doble",
      title: "Encimera de lavabo doble",
      type: "Baño",
      intro:
        "Dos lavabos blancos se encastran en una única encimera de piedra oscura.",
      body: "Los huecos ovalados dejan libre el espacio de apoyo entre las dos cubetas. Un pequeño copete de la misma piedra recorre la base del espejo.",
    },
    en: {
      slug: "double-basin",
      title: "Double basin vanity",
      type: "Bathroom",
      intro: "Two white basins sit in a single dark stone vanity top.",
      body: "The oval cutouts leave counter space between the bowls. A low upstand in matching stone runs along the mirror.",
    },
    fr: {
      slug: "double-vasque",
      title: "Plan double vasque",
      type: "Salle de bains",
      intro:
        "Deux vasques blanches sont encastrées dans un plan en pierre sombre.",
      body: "Les découpes ovales laissent une surface libre entre les vasques. Un dosseret assorti longe le miroir.",
    },
  },
  {
    photo: "baranda",
    material: null,
    es: {
      slug: "escalera-con-balaustres",
      title: "Escalera con balaustres",
      type: "Arquitectura",
      intro: "Una barandilla de piedra acompaña la pendiente de la escalera.",
      body: "La pieza de arranque se distingue por su remate en forma de gota. Los balaustres torneados sostienen el pasamanos inclinado.",
    },
    en: {
      slug: "baluster-staircase",
      title: "Staircase with stone balusters",
      type: "Architecture",
      intro: "A stone balustrade follows the pitch of the staircase.",
      body: "A teardrop finial crowns the newel post. Turned balusters support the sloping handrail.",
    },
    fr: {
      slug: "escalier-a-balustres",
      title: "Escalier à balustres",
      type: "Architecture",
      intro: "Une rampe en pierre suit la pente de l’escalier.",
      body: "Un ornement en forme de goutte coiffe le poteau de départ. Les balustres tournés portent la main courante.",
    },
  },
  {
    photo: "cocina",
    material: null,
    es: {
      slug: "fregadero-de-piedra",
      title: "Fregadero de piedra",
      type: "Cocina",
      intro: "Una cubeta clara entre pequeñas piezas de piedra y madera.",
      body: "El borde ancho del fregadero se ajusta al despiece de la encimera. Las esquinas interiores redondeadas suavizan la geometría del conjunto.",
    },
    en: {
      slug: "stone-sink",
      title: "Stone kitchen sink",
      type: "Kitchen",
      intro: "A pale basin set among small stone tiles and timber cabinets.",
      body: "The wide rim fits the tiled worktop. Rounded inner corners soften the rectangular shape.",
    },
    fr: {
      slug: "evier-en-pierre",
      title: "Évier en pierre",
      type: "Cuisine",
      intro:
        "Une cuve claire entre des carreaux de pierre et des meubles en bois.",
      body: "Le large rebord suit le calepinage du plan de travail. Les angles intérieurs arrondis adoucissent la forme rectangulaire.",
    },
  },
  {
    photo: "suelo3",
    material: null,
    es: {
      slug: "pavimento-con-tacos",
      title: "Pavimento con tacos oscuros",
      type: "Exterior",
      intro:
        "Un suelo en tonos cálidos con pequeñas inserciones de piedra oscura.",
      body: "Las piezas principales dejan espacio para los tacos cuadrados en los encuentros. La repetición de ese detalle ordena los distintos tonos del pavimento.",
    },
    en: {
      slug: "inlaid-paving",
      title: "Paving with dark insets",
      type: "Exterior",
      intro: "Warm stone paving punctuated by small dark squares.",
      body: "The corners of the main tiles leave space for square insets. Their repetition ties the varied stone colours together.",
    },
    fr: {
      slug: "dallage-a-cabochons",
      title: "Dallage à cabochons",
      type: "Extérieur",
      intro: "De petits carrés sombres ponctuent un dallage aux tons chauds.",
      body: "Les angles des dalles laissent place aux cabochons. Leur répétition relie les nuances de la pierre.",
    },
  },
];
export type Project = (typeof projects)[number];
