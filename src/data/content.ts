export const MEDIA_ASSETS = {
  heroManuscript: '/src/assets/images/hero_manuscript_1798697282088.jpg',
  triptychForce: '/src/assets/images/triptych_force_1798697281767.jpg',
  triptychLight: '/src/assets/images/triptych_light_1798697283256.jpg',
  triptychCrown: '/src/assets/images/triptych_crown_1798697283416.jpg',
  souvenirPhoto: '/assets/aistudio/IMG_20261231_064457_683_77715c56.jpg',
  letterPhoto1: '/assets/aistudio/IMG_20261231_064500_398_72f19482.jpg',
  letterPhoto2: '/assets/aistudio/IMG_20261231_064454_563_fa2f3b70.jpg',
  letterPhoto3: '/assets/aistudio/IMG_20261231_064449_263_c2f223b7.jpg',
  letterPhoto4: '/assets/aistudio/IMG_20261231_064452_117_96f324b9.jpg',
} as const;

export const MOTHER_TITLE = 'Maman';
export const MOTHER_ROYAL_TITLE = 'La Reine de nos vies';

export const GRAND_LETTER_PARAGRAPHS: readonly string[] = [
  'Tu nous as donné la vie, et avec elle tu nous as appris à rester dignes lorsque le vent devient fort. Si nous devions compter tout ce que nous te devons, une existence entière ne suffirait pas. Chaque pas que nous avançons porte l’empreinte de ta patience, de ta voix douce et de la force tranquille que tu as toujours su garder pour nous tous.',
  'Nous voulons que tu saches aujourd’hui une vérité que nous gardons parfois trop silencieuse : nous voyons absolument tout. Chacun de nous voit tes efforts cachés, ces matins où tu te lèves avant tout le monde dès le Fajr pour veiller sur nous, cette fatigue que tu ranges derrière un sourire pudique pour que personne ne s’inquiète.',
  'Même lorsque nous ne disons rien, même lorsque la pudeur ou le quotidien nous empêchent de trouver les mots justes, nos yeux voient ce que tu portes sur tes épaules pour nous garantir un avenir meilleur. Nous entendons tes douas discrets pour notre réussite, nous sentons ta protection jusque dans les silences.',
  'Rien de ce que tu as donné ne s’est perdu. Chaque sacrifice accompli en silence a semé en nous une reconnaissance profonde, solide et irrévocable. Tu es le pilier vivant de notre maison, la lumière sereine qui éclaire encore nos nuits de doute et qui donne son sens à tout ce que nous bâtissons ensemble.',
  'Alors, au seuil de cette année 2027, nous gravons ici notre parole solennelle : un jour viendra, et nous travaillons chaque heure pour le rapprocher, où nous t’élèverons à la place royale qui te revient. Nous ferons de toi la plus belle, la plus fière et la plus heureuse des mères, entourée de paix, de baraka, d’honneur et d’un repos sincèrement mérité.',
  'En attendant ce grand jour, qu’Allah te préserve et te couvre de sa rahma, maman. Accorde-toi la tendresse que tu nous offres depuis tant d’années. Cette année 2027 est écrite pour toi, avec tout l’amour, le respect et la fierté de tes fils qui te doivent tout. Amine.',
];

export const MARGIN_NOTES: readonly { id: number; paragraphIndex: number; text: string }[] = [
  {
    id: 1,
    paragraphIndex: 0,
    text: 'Chaque réussite que nous touchons commence dans le silence de tes conseils.',
  },
  {
    id: 2,
    paragraphIndex: 2,
    text: 'Tes douas à l’aube sont le plus grand bouclier de toutes nos vies.',
  },
  {
    id: 3,
    paragraphIndex: 4,
    text: 'Notre parole ne changera jamais : un jour, c’est toi qui seras portée par notre fierté.',
  },
];

export interface SmallLetter {
  id: string;
  numeral: string;
  title: string;
  subtitle: string;
  paragraphs: readonly string[];
  closing: string;
  photo: string;
  photoAlt: string;
}

export const SMALL_LETTERS: readonly SmallLetter[] = [
  {
    id: 'silence',
    numeral: 'I',
    title: 'Ce que nous voyons en silence',
    subtitle: 'Tes efforts cachés et ta force quotidienne',
    paragraphs: [
      'Il y a des gestes que personne n’applaudit et que pourtant nous gardons tous gravés dans notre mémoire. La manière dont tu règles un souci avant même qu’il ne nous atteigne, la façon dont tu t’assures que chacun de nous a ce qu’il lui faut avant de penser à toi.',
      'Nous voyons quand ton corps réclame du repos mais que ton cœur refuse de lâcher. Ta force n’est jamais bruyante : elle est patiente, digne, constante, et c’est précisément pour cela qu’elle force notre respect immense.',
    ],
    closing: 'Merci d’être restée debout pour nous avec tant de grâce.',
    photo: MEDIA_ASSETS.letterPhoto1,
    photoAlt: 'Maman souriante vêtue d’une tenue émeraude dorée',
  },
  {
    id: 'inoubliable',
    numeral: 'II',
    title: 'Ce que nous n’oublierons jamais',
    subtitle: 'Tes douas, ta tendresse et ta présence',
    paragraphs: [
      'Nous n’oublierons jamais la chaleur de tes mains, la paix qui traverse la pièce dès que tu entres, ni la douceur de ta voix lorsque l’inquiétude serre nos cœurs.',
      'Nous gardons précieusement chacun de tes douas murmurés pour nous, chaque regard d’encouragement, chaque preuve d’amour offerte sans jamais rien demander en retour.',
    ],
    closing: 'Ton amour est le trésor le plus pur de nos existences.',
    photo: MEDIA_ASSETS.letterPhoto2,
    photoAlt: 'Portrait chaleureux de maman',
  },
  {
    id: 'parole',
    numeral: 'III',
    title: 'Notre parole pour demain',
    subtitle: 'La promesse de t’élever et de te rendre fière',
    paragraphs: [
      'Ce n’est pas un vœu en l’air ni une belle phrase écrite pour le passage à la nouvelle année. C’est un serment que nous portons ensemble chaque jour dans notre travail, dans notre discipline et dans nos choix.',
      'Un jour viendra, inchaAllah, où nous t’offrirons la douceur de ne plus porter ces fardeaux. Nous te couronnerons de sérénité, de joie et de fierté, pour que le monde voie à quel point tu as élevé tes fils avec grandeur.',
    ],
    closing: 'Tout ce que nous construisons portera ton nom et ton honneur.',
    photo: MEDIA_ASSETS.letterPhoto3,
    photoAlt: 'Maman rayonnante en tenue bazin doré et foulard assorti',
  },
  {
    id: 'fatigue',
    numeral: 'IV',
    title: 'Pour les jours de fatigue',
    subtitle: 'Des mots doux pour souffler et sourire',
    paragraphs: [
      'Si un jour de 2027 te semble trop lourd, reviens lire ces quelques lignes. Tu as le droit de t’asseoir, de fermer les yeux un instant, de poser le poids de la maison et de laisser la sakina t’envelopper.',
      'Tu as déjà tant donné, tant bâti, tant réussi. Respire doucement, souris à tout ce que tu as semé en nous, et souviens-toi que tu es profondément aimée et honorée par chacun de tes enfants.',
    ],
    closing: 'Repose ton cœur, maman. Nous veillons sur toi aussi.',
    photo: MEDIA_ASSETS.letterPhoto4,
    photoAlt: 'Maman en dentelle bleu royal et collier émeraude',
  },
];

export interface TriptychItem {
  numeral: string;
  title: string;
  caption: string;
  image: string;
  alt: string;
}

export const TRIPTYCH_ITEMS: readonly TriptychItem[] = [
  {
    numeral: 'I',
    title: 'La Force Silencieuse',
    caption: 'Celle qui tient debout sans jamais élever la voix, transformant chaque épreuve en abri sûr pour chacun de nous.',
    image: MEDIA_ASSETS.triptychForce,
    alt: 'Cruche en laiton martelé, linge de coton ivoire plié et jasmin blanc dans une lumière dorée',
  },
  {
    numeral: 'II',
    title: 'La Lumière Maternelle',
    caption: 'Tes douas discrets éclairent nos routes bien avant l’aube, comme une lanterne dorée que le vent ne peut éteindre.',
    image: MEDIA_ASSETS.triptychLight,
    alt: 'Lanterne en laiton allumée au crépuscule près de fleurs de jasmin sous un ciel émeraude',
  },
  {
    numeral: 'III',
    title: 'La Couronne Méritée',
    caption: 'Car chaque sacrifice accompli en silence prépare le jour lumineux où nous ferons de toi la plus fière et la plus heureuse des mères.',
    image: MEDIA_ASSETS.triptychCrown,
    alt: 'Couronne botanique dorée posée sur soie ivoire et velours émeraude parsemé de pétales de rose',
  },
];

export type SenegaleseSeason =
  | 'Saison sèche'
  | 'Fin de saison sèche'
  | 'Hivernage'
  | 'Fin d’hivernage';

export interface MonthPromise {
  month: string;
  number: string;
  season: SenegaleseSeason;
  title: string;
  promise: string;
}

export const TWELVE_PROMISES: readonly MonthPromise[] = [
  {
    month: 'Janvier',
    number: '01',
    season: 'Saison sèche',
    title: 'Le Souffle Paisible',
    promise: 'Que les alizés frais de janvier t’apportent un repos vrai et une année bénie qui commence dans la douceur.',
  },
  {
    month: 'Février',
    number: '02',
    season: 'Saison sèche',
    title: 'La Santé Solide',
    promise: 'Nous prions Allah pour que ton corps reste fort, léger et protégé, afin que tu avances avec sérénité.',
  },
  {
    month: 'Mars',
    number: '03',
    season: 'Saison sèche',
    title: 'La Fierté Partagée',
    promise: 'Que chaque effort que nous fournissons ensemble t’offre déjà des raisons concrètes de lever la tête avec fierté.',
  },
  {
    month: 'Avril',
    number: '04',
    season: 'Fin de saison sèche',
    title: 'La Tendresse du Soir',
    promise: 'Promesse de prendre davantage le temps de t’écouter, de rire près de toi et d’alléger tes journées.',
  },
  {
    month: 'Mai',
    number: '05',
    season: 'Fin de saison sèche',
    title: 'L’Évasion Méritée',
    promise: 'Nous souhaitons pour toi des instants choisis, un voyage béni ou une retraite paisible rien que pour ton plaisir.',
  },
  {
    month: 'Juin',
    number: '06',
    season: 'Fin de saison sèche',
    title: 'La Sakina du Cœur',
    promise: 'Lorsque la chaleur s’installe, que la fraîcheur d’un foyer calme et soudé entoure toujours ton sourire.',
  },
  {
    month: 'Juillet',
    number: '07',
    season: 'Hivernage',
    title: 'Les Pluies de Baraka',
    promise: 'Comme la première pluie bénie sur la terre du Sénégal, que la rahma et l’abondance descendent sur ta vie.',
  },
  {
    month: 'Août',
    number: '08',
    season: 'Hivernage',
    title: 'La Maison Protégée',
    promise: 'Qu’Allah veille sur chacun de tes enfants et garde ta demeure à l’abri de toute inquiétude.',
  },
  {
    month: 'Septembre',
    number: '09',
    season: 'Hivernage',
    title: 'La Récolte Annoncée',
    promise: 'Que tu voies grandir, comme une terre verdoyante, les fruits lumineux de toutes tes années de patience.',
  },
  {
    month: 'Octobre',
    number: '10',
    season: 'Fin d’hivernage',
    title: 'La Joie Tranquille',
    promise: 'Que l’air adouci d’octobre remplisse tes matins de paix intérieure et de bonnes nouvelles.',
  },
  {
    month: 'Novembre',
    number: '11',
    season: 'Fin d’hivernage',
    title: 'La Reconnaissance Vivante',
    promise: 'Promesse de ne plus laisser le silence cacher notre amour et de te dire merci plus souvent.',
  },
  {
    month: 'Décembre',
    number: '12',
    season: 'Fin d’hivernage',
    title: 'La Couronne de l’Année',
    promise: 'Que la fin de 2027 te trouve sereine, fière, heureuse et entourée de notre gratitude sans limite. Amine.',
  },
];

export const SECRET_MANUSCRIPT_PARAGRAPHS: readonly string[] = [
  'Il existe des vérités que nous n’osons parfois dire qu’en baissant la voix, tant elles sont grandes. Celle-ci est la plus vraie de toutes : si nous tenons debout aujourd’hui, c’est parce que tu as porté pour nous des poids que nous n’avions même pas la force de deviner.',
  'Nous voulons que tu gardes ce parchemin comme une promesse gravée dans l’or. Chaque matin où chacun de nous se lève pour avancer, tu es au centre de notre intention. Notre rêve le plus cher n’est pas seulement de réussir : c’est de te voir un jour sourire sans aucune fatigue dans le regard, fière de tes fils, honorée comme une reine.',
  'Ce jour arrive, inchaAllah, maman. Touche l’enveloppe ci-dessous et gratte ensuite la carte dorée qui garde notre serment le plus cher.',
];

export interface PrayerItem {
  id: string;
  text: string;
  category: 'Santé' | 'Paix' | 'Promesse' | 'Gratitude';
  done: boolean;
  createdAt: string;
}

export const INITIAL_PRAYERS: readonly PrayerItem[] = [
  {
    id: 'p1',
    text: 'Ya Allah, accorde à maman une santé solide, un sommeil apaisant et de longues années pleines de baraka.',
    category: 'Santé',
    done: false,
    createdAt: '2026-12-30',
  },
  {
    id: 'p2',
    text: 'Qu’Allah protège son cœur de toute inquiétude, lui accorde la sakina et allège les charges qu’elle porte en silence.',
    category: 'Paix',
    done: false,
    createdAt: '2026-12-30',
  },
  {
    id: 'p3',
    text: 'Qu’Allah nous donne la force et la sagesse de l’élever et d’en faire la plus fière et la plus heureuse des mères.',
    category: 'Promesse',
    done: false,
    createdAt: '2026-12-30',
  },
  {
    id: 'p4',
    text: 'Alhamdulillah pour chacun de ses douas discrets qui nous ouvrent des chemins de lumière.',
    category: 'Gratitude',
    done: true,
    createdAt: '2026-12-30',
  },
];
