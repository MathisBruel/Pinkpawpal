/**
 * Données de départ des 16 produits. Textes français rédigés pour ce site (jamais copiés de
 * petbeautystore.com ni de pinkpawpal.com). Les autres langues n’ont pour l’instant que le nom,
 * le slug, le lien d’achat et le texte alternatif : leur statut reste « À traduire ».
 * Prix, tailles et EAN viennent du webservice PrestaShop au moment du seed.
 */
import type { Locale } from '@/i18n/locales'

type L4 = Record<Exclude<Locale, 'fr'>, string>

export type SeedProduct = {
  pbsId: number
  number?: number
  rangeName: string
  family: string
  animals: ('cat' | 'dog')[]
  problems: string[]
  related: number[]
  sortOrder: number
  fr: {
    name: string
    slug: string
    cardText: string
    enBref: string
    benefits: string[]
    usage: string[]
    description: string[]
    actives: string
    freeFrom?: string
  }
  names: L4
  slugs: L4
  /** Libellés de taille FR quand ceux de PrestaShop ne conviennent pas (« T 1 » → « Petit »). */
  sizeLabels?: Record<string, string>
}

const sizesT = { 'T 1': 'Petit (T1)', 'T 2': 'Moyen (T2)', 'T 3': 'Grand (T3)' }

export const products: SeedProduct[] = [
  {
    pbsId: 3665,
    number: 1,
    rangeName: 'Wink-Eye Powder',
    family: 'yeux-oreilles',
    animals: ['cat', 'dog'],
    problems: ['larmes'],
    related: [3666, 3674, 3670],
    sortOrder: 10,
    fr: {
      name: 'Poudre anti-taches de larmes',
      slug: 'poudre-anti-taches-de-larmes-wink-eye-n1',
      cardText: 'Garde le contour de l’œil sec et net après le nettoyage.',
      enBref:
        'La Wink-Eye Powder N°1 de PinkPawPal est une poudre fine à la camomille qui s’applique sous l’œil, après le nettoyage. Elle garde le poil sec et limite l’apparition des coulures brunes chez les chats à face plate et les chiens à poil clair. Elle se vend chez Pet Beauty Store dès 19 €.',
      benefits: ['Garde le contour de l’œil sec', 'Limite la coloration du poil par les larmes', 'À la camomille, apaisante'],
      usage: [
        'Nettoyez d’abord le contour de l’œil avec l’Eye & Facial Cleanser (N°2).',
        'Séchez bien le poil avec une compresse.',
        'Déposez une petite touche de poudre sous l’œil avec un pinceau ou le bout du doigt, sans toucher l’œil.',
        'Retirez l’excédent au peigne fin.',
      ],
      description: [
        'Les larmes qui restent dans le poil s’oxydent à l’air et laissent une trace brune, surtout sur les pelages blancs ou crème. La Wink-Eye Powder agit comme une barrière : elle absorbe l’humidité restante et garde la zone sèche entre deux nettoyages.',
        'Elle termine la routine des yeux PinkPawPal, juste après le nettoyant N°2. Le petit modèle suffit pour un animal ; les formats moyen et grand sont pensés pour les élevages et les salons de toilettage.',
      ],
      actives: 'Camomille',
    },
    names: {
      en: 'Tear stain powder',
      it: 'Polvere anti-macchie lacrimali',
      es: 'Polvo antimanchas lagrimales',
      de: 'Puder gegen Tränenflecken',
    },
    slugs: {
      en: 'tear-stain-powder-wink-eye-n1',
      it: 'polvere-anti-macchie-lacrimali-wink-eye-n1',
      es: 'polvo-antimanchas-lagrimales-wink-eye-n1',
      de: 'puder-gegen-traenenflecken-wink-eye-n1',
    },
  },
  {
    pbsId: 3666,
    number: 2,
    rangeName: 'Eye & Facial Cleanser',
    family: 'yeux-oreilles',
    animals: ['cat', 'dog'],
    problems: ['larmes'],
    related: [3665, 3673, 3670],
    sortOrder: 11,
    fr: {
      name: 'Nettoyant yeux et visage',
      slug: 'nettoyant-yeux-et-visage-eye-facial-cleanser-n2',
      cardText: 'Nettoie le contour des yeux et la face au quotidien, sans alcool.',
      enBref:
        'L’Eye & Facial Cleanser N°2 de PinkPawPal est une lotion douce à la camomille, sans alcool, pour nettoyer chaque jour le contour des yeux et les plis du visage. Il retire les résidus de larmes avant qu’ils ne colorent le poil. C’est le produit le moins cher de la gamme, dès 17,99 €.',
      benefits: ['Nettoie sans piquer : sans alcool', 'Retire les résidus de larmes du poil', 'Convient aussi aux plis du visage'],
      usage: [
        'Chaque jour, imbibez une compresse de lotion.',
        'Passez-la de l’intérieur vers l’extérieur de l’œil, sans frotter.',
        'Nettoyez les plis du visage avec une autre compresse.',
        'Séchez bien, puis appliquez la Wink-Eye Powder (N°1) si besoin.',
      ],
      description: [
        'Chez les persans, les exotics et de nombreux chiens à poil blanc, les larmes coulent sur le poil et s’y accumulent. Un nettoyage doux et régulier est le premier geste contre les taches.',
        'La lotion N°2 est formulée sans alcool pour ne pas irriter la peau fine autour des yeux. Elle s’utilise aussi sur le museau et dans les plis du visage des races à face plate.',
      ],
      actives: 'Camomille',
      freeFrom: 'Alcool',
    },
    names: {
      en: 'Eye and face cleanser',
      it: 'Detergente per occhi e muso',
      es: 'Limpiador de ojos y rostro',
      de: 'Augen- und Gesichtsreiniger',
    },
    slugs: {
      en: 'eye-face-cleanser-n2',
      it: 'detergente-occhi-muso-n2',
      es: 'limpiador-ojos-rostro-n2',
      de: 'augen-gesichtsreiniger-n2',
    },
    sizeLabels: sizesT,
  },
  {
    pbsId: 3668,
    number: 3,
    rangeName: 'De-Greasing Cream',
    family: 'avant-bain',
    animals: ['cat', 'dog'],
    problems: ['gras'],
    related: [3672, 3675, 4574],
    sortOrder: 20,
    fr: {
      name: 'Crème dégraissante',
      slug: 'creme-degraissante-de-greasing-cream-n3',
      cardText: 'Première étape du bain : décolle le sébum et les taches grasses du pelage.',
      enBref:
        'La De-Greasing Cream N°3 de PinkPawPal s’applique avant le shampooing, sur poil sec ou mouillé. À l’huile de coco, elle décolle le sébum accumulé sur le cou, le menton, derrière les oreilles ou sur la queue, pour que le shampooing lave ensuite efficacement. C’est la première étape du bain PinkPawPal, dès 19,89 €.',
      benefits: ['Décolle le sébum avant le bain', 'Cible la queue, le cou et le dos', 'Prépare le poil au shampooing'],
      usage: [
        'Appliquez la crème sur les zones grasses ou tachées : cou, menton, derrière les oreilles, queue et arrière-train.',
        'Massez 3 à 5 minutes, à rebrousse-poil, jusqu’à ce que le gras se détache.',
        'Mouillez, puis lavez avec le shampooing adapté.',
      ],
      description: [
        'Les chats à poil long produisent souvent plus de sébum sur la queue et le long du dos. Le poil devient collant, terne et forme des nœuds. Un shampooing seul a du mal à éliminer ce gras.',
        'La crème N°3 se travaille sur poil sec : elle se mélange au sébum, qui part ensuite au rinçage. C’est le geste de base des éleveurs avant une exposition.',
      ],
      actives: 'Huile de coco',
    },
    names: { en: 'Degreasing cream', it: 'Crema sgrassante', es: 'Crema desengrasante', de: 'Entfettungscreme' },
    slugs: {
      en: 'degreasing-cream-n3',
      it: 'crema-sgrassante-n3',
      es: 'crema-desengrasante-n3',
      de: 'entfettungscreme-n3',
    },
    sizeLabels: sizesT,
  },
  {
    pbsId: 3669,
    number: 4,
    rangeName: 'Hypoallergenic Shampoo',
    family: 'shampooings',
    animals: ['cat', 'dog'],
    problems: ['peau'],
    related: [3672, 3675, 3671],
    sortOrder: 2,
    fr: {
      name: 'Shampooing hypoallergénique',
      slug: 'shampooing-hypoallergenique-n4',
      cardText: 'Lavage tout en douceur pour les peaux sensibles.',
      enBref:
        'Le Hypoallergenic Shampoo N°4 de PinkPawPal est le shampooing doux de la gamme, pour les chats et les chiens à peau sensible ou réactive. À la camomille, à l’huile de coco et à la vitamine E, il lave sans dessécher. Il coûte 21 € en petit format chez Pet Beauty Store.',
      benefits: ['Lave en douceur les peaux sensibles', 'Ne dessèche pas le poil', 'À la camomille et à la vitamine E'],
      usage: [
        'Mouillez entièrement le pelage à l’eau tiède.',
        'Appliquez le shampooing et faites mousser en massant jusqu’à la peau.',
        'Rincez abondamment, jusqu’à ce que l’eau soit claire.',
        'Terminez avec le Nourishing Conditioner (N°7).',
      ],
      description: [
        'Certaines peaux réagissent aux lavages trop fréquents ou aux formules trop riches en tensioactifs. Le N°4 est la base douce de la gamme PinkPawPal.',
        'Selon la marque, il convient aux chatons, aux chiots et aux femelles gestantes, et supporte des bains fréquents.',
      ],
      actives: 'Camomille, huile de coco, vitamine E',
    },
    names: {
      en: 'Hypoallergenic shampoo',
      it: 'Shampoo ipoallergenico',
      es: 'Champú hipoalergénico',
      de: 'Hypoallergenes Shampoo',
    },
    slugs: {
      en: 'hypoallergenic-shampoo-n4',
      it: 'shampoo-ipoallergenico-n4',
      es: 'champu-hipoalergenico-n4',
      de: 'hypoallergenes-shampoo-n4',
    },
    sizeLabels: sizesT,
  },
  {
    pbsId: 3670,
    number: 5,
    rangeName: 'Whitening & Silky Shampoo',
    family: 'shampooings',
    animals: ['cat', 'dog'],
    problems: ['jaune'],
    related: [3674, 3668, 3672, 3675],
    sortOrder: 1,
    fr: {
      name: 'Shampooing blanchissant',
      slug: 'shampooing-blanchissant-whitening-n5',
      cardText: 'Ravive les pelages blancs ou clairs ternis et atténue le jaunissement, sans javel.',
      enBref:
        'Le Whitening & Silky Shampoo N°5 de PinkPawPal est un shampooing pour chiens et chats à poil blanc ou clair qui jaunit. Au collagène, à l’huile de coco et au pois papillon, il ravive l’éclat et rend le poil doux. Il ne contient ni javel, ni parabènes, ni sulfates, ni silicone. Dès 21 €.',
      benefits: ['Redonne de l’éclat aux poils blancs et clairs', 'Poil doux, plus facile à brosser', 'Convient aux chats et aux chiens'],
      usage: [
        'Mouillez bien le pelage à l’eau tiède.',
        'Appliquez le shampooing en insistant sur les zones jaunies.',
        'Massez, puis rincez soigneusement.',
        'Taches tenaces : mélangez-le avec la Bling Bling Powder (N°9).',
      ],
      description: [
        'Le poil blanc jaunit avec la salive, les larmes, l’urine ou simplement le temps. Le N°5 ravive la couleur naturelle du pelage sans agent agressif.',
        'Il s’utilise seul pour l’entretien, ou associé à la poudre détachante N°9 sur les zones les plus marquées : museau, menton, pattes et culotte.',
      ],
      actives: 'Collagène, kératine, huile de coco, pois papillon',
      freeFrom: 'Javel, parabènes, sulfates, silicone',
    },
    names: {
      en: 'Whitening shampoo',
      it: 'Shampoo sbiancante',
      es: 'Champú blanqueador',
      de: 'Aufhellungsshampoo',
    },
    slugs: {
      en: 'whitening-shampoo-n5',
      it: 'shampoo-sbiancante-n5',
      es: 'champu-blanqueador-n5',
      de: 'aufhellungsshampoo-n5',
    },
    sizeLabels: sizesT,
  },
  {
    pbsId: 3671,
    number: 6,
    rangeName: 'Skincare Shampoo',
    family: 'shampooings',
    animals: ['cat', 'dog'],
    problems: ['peau'],
    related: [3675, 3669, 3672],
    sortOrder: 3,
    fr: {
      name: 'Shampooing antifongique',
      slug: 'shampooing-antifongique-skincare-n6',
      cardText: 'Assainit la peau, calme les démangeaisons et limite la perte de poils.',
      enBref:
        'Le Skincare Shampoo N°6 de PinkPawPal est le shampooing des peaux à problèmes : pellicules, démangeaisons et poils qui tombent. Ses extraits antifongiques d’origine naturelle assainissent la peau du chat ou du chien. Si les symptômes durent, un avis vétérinaire reste nécessaire. Il coûte 21 € en petit format.',
      benefits: ['Assainit la peau', 'Calme les démangeaisons', 'Limite les pellicules et la chute de poils'],
      usage: [
        'Mouillez le pelage à l’eau tiède.',
        'Appliquez le shampooing jusqu’à la peau, en insistant sur les zones concernées.',
        'Laissez poser 3 à 5 minutes, puis rincez abondamment.',
        'Dernier rinçage : Balancing Powder (N°11).',
      ],
      description: [
        'Pellicules, rougeurs légères ou poils qui tombent par plaques signalent souvent une peau déséquilibrée. Le N°6 nettoie en profondeur et aide la peau à retrouver son équilibre.',
        'Ce shampooing ne remplace pas un traitement : une plaque sans poils, une croûte ou une démangeaison forte doivent être montrées à un vétérinaire.',
      ],
      actives: 'Kératine, biotine, collagène, huile de coco, acide salicylique, noix de lavage, pois papillon',
    },
    names: {
      en: 'Antifungal shampoo',
      it: 'Shampoo antimicotico',
      es: 'Champú antifúngico',
      de: 'Antimykotisches Shampoo',
    },
    slugs: {
      en: 'antifungal-shampoo-skincare-n6',
      it: 'shampoo-antimicotico-skincare-n6',
      es: 'champu-antifungico-skincare-n6',
      de: 'antimykotisches-shampoo-skincare-n6',
    },
    sizeLabels: sizesT,
  },
  {
    pbsId: 3672,
    number: 7,
    rangeName: 'Nourishing Conditioner',
    family: 'finition',
    animals: ['cat', 'dog'],
    problems: ['gras'],
    related: [3670, 3675, 3667, 4574],
    sortOrder: 30,
    fr: {
      name: 'Après-shampooing nourrissant',
      slug: 'apres-shampooing-nourrissant-n7',
      cardText: 'Démêle, évite les nœuds et l’électricité statique, rend le poil souple et brillant.',
      enBref:
        'Le Nourishing Conditioner N°7 de PinkPawPal s’applique après le shampooing pour nourrir le poil des chats et des chiens. À l’huile de coco, il démêle, limite les nœuds et l’électricité statique, et laisse un pelage souple et brillant. Indispensable pour les poils longs, il coûte 21,50 € en petit format.',
      benefits: ['Démêle et limite les nœuds', 'Réduit l’électricité statique', 'Poil souple et brillant'],
      usage: [
        'Après le shampooing, essorez légèrement le pelage.',
        'Appliquez l’après-shampooing sur tout le poil, des racines aux pointes.',
        'Laissez poser quelques minutes.',
        'Rincez, puis passez à la Balancing Powder (N°11).',
      ],
      description: [
        'Un poil long lavé sans soin s’emmêle vite au séchage. L’après-shampooing gaine la fibre et facilite le peigne.',
        'Le N°7 est l’étape « nourrir » de la routine PinkPawPal. Il complète tous les shampooings de la gamme.',
      ],
      actives: 'Huile de coco',
    },
    names: {
      en: 'Nourishing conditioner',
      it: 'Balsamo nutriente',
      es: 'Acondicionador nutritivo',
      de: 'Pflegespülung',
    },
    slugs: {
      en: 'nourishing-conditioner-n7',
      it: 'balsamo-nutriente-n7',
      es: 'acondicionador-nutritivo-n7',
      de: 'pflegespuelung-n7',
    },
    sizeLabels: sizesT,
  },
  {
    pbsId: 3673,
    number: 8,
    rangeName: 'Skin & Ear Cleanser',
    family: 'yeux-oreilles',
    animals: ['cat', 'dog'],
    problems: ['oreilles'],
    related: [3666, 3665, 3669],
    sortOrder: 12,
    fr: {
      name: 'Nettoyant oreilles',
      slug: 'nettoyant-oreilles-skin-ear-cleanser-n8',
      cardText: 'Nettoie et désodorise le conduit auditif.',
      enBref:
        'Le Skin & Ear Cleanser N°8 de PinkPawPal est une lotion pour nettoyer les oreilles des chats et des chiens. À l’huile d’arbre à thé, elle dissout le cérumen et limite les odeurs. Si l’oreille est rouge, douloureuse ou si l’animal secoue souvent la tête, consultez un vétérinaire. Prix : 18 €.',
      benefits: ['Dissout le cérumen', 'Limite les mauvaises odeurs', 'À l’huile d’arbre à thé'],
      usage: [
        'Une fois par semaine, versez quelques gouttes de lotion dans le conduit de chaque oreille.',
        'Massez doucement la base de l’oreille pendant 30 secondes.',
        'Laissez l’animal secouer la tête.',
        'Essuyez le pavillon avec une compresse, sans enfoncer de coton-tige.',
      ],
      description: [
        'Le cérumen foncé et les odeurs sont fréquents chez les animaux aux oreilles poilues ou tombantes. Un nettoyage régulier garde le conduit propre et sain.',
        'La lotion N°8 s’utilise aussi sur les petites zones de peau à nettoyer. Elle ne soigne pas une otite : une oreille rouge ou douloureuse doit être examinée par un vétérinaire.',
      ],
      actives: 'Huile d’arbre à thé',
    },
    names: {
      en: 'Ear cleaner',
      it: 'Detergente per orecchie',
      es: 'Limpiador de oídos',
      de: 'Ohrreiniger',
    },
    slugs: {
      en: 'ear-cleaner-n8',
      it: 'detergente-orecchie-n8',
      es: 'limpiador-oidos-n8',
      de: 'ohrreiniger-n8',
    },
  },
  {
    pbsId: 3674,
    number: 9,
    rangeName: 'Bling Bling Powder',
    family: 'avant-bain',
    animals: ['cat', 'dog'],
    problems: ['jaune'],
    related: [3670, 3668, 3672, 3675],
    sortOrder: 21,
    fr: {
      name: 'Poudre détachante',
      slug: 'poudre-detachante-bling-bling-n9',
      cardText: 'Booste le shampooing blanchissant contre les taches tenaces. Sans javel ni SLS.',
      enBref:
        'La Bling Bling Powder N°9 de PinkPawPal est une poudre détachante qui se mélange au shampooing blanchissant N°5. Elle cible les taches tenaces sur les poils blancs : museau, menton, pattes. À l’allantoïne et à l’acide salicylique, sans javel ni SLS, elle coûte 21,50 € en petit format.',
      benefits: ['Cible les taches tenaces', 'Renforce le shampooing blanchissant', 'Sans javel ni SLS'],
      usage: [
        'Dans un bol, mélangez une dose de poudre à un peu de Whitening Shampoo (N°5).',
        'Appliquez le mélange sur les zones tachées du pelage mouillé.',
        'Laissez poser quelques minutes, en évitant les yeux.',
        'Rincez soigneusement.',
      ],
      description: [
        'Certaines taches résistent au simple shampooing : coulures sous les yeux, barbe colorée par la nourriture, pattes jaunies. La poudre N°9 concentre l’action détachante sur ces zones.',
        'Elle ne s’utilise pas seule : on la mélange toujours au shampooing blanchissant N°5.',
      ],
      actives: 'Allantoïne, acide salicylique',
      freeFrom: 'Javel, SLS',
    },
    names: {
      en: 'Stain remover powder',
      it: 'Polvere smacchiante',
      es: 'Polvo quitamanchas',
      de: 'Fleckenentferner-Puder',
    },
    slugs: {
      en: 'stain-remover-powder-bling-bling-n9',
      it: 'polvere-smacchiante-bling-bling-n9',
      es: 'polvo-quitamanchas-bling-bling-n9',
      de: 'fleckenentferner-puder-bling-bling-n9',
    },
    sizeLabels: sizesT,
  },
  {
    pbsId: 3667,
    number: 10,
    rangeName: 'Grooming Spray',
    family: 'finition',
    animals: ['cat', 'dog'],
    problems: ['gras'],
    related: [4574, 3672, 3675],
    sortOrder: 32,
    fr: {
      name: 'Spray de toilettage',
      slug: 'spray-de-toilettage-grooming-spray-n10',
      cardText: 'Spray de finition : volume, texture et démêlage facile au peigne.',
      enBref:
        'Le Grooming Spray N°10 de PinkPawPal est le spray de finition de la gamme. Vaporisé sur poil sec ou humide, il facilite le passage du peigne, donne du volume et de la tenue au pelage. À l’huile d’argan, il convient aux chats et aux chiens. Il coûte 18 € en petit format.',
      benefits: ['Facilite le démêlage au peigne', 'Donne du volume et de la tenue', 'À l’huile d’argan'],
      usage: [
        'Vaporisez à environ 20 cm du pelage, mèche par mèche.',
        'Passez le peigne dans le sens du poil, puis à rebrousse-poil pour le volume.',
        'Renouvelez sur les zones qui s’emmêlent.',
      ],
      description: [
        'Après le séchage, le poil long a besoin d’un dernier geste pour rester démêlé et prendre du volume. Le N°10 est ce geste de finition.',
        'Il s’utilise aussi entre deux bains, pour rafraîchir le pelage et faciliter le brossage quotidien.',
      ],
      actives: 'Huile d’argan',
    },
    names: { en: 'Grooming spray', it: 'Spray per toelettatura', es: 'Spray de aseo', de: 'Pflegespray' },
    slugs: {
      en: 'grooming-spray-n10',
      it: 'spray-toelettatura-n10',
      es: 'spray-aseo-n10',
      de: 'pflegespray-n10',
    },
    sizeLabels: sizesT,
  },
  {
    pbsId: 3675,
    number: 11,
    rangeName: 'Balancing Powder',
    family: 'finition',
    animals: ['cat', 'dog'],
    problems: ['peau'],
    related: [3672, 3670, 3671],
    sortOrder: 31,
    fr: {
      name: 'Poudre équilibrante',
      slug: 'poudre-equilibrante-balancing-powder-n11',
      cardText: 'Dernier rinçage du bain : retire les résidus et laisse un pelage léger et brillant.',
      enBref:
        'La Balancing Powder N°11 de PinkPawPal se dilue dans l’eau du dernier rinçage. Aux agrumes, elle élimine les résidus de shampooing et d’après-shampooing, équilibre la peau et laisse un pelage léger, brillant et qui sèche plus vite. Elle convient aux chats et aux chiens, dès 21,50 €.',
      benefits: ['Élimine les résidus de produits', 'Équilibre la peau', 'Pelage léger et brillant'],
      usage: [
        'Diluez la poudre dans une bassine d’eau tiède.',
        'Versez le mélange sur tout le pelage, après l’après-shampooing.',
        'Massez légèrement, puis essorez sans rincer à nouveau.',
        'Séchez comme d’habitude.',
      ],
      description: [
        'Des résidus de produits laissés dans le poil l’alourdissent et peuvent irriter la peau. Le dernier rinçage avec le N°11 les élimine.',
        'C’est l’étape « rincer et équilibrer » de la routine PinkPawPal, entre l’après-shampooing N°7 et la finition N°10.',
      ],
      actives: 'Extraits d’agrumes',
    },
    names: {
      en: 'Balancing powder',
      it: 'Polvere riequilibrante',
      es: 'Polvo equilibrante',
      de: 'Ausgleichspuder',
    },
    slugs: {
      en: 'balancing-powder-n11',
      it: 'polvere-riequilibrante-n11',
      es: 'polvo-equilibrante-n11',
      de: 'ausgleichspuder-n11',
    },
    sizeLabels: sizesT,
  },
  {
    pbsId: 3676,
    rangeName: 'Gorgeous Coat & Muscles',
    family: 'complements',
    animals: ['cat', 'dog'],
    problems: ['terne'],
    related: [3677, 3672, 3667],
    sortOrder: 40,
    fr: {
      name: 'Complément pelage et muscles',
      slug: 'complement-pelage-et-muscles-gorgeous-coat',
      cardText: 'Nourrit le pelage et la masse musculaire de l’intérieur.',
      enBref:
        'Gorgeous Coat & Muscles de PinkPawPal est un complément alimentaire en poudre pour chats et chiens. Riche en protéines, en biotine et en oméga 3, il nourrit le pelage de l’intérieur et soutient la masse musculaire. Il existe en 150 g et en 1 kg, dès 25 € chez Pet Beauty Store.',
      benefits: ['Nourrit le pelage de l’intérieur', 'Soutient la masse musculaire', 'Protéines, biotine et oméga 3'],
      usage: [
        'Animal de 1 à 4 kg : une demi-cuillère doseuse, deux fois par jour, mélangée à la ration.',
        'Animal de plus de 4 kg : une cuillère doseuse, deux fois par jour.',
        'Donnez-le chaque jour, sur plusieurs semaines : le poil se renouvelle lentement.',
        'Demandez conseil à votre vétérinaire si votre animal suit un régime particulier.',
      ],
      description: [
        'Un pelage terne ou sec traduit souvent des besoins nutritionnels mal couverts, en particulier pendant la mue, la croissance ou la préparation d’une exposition.',
        'Gorgeous Coat & Muscles complète l’alimentation avec des protéines, de la biotine et des oméga 3. Les effets sur le poil se voient après plusieurs semaines.',
      ],
      actives: 'Protéines, biotine, oméga 3',
    },
    names: {
      en: 'Coat and muscle supplement',
      it: 'Integratore per pelo e muscoli',
      es: 'Suplemento para pelaje y músculos',
      de: 'Ergänzungsmittel für Fell und Muskeln',
    },
    slugs: {
      en: 'coat-muscle-supplement-gorgeous-coat',
      it: 'integratore-pelo-muscoli-gorgeous-coat',
      es: 'suplemento-pelaje-musculos-gorgeous-coat',
      de: 'ergaenzungsmittel-fell-muskeln-gorgeous-coat',
    },
  },
  {
    pbsId: 3677,
    rangeName: 'Immunity Booster',
    family: 'complements',
    animals: ['cat', 'dog'],
    problems: ['terne'],
    related: [3676, 3666, 3669],
    sortOrder: 41,
    fr: {
      name: 'Complément immunité',
      slug: 'complement-immunite-immunity-booster',
      cardText: 'Complément quotidien à la L-lysine pour les défenses naturelles.',
      enBref:
        'L’Immunity Booster de PinkPawPal est un complément alimentaire à la L-lysine pour chats et chiens. Donné chaque jour, il contribue au bon fonctionnement des défenses naturelles, notamment en élevage, lors des périodes de stress et chez les animaux sujets aux troubles respiratoires. Il convient aussi aux chatons et aux chiots. Prix : 26,50 €.',
      benefits: ['À la L-lysine', 'Soutient les défenses naturelles', 'Chats et chiens, dès le plus jeune âge'],
      usage: [
        'Animal de 1 à 4 kg : une demi-cuillère doseuse (environ 60 mg), deux fois par jour.',
        'Animal de plus de 4 kg : une cuillère doseuse (environ 125 mg), deux fois par jour.',
        'Demandez l’avis de votre vétérinaire pour un animal malade ou sous traitement.',
      ],
      description: [
        'La L-lysine est un acide aminé couramment donné aux chats et aux chiens, en particulier dans les élevages et lors des changements (déménagement, exposition, arrivée d’un nouvel animal).',
        'L’Immunity Booster est un complément : il ne soigne pas une maladie. Un animal qui éternue, a les yeux qui coulent ou mange moins doit être vu par un vétérinaire.',
      ],
      actives: 'L-lysine',
    },
    names: {
      en: 'Immunity supplement',
      it: 'Integratore per l’immunità',
      es: 'Suplemento para la inmunidad',
      de: 'Ergänzungsmittel für das Immunsystem',
    },
    slugs: {
      en: 'immunity-supplement-immunity-booster',
      it: 'integratore-immunita-immunity-booster',
      es: 'suplemento-inmunidad-immunity-booster',
      de: 'ergaenzungsmittel-immunsystem-immunity-booster',
    },
  },
  {
    pbsId: 4574,
    rangeName: 'Peigne PinkPawPal',
    family: 'outils',
    animals: ['cat', 'dog'],
    problems: ['gras'],
    related: [3667, 3672, 3877],
    sortOrder: 50,
    fr: {
      name: 'Peigne de toilettage en acier',
      slug: 'peigne-de-toilettage-acier',
      cardText: 'Démêlage et finition des poils longs.',
      enBref:
        'Le peigne de toilettage PinkPawPal est un peigne en acier pour démêler et finir les pelages longs des chats et des chiens. Ses dents glissent jusqu’à la peau sans arracher le poil. Il existe en deux modèles, dès 32,30 € chez Pet Beauty Store, le distributeur exclusif en France.',
      benefits: ['Dents en acier, solides et lisses', 'Démêle jusqu’à la peau', 'Idéal pour les finitions'],
      usage: [
        'Vaporisez le Grooming Spray (N°10) sur les zones emmêlées.',
        'Peignez mèche par mèche, en partant des pointes puis en remontant vers la peau.',
        'Terminez à rebrousse-poil pour donner du volume.',
      ],
      description: [
        'Un peigne en acier est l’outil de base pour entretenir un poil long : il repère les nœuds que la brosse laisse passer.',
        'Le peigne PinkPawPal sert au démêlage quotidien comme à la finition avant une exposition.',
      ],
      actives: 'Acier',
    },
    names: {
      en: 'Steel grooming comb',
      it: 'Pettine in acciaio per toelettatura',
      es: 'Peine de aseo de acero',
      de: 'Pflegekamm aus Stahl',
    },
    slugs: {
      en: 'steel-grooming-comb',
      it: 'pettine-acciaio-toelettatura',
      es: 'peine-aseo-acero',
      de: 'pflegekamm-stahl',
    },
  },
  {
    pbsId: 3877,
    rangeName: 'Ball Tip Curved',
    family: 'outils',
    animals: ['cat', 'dog'],
    problems: [],
    related: [3878, 4574, 3667],
    sortOrder: 51,
    fr: {
      name: 'Ciseaux courbes à bouts ronds 4,5"',
      slug: 'ciseaux-courbes-bouts-ronds-ball-tip',
      cardText: 'Pointe boule pour les zones délicates : face, pattes.',
      enBref:
        'Les ciseaux Ball Tip Curved de PinkPawPal sont des ciseaux de toilettage courbes de 4,5 pouces, à pointes arrondies. En acier inoxydable 440C, ils permettent de couper en sécurité autour des yeux, de la face et des coussinets. Ils s’adressent aux toiletteurs et aux éleveurs, au prix de 75 €.',
      benefits: ['Pointes arrondies pour les zones délicates', 'Lame courbe pour les arrondis', 'Acier inoxydable 440C'],
      usage: [
        'Tenez toujours les pointes dirigées vers l’extérieur de l’animal.',
        'Utilisez la courbe pour arrondir les pieds et le contour de la face.',
        'Essuyez et huilez les lames après chaque utilisation.',
      ],
      description: [
        'Les zones fines – contour des yeux, coussinets, oreilles – demandent des ciseaux qui ne piquent pas. Les pointes boules évitent les blessures en cas de mouvement brusque.',
        'La lame courbe de 4,5 pouces donne des finitions arrondies et naturelles.',
      ],
      actives: 'Acier inoxydable 440C',
    },
    names: {
      en: 'Curved ball-tip scissors 4.5"',
      it: 'Forbici curve punta tonda 4,5"',
      es: 'Tijeras curvas punta redonda 4,5"',
      de: 'Gebogene Schere mit Kugelspitze 4,5"',
    },
    slugs: {
      en: 'curved-ball-tip-scissors',
      it: 'forbici-curve-punta-tonda',
      es: 'tijeras-curvas-punta-redonda',
      de: 'gebogene-schere-kugelspitze',
    },
  },
  {
    pbsId: 3878,
    rangeName: 'Sculpting Scissors',
    family: 'outils',
    animals: ['cat', 'dog'],
    problems: [],
    related: [3877, 4574, 3667],
    sortOrder: 52,
    fr: {
      name: 'Ciseaux sculpteurs 4,5"',
      slug: 'ciseaux-sculpteurs-sculpting-scissors',
      cardText: 'Effilage et finition naturelle des coupes.',
      enBref:
        'Les Sculpting Scissors de PinkPawPal sont des ciseaux sculpteurs de 4,5 pouces en acier inoxydable 440C. Leur lame crantée effile le poil pour fondre les démarcations et donner une finition naturelle aux coupes. Pensés pour les toiletteurs et les éleveurs, ils coûtent 75 € chez Pet Beauty Store.',
      benefits: ['Effile sans marquer', 'Finition naturelle des coupes', 'Acier inoxydable 440C'],
      usage: [
        'Coupez dans le sens de la pousse du poil.',
        'Travaillez par petites prises pour fondre les démarcations.',
        'Nettoyez et huilez les lames après usage.',
      ],
      description: [
        'Après une coupe aux ciseaux droits ou à la tondeuse, il reste souvent des marches visibles. Les ciseaux sculpteurs retirent une partie du poil seulement et adoucissent la transition.',
        'Leur format de 4,5 pouces les rend précis sur les petites zones : tête, pattes et finitions.',
      ],
      actives: 'Acier inoxydable 440C',
    },
    names: {
      en: 'Sculpting scissors 4.5"',
      it: 'Forbici modellanti 4,5"',
      es: 'Tijeras de esculpir 4,5"',
      de: 'Modellierschere 4,5"',
    },
    slugs: {
      en: 'sculpting-scissors',
      it: 'forbici-modellanti',
      es: 'tijeras-esculpir',
      de: 'modellierschere',
    },
  },
]

/** Chemins d’achat Pet Beauty Store par langue (tableau du cahier des charges). */
export const buyPaths: Record<number, Record<Locale, string>> = {
  3665: {
    fr: '/fr/talcs-et-craies-de-toilettage/3665-poudre-anti-taches-yeux-chien-chat-pinkpawpal-wink-eye.html',
    en: '/en/talcs-and-grooming-powders/3665-pinkpawpal-wink-eye-powder-anti-spot-powder-for-dogs-and-cats.html',
    it: '/it/talchi-e-polveri-per-la-cura/3665-pinkpawpal-wink-eye-powder-polvere-anti-macchie-per-cani-e-gatti.html',
    es: '/es/talcos-y-polvos-de-aseo/3665-pinkpawpal-wink-eye-powder-polvo-antimanchas-para-perros-y-gatos.html',
    de: '/de/talkum-und-pflegepuder/3665-pinkpawpal-wink-eye-puder-anti-pigmentflecken-puder-fuer-hunde-und-katzen.html',
  },
  3666: {
    fr: '/fr/soins-pour-les-yeux/3666-nettoyant-yeux-chien-chat-pinkpawpal-eye-facial-cleanser.html',
    en: '/en/eye-care/3666-pinkpawpal-eye-facial-cleanser-for-dogs-and-cats.html',
    it: '/it/cura-degli-occhi/3666-detergente-per-occhi-e-viso-pinkpawpal-per-cani-e-gatti.html',
    es: '/es/cuidado-de-ojos/3666-limpiador-de-ojos-y-rostro-pinkpawpal-para-perros-y-gatos.html',
    de: '/de/augenpflege/3666-pinkpawpal-augen-und-gesichtsreiniger-fuer-hunde-und-katzen.html',
  },
  3667: {
    fr: '/fr/conditionneurs-serums-et-demelants/3667-spray-toilettage-chien-chat-pinkpawpal.html',
    en: '/en/conditioners-and-detanglers/3667-pinkpawpal-grooming-spray-for-dogs-and-cats.html',
    it: '/it/balsami-e-districanti/3667-spray-per-la-toelettatura-pinkpawpal-per-cani-e-gatti.html',
    es: '/es/acondicionadores-y-desenredantes/3667-spray-de-aseo-pinkpawpal-para-perros-y-gatos.html',
    de: '/de/conditioner-und-entwirrer/3667-pinkpawpal-pflegespray-fuer-hunde-und-katzen.html',
  },
  3668: {
    fr: '/fr/degraissants/3668-creme-degraissante-chien-chat-pinkpawpal-de-greasing-cream.html',
    en: '/en/degreasers/3668-pinkpawpal-de-greasing-cream-for-dogs-and-cats.html',
    it: '/it/sgrassanti/3668-crema-sgrassante-pinkpawpal-per-cani-e-gatti.html',
    es: '/es/desengrasantes/3668-crema-desengrasante-pinkpawpal-para-perros-y-gatos.html',
    de: '/de/entfetter/3668-pinkpawpal-entfettungscreme-fuer-hunde-und-katzen.html',
  },
  3669: {
    fr: '/fr/shampooing-pinkpawpal/3669-shampooing-hypoallergenique-chien-chat-pinkpawpal.html',
    en: '/en/pinkpawpal-shampoo/3669-pinkpawpal-hypoallergenic-shampoo-for-dogs-and-cats.html',
    it: '/it/shampoo-pinkpawpal/3669-shampoo-ipoallergenico-pinkpawpal-per-cani-e-gatti.html',
    es: '/es/champu-pinkpawpal/3669-champu-hipoalergenico-pinkpawpal-para-perros-y-gatos.html',
    de: '/de/pinkpawpal-shampoo/3669-pinkpawpal-hypoallergenes-shampoo-fuer-hunde-und-katzen.html',
  },
  3670: {
    fr: '/fr/shampooings-whitening-et-activateur-de-couleur/3670-shampooing-blanchissant-chien-chat-pinkpawpal-whitening.html',
    en: '/en/whitening-shampoo-and-color-activator/3670-pinkpawpal-whitening-shampoo-for-dogs-and-cats.html',
    it: '/it/shampoo-sbiancante-e-attivatore-di-colore/3670-shampoo-sbiancante-pinkpawpal-per-cani-e-gatti.html',
    es: '/es/champu-blanqueador-y-activador-del-color/3670-champu-blanqueador-pinkpawpal-para-perros-y-gatos.html',
    de: '/de/whitening-shampoo-und-farbaktivator/3670-pinkpawpal-aufhellungsshampoo-fuer-hunde-und-katzen.html',
  },
  3671: {
    fr: '/fr/shampooing-pinkpawpal/3671-shampooing-antifongique-chien-chat-pinkpawpal.html',
    en: '/en/pinkpawpal-shampoo/3671-pinkpawpal-skincare-antifungal-shampoo-for-dogs-and-cats.html',
    it: '/it/shampoo-pinkpawpal/3671-shampoo-antimicotico-pinkpawpal-skincare-per-cani-e-gatti.html',
    es: '/es/champu-pinkpawpal/3671-champu-antimicotico-pinkpawpal-skincare-para-perros-y-gatos.html',
    de: '/de/pinkpawpal-shampoo/3671-pinkpawpal-antifungales-shampoo-fuer-hunde-und-katzen.html',
  },
  3672: {
    fr: '/fr/apres-shampooing-pinkpawpal/3672-apres-shampoing-nourrissant-chien-chat-pinkpawpal.html',
    en: '/en/pinkpawpal-conditioner/3672-pinkpawpal-nourishing-conditioner-for-dogs-and-cats.html',
    it: '/it/balsamo-pinkpawpal/3672-balsamo-nutriente-pinkpawpal-per-cani-e-gatti.html',
    es: '/es/acondicionador-pinkpawpal/3672-acondicionador-nutritivo-pinkpawpal-para-perros-y-gatos.html',
    de: '/de/pinkpawpal-conditioner/3672-pinkpawpal-pflegespuelung-fuer-hunde-und-katzen.html',
  },
  3673: {
    fr: '/fr/soins-des-yeux-et-oreilles/3673-nettoyant-oreilles-chien-chat-pinkpawpal-8857125471084.html',
    en: '/en/eye-and-ear-care/3673-pinkpawpal-ear-cleaner-for-dogs-and-cats-8857125471084.html',
    it: '/it/cura-degli-occhi-e-dell-orecchio/3673-pinkpawpal-detergente-per-le-orecchie-per-cani-e-gatti-8857125471084.html',
    es: '/es/cuidado-de-ojos-y-oidos/3673-limpiador-de-oidos-pinkpawpal-para-perros-y-gatos-8857125471084.html',
    de: '/de/augen-und-ohrenpflege/3673-pinkpawpal-ohrreiniger-fuer-hunde-und-katzen-8857125471084.html',
  },
  3674: {
    fr: '/fr/shampooings-whitening-et-activateur-de-couleur/3674-poudre-detachante-chien-chat-bling-bling-pinkpawpal.html',
    en: '/en/whitening-shampoo-and-color-activator/3674-bling-bling-pinkpawpal-dog-and-cat-coat-stain-remover-powder.html',
    it: '/it/shampoo-sbiancante-e-attivatore-di-colore/3674-polvere-smacchiante-per-il-pelo-di-cani-e-gatti-bling-bling-pinkpawpal.html',
    es: '/es/champu-blanqueador-y-activador-del-color/3674-quitamanchas-en-polvo-para-pelaje-de-perros-y-gatos-bling-bling-pinkpawpal.html',
    de: '/de/whitening-shampoo-und-farbaktivator/3674-bling-bling-pinkpawpal-fleckenentferner-pulver-fuer-hunde-und-katzenfell.html',
  },
  3675: {
    fr: '/fr/apres-shampooing-pinkpawpal/3675-poudre-equilibrante-chien-chat-pinkpawpal.html',
    en: '/en/pinkpawpal-conditioner/3675-pinkpawpal-coat-balancing-powder-for-dogs-and-cats.html',
    it: '/it/balsamo-pinkpawpal/3675-pinkpawpal-polvere-riequilibrante-per-cani-e-gatti.html',
    es: '/es/acondicionador-pinkpawpal/3675-polvo-equilibrador-de-pelaje-pinkpawpal-para-perros-y-gatos.html',
    de: '/de/pinkpawpal-conditioner/3675-pinkpawpal-fellausgleichendes-puder-fuer-hunde-und-katzen.html',
  },
  3676: {
    fr: '/fr/pelage-et-peau/3676-pinkpawpal-gorgeous-coat-and-muscles-supplement.html',
    en: '/en/coat-and-skin/3676-pinkpawpal-gorgeous-coat-and-muscles-supplement.html',
    it: '/it/pelo-e-pelle/3676-pinkpawpal-splendido-cappotto-e-integratore-muscolare.html',
    es: '/es/pelaje-y-piel/3676-pinkpawpal-precioso-abrigo-y-suplemento-musculo.html',
    de: '/de/fell-und-haut/3676-pinkpawpal-hervorragendes-fell-und-muskel-erganzungsmittel.html',
  },
  3677: {
    fr: '/fr/les-vitamines/3677-pinkpawpal-immunity-booster-8857125471138.html',
    en: '/en/vitamins/3677-pinkpawpal-immunity-booster-8857125471138.html',
    it: '/it/vitamine/3677-pinkpawpal-booster-dell-immunita-8857125471138.html',
    es: '/es/vitaminas/3677-pinkpawpal-refuerzo-de-la-inmunidad-8857125471138.html',
    de: '/de/vitamine/3677-pinkpawpal-immunitats-booster-8857125471138.html',
  },
  3877: {
    fr: '/fr/ciseaux-courbes/3877-ciseaux-professsionnels-ball-tip-curved-pinkpawpal-3422461919061.html',
    en: '/en/curved-scissors/3877-professional-scissors-ball-tip-curved-pinkpawpal-3422461919061.html',
    it: '/it/forbici-curve/3877-forbici-professionali-punta-palla-curva-pinkpawpal-3422461919061.html',
    es: '/es/tijeras-curvas/3877-tijera-profesional-punta-bola-curva-pinkpawpal-3422461919061.html',
    de: '/de/gebogene-schere/3877-professionelle-schere-mit-kugelspitze-gebogen-pinkpawpal-3422461919061.html',
  },
  3878: {
    fr: '/fr/ciseaux-sculteurs/3878-ciseaux-a-effiler-professionnels-pinkpawpal-3422461919078.html',
    en: '/en/sculpting-scissors/3878-pinkpawpal-professional-sculpting-scissors-3422461919078.html',
    it: '/it/forbici-modellanti/3878-forbici-da-scultura-professionali-pinkpawpal-3422461919078.html',
    es: '/es/tijeras-de-esculpir/3878-tijeras-profesionales-para-esculpir-pinkpawpal-3422461919078.html',
    de: '/de/modellierschere/3878-professionelle-modellierschere-von-pinkpawpal-3422461919078.html',
  },
  4574: {
    fr: '/fr/peignes-en-acier/4574-peigne-toilettage-chien-chat-pinkpawpal.html',
    en: '/en/steel-combs/4574-pinkpawpal-dog-and-cat-grooming-comb.html',
    it: '/it/pettini-in-acciaio/4574-pettine-per-la-toelettatura-di-cani-e-gatti-pinkpawpal.html',
    es: '/es/peines-de-acero/4574-peine-de-aseo-para-perros-y-gatos-pinkpawpal.html',
    de: '/de/kamme-aus-stahl/4574-pinkpawpal-hunde-und-katzenpflegekamm.html',
  },
}

/** Familles (ordre du catalogue de la maquette). */
export const families = [
  { key: 'shampooings', fr: 'Shampooings', order: 1, description: 'Laver selon le type de poil et de peau.' },
  { key: 'avant-bain', fr: 'Avant et pendant le bain', order: 2, description: 'Dégraisser et détacher avant ou pendant le lavage.' },
  { key: 'finition', fr: 'Après-shampooing et finition', order: 3, description: 'Nourrir, rincer et coiffer le pelage.' },
  { key: 'yeux-oreilles', fr: 'Yeux et oreilles', order: 4, description: 'Les soins du quotidien, en dehors du bain.' },
  { key: 'complements', fr: 'Compléments alimentaires', order: 5, description: 'Nourrir le pelage de l’intérieur.' },
  { key: 'outils', fr: 'Ciseaux et peignes', order: 6, description: 'Les outils des toiletteurs et des éleveurs.' },
]
