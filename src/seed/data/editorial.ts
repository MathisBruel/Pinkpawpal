/**
 * Contenus éditoriaux de départ (français) : problèmes, questions fréquentes, auteur,
 * catégories, article pilier, fiche d’identité. Textes inédits, issus de la maquette.
 */
import type { Locale } from '@/i18n/locales'

type L4 = Record<Exclude<Locale, 'fr'>, string>

export type SeedProblem = {
  key: string
  icon: string
  sortOrder: number
  label: string
  title: string
  symptoms: string
  enBref: string
  steps: string[]
  body: string
  products: number[]
  faqs: string[]
  slug: string
  slugs: L4
  labels: L4
  metaTitle?: string
}

export const problems: SeedProblem[] = [
  {
    key: 'larmes',
    metaTitle: 'Taches de larmes chat et chien : comment les enlever ?',
    icon: 'eye',
    sortOrder: 1,
    label: 'Taches de larmes autour des yeux',
    title: 'Comment enlever les taches de larmes chez le chat et le chien ?',
    symptoms: 'Coulures brunes au coin de l’œil, fréquentes chez les persans, les exotics et les chiens à poil blanc.',
    enBref:
      'Pour enlever les taches de larmes, nettoyez chaque jour le contour de l’œil avec une lotion douce sans alcool, séchez bien le poil, puis appliquez une poudre protectrice. Le poil déjà coloré s’éclaircit au fil des bains. Si l’œil est rouge, gonflé ou si l’écoulement apparaît soudainement, consultez un vétérinaire.',
    steps: [
      'Imbibez une compresse d’Eye & Facial Cleanser (N°2).',
      'Nettoyez de l’intérieur vers l’extérieur de l’œil, sans frotter, puis séchez.',
      'Appliquez une petite touche de Wink-Eye Powder (N°1) sous l’œil.',
      'Au bain, insistez sur la zone avec le shampooing blanchissant (N°5).',
    ],
    body: `## Pourquoi les taches de larmes apparaissent-elles ?
Chez les races à nez court, les larmes s’écoulent plus facilement sur le poil au lieu de partir par le canal lacrymal. À l’air, elles s’oxydent et colorent le pelage en brun ou en roux, surtout s’il est clair.

## Est-ce grave ?
Le plus souvent, non : c’est une question d’hygiène et d’esthétique. Un œil rouge, qui reste fermé, ou un écoulement jaune ou vert doit en revanche être vu par un vétérinaire.`,
    products: [3666, 3665, 3670],
    faqs: ['larmes-definitif', 'larmes-veto'],
    slug: 'taches-de-larmes',
    slugs: {
      en: 'tear-stains',
      it: 'macchie-lacrimali',
      es: 'manchas-lagrimales',
      de: 'traenenflecken',
    },
    labels: {
      en: 'Tear stains around the eyes',
      it: 'Macchie lacrimali intorno agli occhi',
      es: 'Manchas lagrimales alrededor de los ojos',
      de: 'Tränenflecken um die Augen',
    },
  },
  {
    key: 'jaune',
    metaTitle: 'Poil blanc qui jaunit (chien, chat) : que faire ?',
    icon: 'drop',
    sortOrder: 2,
    label: 'Poil blanc qui jaunit',
    title: 'Comment blanchir un poil blanc qui jaunit chez le chien ou le chat ?',
    symptoms: 'Pelage blanc ou crème terni ou jauni sur le museau, le menton, les pattes ou la culotte.',
    enBref:
      'Pour raviver un poil blanc qui jaunit, lavez votre chien ou votre chat avec un shampooing blanchissant sans javel, en insistant sur les zones jaunies. Pour les taches tenaces, mélangez une poudre détachante au shampooing. Terminez par un après-shampooing pour garder un poil doux, car un pelage abîmé retient davantage les salissures.',
    steps: [
      'Mouillez le pelage à l’eau tiède.',
      'Appliquez le Whitening Shampoo (N°5) sur les zones jaunies et massez.',
      'Taches tenaces : mélangez-le avec la Bling Bling Powder (N°9) et laissez poser.',
      'Rincez soigneusement, puis appliquez le Nourishing Conditioner (N°7).',
    ],
    body: `## Pourquoi le poil blanc jaunit-il ?
La salive, les larmes, la nourriture, l’urine ou la pollution colorent peu à peu la fibre du poil. Le sébum fixe ces salissures : un poil gras jaunit plus vite.

## À quelle fréquence utiliser un shampooing blanchissant ?
La fréquence dépend du pelage et du mode de vie de l’animal. Entre deux bains, un nettoyage local du museau et des pattes limite le jaunissement.`,
    products: [3670, 3674, 3668, 3672],
    faqs: ['blanchissant-couleur'],
    slug: 'poil-blanc-qui-jaunit',
    slugs: {
      en: 'yellowing-white-coat',
      it: 'pelo-bianco-ingiallito',
      es: 'pelo-blanco-amarillento',
      de: 'weisses-fell-vergilbt',
    },
    labels: {
      en: 'White coat turning yellow',
      it: 'Pelo bianco che ingiallisce',
      es: 'Pelo blanco que amarillea',
      de: 'Weißes Fell wird gelb',
    },
  },
  {
    key: 'gras',
    metaTitle: 'Poil gras et nœuds chez le chat : comment dégraisser ?',
    icon: 'comb',
    sortOrder: 3,
    label: 'Poil gras ou plein de nœuds',
    title: 'Comment dégraisser le poil d’un chat et éviter les nœuds ?',
    symptoms: 'Poil collant sur la queue, le cou ou le dos, nœuds qui reviennent vite, pelage qui sèche mal.',
    enBref:
      'Pour dégraisser le poil d’un chat ou d’un chien, appliquez une crème dégraissante sur poil sec avant de le mouiller, puis lavez et nourrissez le poil avec un après-shampooing. Après séchage, un spray de finition et un peigne en acier évitent la formation des nœuds. Ce soin concerne surtout les chats à poil long.',
    steps: [
      'Avant de mouiller : De-Greasing Cream (N°3) sur les zones grasses, à rebrousse-poil.',
      'Lavez avec votre shampooing habituel.',
      'Appliquez le Nourishing Conditioner (N°7), puis rincez.',
      'Après séchage : Grooming Spray (N°10) et peigne en acier.',
    ],
    body: `## Pourquoi le poil devient-il gras ?
Certains animaux produisent plus de sébum, en particulier sur la queue et le long du dos. Les chats à poil long, les mâles entiers et les animaux qui se toilettent moins sont les plus concernés.

## Pourquoi dégraisser avant de mouiller ?
L’eau glisse sur le sébum sans le dissoudre. Une crème travaillée sur poil sec se mélange au gras, qui part ensuite facilement au shampooing.`,
    products: [3668, 3672, 3667, 4574],
    faqs: [],
    slug: 'poil-gras-noeuds',
    slugs: {
      en: 'greasy-matted-coat',
      it: 'pelo-grasso-nodi',
      es: 'pelo-graso-nudos',
      de: 'fettiges-verfilztes-fell',
    },
    labels: {
      en: 'Greasy or matted coat',
      it: 'Pelo grasso o pieno di nodi',
      es: 'Pelo graso o lleno de nudos',
      de: 'Fettiges oder verfilztes Fell',
    },
  },
  {
    key: 'peau',
    metaTitle: 'Chat ou chien qui se gratte : quel shampooing choisir ?',
    icon: 'skin',
    sortOrder: 4,
    label: 'Peau qui gratte, pellicules',
    title: 'Quel shampooing choisir pour un chat ou un chien qui se gratte ?',
    symptoms: 'Démangeaisons, pellicules, poils qui tombent par plaques, peau sèche ou réactive.',
    enBref:
      'Pour un animal qui se gratte, choisissez un shampooing adapté à sa peau : un shampooing hypoallergénique pour une peau sensible, un shampooing antifongique en cas de pellicules ou de démangeaisons. Terminez par un rinçage qui élimine les résidus. Si les démangeaisons persistent ou si des plaques apparaissent, un avis vétérinaire est nécessaire.',
    steps: [
      'Peau sensible : Hypoallergenic Shampoo (N°4).',
      'Pellicules, démangeaisons : Skincare Shampoo (N°6), laissé poser 3 à 5 minutes.',
      'Dernier rinçage : Balancing Powder (N°11) diluée dans l’eau.',
    ],
    body: `## Pourquoi mon animal se gratte-t-il ?
Les causes sont nombreuses : parasites, allergie, peau sèche, déséquilibre de la flore cutanée ou résidus de produits mal rincés. Un shampooing adapté soulage la peau, mais ne remplace pas la recherche de la cause.

## Quand consulter un vétérinaire ?
Consultez si l’animal se gratte jusqu’à se blesser, si des croûtes ou des zones sans poils apparaissent, ou si les démangeaisons durent plus de quelques jours.`,
    products: [3671, 3669, 3675],
    faqs: [],
    slug: 'peau-qui-gratte',
    slugs: {
      en: 'itchy-skin',
      it: 'pelle-che-prude',
      es: 'piel-que-pica',
      de: 'juckende-haut',
    },
    labels: {
      en: 'Itchy skin, dandruff',
      it: 'Pelle che prude, forfora',
      es: 'Piel que pica, caspa',
      de: 'Juckende Haut, Schuppen',
    },
  },
  {
    key: 'oreilles',
    metaTitle: 'Nettoyer les oreilles du chat ou du chien : les gestes',
    icon: 'ear',
    sortOrder: 5,
    label: 'Oreilles sales ou qui sentent',
    title: 'Comment nettoyer les oreilles de son chat ou de son chien ?',
    symptoms: 'Cérumen foncé, odeur, animal qui secoue la tête ou se gratte les oreilles.',
    enBref:
      'Pour nettoyer les oreilles d’un chat ou d’un chien, versez quelques gouttes de lotion dans le conduit, massez doucement la base de l’oreille, laissez l’animal secouer la tête, puis essuyez le pavillon avec une compresse. N’utilisez jamais de coton-tige. Une oreille rouge, douloureuse ou qui coule doit être examinée par un vétérinaire.',
    steps: [
      'Une fois par semaine, versez quelques gouttes de Skin & Ear Cleanser (N°8) dans le conduit.',
      'Massez doucement la base de l’oreille pendant 30 secondes.',
      'Laissez l’animal secouer la tête, puis essuyez le pavillon avec une compresse.',
    ],
    body: `## Pourquoi nettoyer les oreilles ?
Le cérumen protège le conduit, mais il s’accumule chez certains animaux, surtout ceux aux oreilles poilues ou tombantes. Un excès favorise les odeurs et l’inconfort.

## Pourquoi éviter le coton-tige ?
Il pousse le cérumen au fond du conduit et peut blesser le tympan. La lotion et le massage suffisent à faire remonter les saletés.`,
    products: [3673],
    faqs: [],
    slug: 'oreilles-sales',
    slugs: {
      en: 'dirty-ears',
      it: 'orecchie-sporche',
      es: 'orejas-sucias',
      de: 'schmutzige-ohren',
    },
    labels: {
      en: 'Dirty or smelly ears',
      it: 'Orecchie sporche o maleodoranti',
      es: 'Orejas sucias o con olor',
      de: 'Schmutzige oder riechende Ohren',
    },
  },
  {
    key: 'terne',
    metaTitle: 'Pelage terne chat et chien : comment lui redonner l’éclat ?',
    icon: 'spark',
    sortOrder: 6,
    label: 'Pelage terne, peu de vitalité',
    title: 'Comment redonner de l’éclat à un pelage terne ?',
    symptoms: 'Poil sec, sans éclat, mue abondante, pelage qui manque de densité.',
    enBref:
      'Un pelage terne se soigne à la fois de l’extérieur et de l’intérieur. Au bain, un après-shampooing nourrissant redonne de la souplesse au poil. Dans la gamelle, un complément riche en protéines, en biotine et en oméga 3 peut aider le poil à repousser plus beau. Demandez conseil à votre vétérinaire en cas de doute.',
    steps: [
      'Gorgeous Coat & Muscles : protéines, biotine et oméga 3, chaque jour.',
      'Immunity Booster à la L-lysine, au quotidien, pour soutenir les défenses naturelles.',
      'Au bain : Nourishing Conditioner (N°7) pour nourrir le poil.',
      'Demandez conseil à votre vétérinaire en cas de doute.',
    ],
    body: `## Pourquoi le pelage devient-il terne ?
L’alimentation, la mue, l’âge, le stress ou une maladie peuvent ternir le poil. Un changement brutal de l’aspect du pelage mérite un avis vétérinaire.

## Combien de temps avant de voir un résultat ?
Le poil se renouvelle lentement : comptez plusieurs semaines de complément avant de constater une différence.`,
    products: [3676, 3677, 3672],
    faqs: [],
    slug: 'pelage-terne',
    slugs: {
      en: 'dull-coat',
      it: 'pelo-opaco',
      es: 'pelaje-sin-brillo',
      de: 'stumpfes-fell',
    },
    labels: {
      en: 'Dull coat, low vitality',
      it: 'Pelo opaco, poca vitalità',
      es: 'Pelaje sin brillo, poca vitalidad',
      de: 'Stumpfes Fell, wenig Vitalität',
    },
  },
]

export type SeedFaq = { key: string; rubric: string; question: string; answer: string; showOn?: string[]; order: number }

export const faqs: SeedFaq[] = [
  {
    key: 'ou-acheter',
    rubric: 'buy',
    order: 1,
    showOn: ['home', 'products'],
    question: 'Où acheter PinkPawPal en France ?',
    answer:
      'Chez Pet Beauty Store (petbeautystore.com), le distributeur exclusif de PinkPawPal en France. Chaque bouton « Acheter » de ce site mène directement à la bonne fiche produit.',
  },
  {
    key: 'commander-ici',
    rubric: 'buy',
    order: 2,
    question: 'Peut-on commander sur ce site ?',
    answer: 'Non, ce site sert à vous conseiller. Les boutons « Acheter » vous emmènent sur la boutique Pet Beauty Store.',
  },
  {
    key: 'authentiques',
    rubric: 'buy',
    order: 3,
    question: 'Les produits sont-ils authentiques ?',
    answer: 'Oui, Pet Beauty Store les importe directement du fabricant, en Thaïlande.',
  },
  {
    key: 'prix',
    rubric: 'shipping',
    order: 4,
    showOn: ['home', 'products'],
    question: 'Combien coûtent les produits PinkPawPal ?',
    answer: 'De 17,99 € à 75 € chez Pet Beauty Store. Les shampooings coûtent 21 € en petit format.',
  },
  {
    key: 'livraison-gratuite',
    rubric: 'shipping',
    order: 5,
    question: 'La livraison est-elle gratuite ?',
    answer: 'Oui, dès 69 € d’achat en France métropolitaine.',
  },
  {
    key: 'etranger',
    rubric: 'shipping',
    order: 6,
    question: 'Livrez-vous à l’étranger ?',
    answer: 'Oui, Pet Beauty Store livre dans tous les pays de l’Union européenne.',
  },
  {
    key: 'numeros',
    rubric: 'usage',
    order: 7,
    question: 'Pourquoi les produits PinkPawPal ont-ils un numéro ?',
    answer: 'Le numéro (N°1 à N°11) indique l’ordre d’utilisation pendant le bain et les soins.',
  },
  {
    key: 'chiens',
    rubric: 'usage',
    order: 8,
    showOn: ['home'],
    question: 'Les produits PinkPawPal conviennent-ils aux chiens ?',
    answer: 'Oui, tous les soins et compléments PinkPawPal conviennent aux chats comme aux chiens. Choisissez simplement le produit selon le pelage et le problème à traiter.',
  },
  {
    key: 'yeux-rouges',
    rubric: 'problems',
    order: 9,
    question: 'Mon animal a les yeux rouges, que faire ?',
    answer: 'Consultez un vétérinaire : les soins de toilettage ne remplacent pas un avis médical.',
  },
  {
    key: 'larmes-definitif',
    rubric: 'problems',
    order: 10,
    question: 'Les taches de larmes partent-elles pour de bon ?',
    answer:
      'Le poil déjà coloré s’éclaircit avec les bains et la repousse. Le nettoyage quotidien évite que les taches reviennent.',
  },
  {
    key: 'larmes-veto',
    rubric: 'problems',
    order: 11,
    question: 'Quand voir un vétérinaire pour des larmes ?',
    answer: 'Si l’œil est rouge, gonflé ou à moitié fermé, ou si l’écoulement change d’un coup.',
  },
  {
    key: 'blanchissant-couleur',
    rubric: 'usage',
    order: 12,
    question: 'Peut-on utiliser le shampooing blanchissant sur un poil de couleur ?',
    answer: 'Il est conçu pour les poils blancs et clairs, où son effet est visible.',
  },
  {
    key: 'chaton',
    rubric: 'usage',
    order: 12.5,
    showOn: ['products'],
    question: 'Peut-on utiliser les shampooings PinkPawPal sur un chaton ou un chiot ?',
    answer:
      'Oui, selon la marque, les shampooings N°4, N°5 et N°6 conviennent aux chatons, aux chiots et aux femelles gestantes. Pour un animal fragile ou malade, demandez d’abord l’avis de votre vétérinaire.',
  },
  {
    key: 'blanchissant-taille',
    rubric: 'usage',
    order: 13,
    question: 'Quelle taille de flacon choisir ?',
    answer: 'Le petit format suffit pour la maison. Les formats moyen et grand sont prévus pour les éleveurs et les toiletteurs.',
  },
  {
    key: 'revendeur',
    rubric: 'pros',
    order: 14,
    showOn: ['pros'],
    question: 'Comment devenir revendeur PinkPawPal ?',
    answer: 'Créez un compte professionnel sur Pet Beauty Store, le distributeur exclusif. Une fois le compte validé, vous accédez aux prix grossiste sur toute la gamme PinkPawPal.',
  },
  {
    key: 'compte-pro',
    rubric: 'pros',
    order: 13.5,
    showOn: ['pros'],
    question: 'Comment obtenir le tarif professionnel PinkPawPal ?',
    answer: 'Créez un compte professionnel sur petbeautystore.com. Après validation de votre activité (toilettage, élevage, commerce), les prix professionnels s’affichent sur la boutique.',
  },
  {
    key: 'qui-distribue',
    rubric: 'brand',
    order: 15,
    showOn: ['about', 'pros'],
    question: 'Qui distribue PinkPawPal en France ?',
    answer: 'Pet Beauty Store, à Angliers (Charente-Maritime), est le distributeur grossiste exclusif de PinkPawPal en France.',
  },
  {
    key: 'origine',
    rubric: 'brand',
    order: 16,
    showOn: ['about'],
    question: 'D’où vient la marque PinkPawPal ?',
    answer:
      'De Bangkok, en Thaïlande. Elle a été créée par Pattama Weeranon et Chate Ruengruglikit, éleveurs de chats persans et juges CFA.',
  },
]

export const productFaqs: Record<number, string[]> = {
  3670: ['blanchissant-couleur', 'chaton', 'blanchissant-taille'],
  3669: ['chaton'],
  3671: ['chaton'],
  3666: ['larmes-definitif', 'larmes-veto'],
  3665: ['larmes-definitif'],
  3677: ['chiens'],
}

export const author = {
  name: 'L’équipe Pet Beauty Store',
  slug: 'equipe-pet-beauty-store',
  role: 'Conseil en toilettage, distributeur exclusif PinkPawPal en France',
  bio: 'L’équipe de Pet Beauty Store, boutique spécialisée dans le toilettage à Angliers (Charente-Maritime), conseille chaque jour particuliers, éleveurs et toiletteurs. Elle importe et distribue la gamme PinkPawPal en France depuis la Thaïlande.',
}

export const categories = [
  { key: 'yeux', name: 'Yeux et taches de larmes', slug: 'yeux', order: 1 },
  { key: 'bain', name: 'Bain et pelage', slug: 'bain-et-pelage', order: 2 },
  { key: 'peau', name: 'Peau', slug: 'peau', order: 3 },
  { key: 'oreilles', name: 'Oreilles', slug: 'oreilles', order: 4 },
  { key: 'nutrition', name: 'Compléments et nutrition', slug: 'complements', order: 5 },
  { key: 'exposition', name: 'Expositions félines', slug: 'expositions', order: 6 },
]

/** Article pilier de la maquette. */
export const pillarArticle = {
  title: 'Taches de larmes chez le chat persan : que faire ?',
  metaTitle: 'Taches de larmes du chat persan : que faire ?',
  slug: 'taches-de-larmes-chat-persan',
  slugs: {
    en: 'tear-stains-persian-cat',
    it: 'macchie-lacrimali-gatto-persiano',
    es: 'manchas-lagrimales-gato-persa',
    de: 'traenenflecken-perserkatze',
  },
  category: 'yeux',
  problems: ['larmes', 'jaune'],
  products: [3666, 3665, 3670],
  enBref:
    'Chez le chat persan, les taches de larmes se traitent par un nettoyage quotidien : nettoyez le contour de l’œil avec une lotion douce sans alcool, séchez bien le poil, puis appliquez une poudre protectrice. Si l’œil est rouge, gonflé ou si l’écoulement est soudain, consultez un vétérinaire sans attendre.',
  keyPoints: [
    'Les taches viennent des larmes qui s’oxydent dans le poil.',
    'Un nettoyage doux chaque jour évite qu’elles s’installent.',
    'Le poil déjà coloré s’éclaircit avec les bains et la repousse.',
    'Un œil rouge ou un écoulement soudain justifient une visite chez le vétérinaire.',
  ],
  faqs: ['larmes-definitif', 'larmes-veto', 'yeux-rouges'],
  sources: [
    {
      title: 'Brachycephalia – a bastardisation of what makes cats special (Malik R., Sparkes A., Bessant C.)',
      publisher: 'Journal of Feline Medicine and Surgery',
      year: '2009',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11383017/',
    },
    {
      title: 'Eye Discharge (Epiphora) in Cats',
      publisher: 'VCA Animal Hospitals',
      year: 'consulté en décembre 2026',
      url: 'https://vcahospitals.com/know-your-pet/epiphora-in-cats',
    },
    {
      title: 'Conjunctivitis',
      publisher: 'Cornell Feline Health Center, Cornell University College of Veterinary Medicine',
      year: 'consulté en décembre 2026',
      url: 'https://vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/conjunctivitis',
    },
    {
      title: 'Fiches des produits Eye & Facial Cleanser et Wink-Eye Powder',
      publisher: 'PinkPawPal',
      year: '2026',
      url: 'https://www.pinkpawpal.com/product-page/eye-facial-cleanser',
    },
    {
      title: 'Fiches produits PinkPawPal',
      publisher: 'Pet Beauty Store',
      year: '2026',
      url: 'https://www.petbeautystore.com/fr/recherche?s=pinkpawpal',
    },
  ],
}

export const pillarBody = (productIds: Record<number, number>) => [
  {
    blockType: 'text',
    heading: 'Pourquoi le chat persan a-t-il des taches de larmes ?',
    citable: 'Chez le chat persan, les taches de larmes sont dues à la forme de la face, qui empêche les larmes de s’évacuer normalement.',
    content: `Chez les chats au nez court, comme le persan ou l’exotic shorthair, le canal lacrymal est souvent coudé ou comprimé. Les larmes débordent alors sur le poil au lieu de s’écouler vers le nez.

À l’air, elles s’oxydent et colorent le pelage en brun ou en roux. Le phénomène se voit surtout sur les robes blanches, crème ou silver.`,
  },
  {
    blockType: 'steps',
    heading: 'Quelle routine adopter chaque jour ?',
    items: [
      { title: 'Nettoyer', text: 'Imbibez une compresse de lotion pour les yeux et passez-la de l’intérieur vers l’extérieur, sans frotter.' },
      { title: 'Sécher', text: 'Séchez soigneusement le poil avec une compresse propre : l’humidité entretient les taches.' },
      { title: 'Protéger', text: 'Déposez une petite touche de poudre sous l’œil pour garder la zone sèche jusqu’au prochain soin.' },
    ],
  },
  {
    blockType: 'productCallout',
    heading: 'Les produits utilisés',
    note: 'La routine des yeux PinkPawPal tient en deux produits, numérotés dans l’ordre d’utilisation.',
    products: [productIds[3666], productIds[3665]],
  },
  {
    blockType: 'text',
    heading: 'Comment faire disparaître les taches déjà installées ?',
    content: `Le poil déjà coloré ne redevient pas blanc d’un coup. Il s’éclaircit au fil des bains avec un shampooing blanchissant, puis disparaît avec la repousse.

Au bain, insistez sur le contour des yeux avec le Whitening & Silky Shampoo (N°5), en évitant soigneusement l’œil.`,
  },
  {
    blockType: 'mistakes',
    heading: 'Les erreurs à éviter',
    items: [
      { text: 'Frotter fort ou utiliser des lingettes pour humains.' },
      { text: 'Couper le poil au ras de l’œil : il pique et fait pleurer davantage.' },
      { text: 'Laisser le poil humide après le nettoyage.' },
      { text: 'Utiliser un produit blanchissant près de l’œil.' },
    ],
  },
]

export const identity = {
  citableSentence: 'Pet Beauty Store est le distributeur grossiste exclusif de PinkPawPal en France.',
  activity: 'Soins de toilettage professionnels pour chats et chiens',
  origin: 'Bangkok, Thaïlande ; produits fabriqués dans l’usine de la marque',
  founders: [
    { name: 'Pattama Weeranon', nickname: 'Pat', role: 'Cofondatrice, éleveuse et juge CFA' },
    { name: 'Chate Ruengruglikit', role: 'Cofondateur, éleveur et juge CFA' },
  ],
  foundersSummary: 'Pattama Weeranon (Pat) et Chate Ruengruglikit, éleveurs et juges CFA',
  cattery: 'Pinkpawpal Persian & Exotic Cattery, enregistrée au CFA depuis 2012',
  specialty: 'Chats à poil long et d’exposition : contrôle du sébum, taches, structure du poil',
  distributorStatus: 'Distributeur grossiste exclusif PinkPawPal pour la France',
  delivery: 'Toute l’Union européenne ; offerte dès 69 € en France métropolitaine',
  rangeSummary: '16 références : 11 soins numérotés N°1 à N°11, 2 compléments, 3 outils',
  priceRange: 'De 17,99 € à 75 € (prix publics Pet Beauty Store, décembre 2026)',
  numbering:
    'Le numéro sur l’emballage indique l’ordre de la routine : 3 dégraisser, 4/5/6 laver, 9 détacher, 7 nourrir, 11 rincer et équilibrer, 10 finir ; 2 puis 1 pour les yeux ; 8 pour les oreilles.',
}
