/**
 * Pages de départ (français), reprises de la maquette. Les blocs référencent les contenus
 * par clé ; le seed remplace les clés par les identifiants en base.
 *   ref: 'page:contact' | 'problem:larmes' | 'product:3670' | 'url:https://…'
 */

export type SeedLink = { ref: string; label: string }

export type SeedPage = {
  key: string
  title: string
  pageType: 'home' | 'solutions' | 'products' | 'articles' | 'standard'
  schemaType: 'WebPage' | 'AboutPage' | 'ContactPage' | 'FAQPage' | 'CollectionPage'
  navKey?: string
  slug: string
  publish: boolean
  enBref: string
  metaTitle?: string
  layout: Record<string, unknown>[]
}

export const pages: SeedPage[] = [
  {
    key: 'home',
    title: 'Accueil',
    pageType: 'home',
    schemaType: 'WebPage',
    navKey: 'home',
    slug: 'accueil',
    publish: true,
    metaTitle: 'PinkPawPal France – soins de toilettage chat et chien',
    enBref:
      'PinkPawPal est une marque de soins de toilettage pour chats et chiens, créée en Thaïlande par des éleveurs de chats persans. En France, ses 16 produits sont vendus par Pet Beauty Store, son distributeur exclusif, de 17,99 € à 75 €, avec une livraison dans toute l’Union européenne.',
    layout: [
      {
        blockType: 'hero',
        title: 'Le bon soin PinkPawPal pour votre chat ou votre chien',
        text: 'Des produits de toilettage professionnels, faciles à utiliser à la maison. Dites-nous ce qui ne va pas, on vous montre quoi faire.',
        image: 'product:3670',
        links: [
          { ref: 'page:solutions', label: 'Trouver une solution' },
          { ref: 'page:products', label: 'Voir les 16 produits' },
        ],
      },
      { blockType: 'problemGrid', heading: 'Quel est le problème de votre animal ?' },
      {
        blockType: 'features',
        items: [
          { icon: 'truck', title: 'Livraison en Europe', text: 'Offerte dès 69 € en France' },
          { icon: 'shield', title: 'Distributeur exclusif', text: 'Produits importés en direct de Thaïlande' },
          { icon: 'chat', title: 'Conseils gratuits', text: 'Une question ? Nous vous répondons' },
        ],
      },
      {
        blockType: 'steps',
        heading: 'Comment ça marche ?',
        style: 'cards',
        items: [
          { title: 'Choisissez le problème', text: 'Taches, poil jauni, nœuds, peau, oreilles…' },
          { title: 'Suivez le guide', text: 'Les gestes et les produits, étape par étape.' },
          { title: 'Commandez en ligne', text: 'Sur Pet Beauty Store, livré chez vous en Europe.' },
        ],
      },
      {
        blockType: 'productGrid',
        heading: 'Les produits les plus demandés',
        products: [3670, 3666, 3668, 3672],
        link: [{ ref: 'page:products', label: 'Voir tous les produits' }],
      },
      {
        blockType: 'duo',
        heading: 'Qui sommes-nous ?',
        columns: [
          {
            image: 'logo:pinkpawpal',
            title: 'La marque',
            text: 'Pat et Chate élèvent des chats persans à Bangkok depuis 2012. Ils ont créé ces soins pour leurs propres chats d’exposition.',
          },
          {
            image: 'logo:petbeautystore',
            title: 'Le distributeur',
            text: 'Boutique française de toilettage, Pet Beauty Store importe la gamme et la livre aux particuliers et aux professionnels.',
          },
        ],
        link: [{ ref: 'page:about', label: 'Notre histoire' }],
      },
      {
        blockType: 'faq',
        heading: 'Vos questions',
        source: 'selected',
        faqs: ['ou-acheter', 'prix', 'chiens'],
        link: [{ ref: 'page:faq', label: 'Toutes les questions' }],
      },
      {
        blockType: 'callout',
        title: 'Vous êtes toiletteur, éleveur ou animalerie ?',
        text: 'Demandez nos tarifs professionnels.',
        tone: 'navy',
        link: [{ ref: 'page:pros', label: 'Espace professionnel' }],
      },
    ],
  },
  {
    key: 'solutions',
    title: 'Trouver une solution',
    pageType: 'solutions',
    schemaType: 'CollectionPage',
    navKey: 'solutions',
    slug: 'solutions',
    publish: true,
    metaTitle: 'Problème de pelage chat et chien : la solution PinkPawPal',
    enBref:
      'Taches de larmes, poil blanc qui jaunit, poil gras, peau qui gratte, oreilles sales ou pelage terne : choisissez le problème de votre chat ou de votre chien. Pour chacun, nous expliquons quoi faire, étape par étape, et quels produits PinkPawPal utiliser, en rappelant quand consulter un vétérinaire.',
    layout: [
      {
        blockType: 'hero',
        title: 'Trouver une solution',
        text: 'Choisissez ce qui ne va pas : on vous explique quoi faire et quels produits utiliser.',
      },
      {
        blockType: 'steps',
        heading: 'Le bain complet, en 6 étapes',
        intro: 'Les produits PinkPawPal portent un numéro sur l’étiquette : il vous aide à les utiliser dans le bon ordre.',
        style: 'list',
        items: [
          { title: 'Dégraisser', text: 'les zones grasses avec la De-Greasing Cream (N°3).' },
          { title: 'Laver', text: 'avec le shampooing adapté : N°4 peau sensible, N°5 poil blanc, N°6 peau à problèmes.' },
          { title: 'Détacher', text: 'si besoin avec la Bling Bling Powder (N°9).' },
          { title: 'Nourrir', text: 'avec le Nourishing Conditioner (N°7).' },
          { title: 'Rincer', text: 'une dernière fois avec la Balancing Powder (N°11).' },
          { title: 'Sécher et coiffer', text: 'avec le Grooming Spray (N°10) et le peigne.' },
        ],
      },
    ],
  },
  {
    key: 'products',
    title: 'Produits',
    pageType: 'products',
    schemaType: 'CollectionPage',
    navKey: 'produits',
    slug: 'produits',
    publish: true,
    metaTitle: 'Tous les produits PinkPawPal : prix et conseils',
    enBref:
      'La gamme PinkPawPal vendue en France compte 16 produits : 11 soins numérotés de N°1 à N°11, 2 compléments alimentaires et 3 outils de toilettage. Les prix vont de 17,99 € à 75 € chez Pet Beauty Store. Les shampooings coûtent 21 € en petit format.',
    layout: [
      {
        blockType: 'hero',
        title: 'Tous les produits PinkPawPal',
        text: '16 produits pour le bain, les yeux, les oreilles et le pelage. Prix constatés chez Pet Beauty Store en décembre 2026.',
        links: [{ ref: 'page:solutions', label: 'Je ne sais pas quoi choisir' }],
      },
      { blockType: 'productGrid', groupByFamily: true },
      {
        blockType: 'table',
        heading: 'Quel shampooing choisir ?',
        columns: [{ label: 'Shampooing' }, { label: 'Pour qui ?' }, { label: 'Ingrédients clés' }],
        rows: [
          { cells: [{ value: 'Hypoallergenic (N°4)' }, { value: 'Peau sensible' }, { value: 'Camomille, coco, vitamine E' }] },
          { cells: [{ value: 'Whitening (N°5)' }, { value: 'Poil blanc ou clair qui jaunit' }, { value: 'Collagène, coco, pois papillon' }] },
          { cells: [{ value: 'Skincare (N°6)' }, { value: 'Démangeaisons, pellicules' }, { value: 'Extraits antifongiques naturels' }] },
        ],
      },
    ],
  },
  {
    key: 'articles',
    title: 'Conseils',
    pageType: 'articles',
    schemaType: 'CollectionPage',
    navKey: 'blog',
    slug: 'conseils',
    publish: true,
    metaTitle: 'Conseils de toilettage chat et chien – PinkPawPal France',
    enBref:
      'Nos conseils de toilettage répondent simplement aux questions de tous les jours : comment enlever les taches de larmes, blanchir un poil qui jaunit, dégraisser un pelage, nettoyer les oreilles ou préparer un chat pour une exposition. Chaque article est rédigé par l’équipe Pet Beauty Store et daté.',
    layout: [
      {
        blockType: 'hero',
        title: 'Conseils de toilettage',
        text: 'Des réponses simples aux questions de tous les jours sur le bain, les yeux, les oreilles et le pelage.',
      },
      { blockType: 'problemGrid', heading: 'Par problème' },
      { blockType: 'articleList', heading: 'Tous les articles', limit: 24 },
    ],
  },
  {
    key: 'faq',
    title: 'Questions fréquentes',
    pageType: 'standard',
    schemaType: 'FAQPage',
    navKey: 'faq',
    slug: 'questions',
    publish: true,
    metaTitle: 'PinkPawPal : questions fréquentes (prix, achat, usage)',
    enBref:
      'Vous trouverez ici les réponses aux questions les plus posées sur PinkPawPal : où acheter la marque en France, combien coûtent les produits, comment ils sont livrés, comment les utiliser et comment devenir revendeur. Pet Beauty Store, distributeur exclusif, répond à toute autre question par e-mail ou par téléphone.',
    layout: [
      {
        blockType: 'hero',
        title: 'Questions fréquentes',
        text: 'Les réponses aux questions que l’on nous pose le plus souvent.',
      },
      { blockType: 'faq', source: 'all' },
      {
        blockType: 'callout',
        title: 'Vous ne trouvez pas votre réponse ?',
        tone: 'cream',
        link: [{ ref: 'page:contact', label: 'Nous écrire' }],
      },
    ],
  },
  {
    key: 'pros',
    title: 'Professionnels',
    pageType: 'standard',
    schemaType: 'WebPage',
    navKey: 'pros',
    slug: 'professionnels',
    publish: true,
    metaTitle: 'PinkPawPal pour toiletteurs et éleveurs : compte pro',
    enBref:
      'Toiletteurs, éleveurs et handlers peuvent acheter les soins PinkPawPal au tarif professionnel chez Pet Beauty Store, distributeur exclusif en France. Il suffit de créer un compte professionnel sur la boutique. Les grands formats T2 et T3 sont pensés pour un usage quotidien en salon ou en chatterie, avec une livraison dans toute l’Europe.',
    layout: [
      {
        blockType: 'hero',
        title: 'PinkPawPal pour les toiletteurs et les éleveurs',
        text: 'Des soins conçus par des éleveurs de persans pour leurs chats d’exposition, aux formats et aux tarifs des professionnels.',
        links: [{ ref: 'url:#compte-pro', label: 'Créer mon compte professionnel' }],
      },
      {
        blockType: 'features',
        heading: 'Pourquoi les professionnels choisissent PinkPawPal',
        items: [
          { icon: 'trophy', title: 'Pensé pour l’exposition', text: 'Créé par des éleveurs et juges de concours félins.' },
          { icon: 'box', title: 'Grands formats', text: 'Flacons T2 et T3 pour le salon et la chatterie.' },
          { icon: 'tag', title: 'Tarif professionnel', text: 'Prix dédiés avec un compte pro Pet Beauty Store.' },
          { icon: 'truck', title: 'Livré en Europe', text: 'Expédition dans les 27 pays de l’UE.' },
        ],
      },
      {
        blockType: 'steps',
        heading: 'Une routine de bain numérotée, simple à transmettre',
        intro: 'Chaque produit porte un numéro : vos équipes suivent le même ordre, bain après bain.',
        style: 'list',
        items: [
          { title: 'Dégraisser', text: 'avant de mouiller, avec la De-Greasing Cream (N°3).' },
          { title: 'Laver', text: 'avec le shampooing adapté au pelage : N°4, N°5 ou N°6.' },
          { title: 'Nourrir puis rincer', text: 'avec le Nourishing Conditioner (N°7) et la Balancing Powder (N°11).' },
          { title: 'Finir', text: 'au Grooming Spray (N°10), au peigne et aux ciseaux PinkPawPal.' },
        ],
      },
      {
        blockType: 'contactCta',
        heading: 'Ouvrir un compte professionnel',
        intro: 'L’inscription se fait sur Pet Beauty Store. Une fois votre compte validé, les tarifs professionnels s’affichent sur toute la gamme PinkPawPal.',
        target: 'pro',
        showContactCard: true,
      },
      { blockType: 'faq', heading: 'Questions des professionnels', source: 'selected', faqs: ['compte-pro', 'qui-distribue', 'blanchissant-taille'] },
      {
        blockType: 'callout',
        title: 'Vous tenez une animalerie ou une boutique ?',
        text: 'Découvrez nos conditions pour revendre PinkPawPal.',
        tone: 'navy',
        link: [{ ref: 'page:resellers', label: 'Espace revendeurs' }],
      },
    ],
  },
  {
    key: 'resellers',
    title: 'Revendeurs',
    pageType: 'standard',
    schemaType: 'WebPage',
    navKey: 'revendeurs',
    slug: 'revendeurs',
    publish: true,
    metaTitle: 'Revendre PinkPawPal en France : devenir revendeur',
    enBref:
      'Animaleries, boutiques spécialisées et sites marchands peuvent revendre PinkPawPal en s’approvisionnant auprès de Pet Beauty Store, distributeur grossiste exclusif de la marque en France. L’ouverture d’un compte professionnel sur la boutique donne accès aux prix grossiste sur les 16 références, livrées dans toute l’Union européenne.',
    layout: [
      {
        blockType: 'hero',
        title: 'Devenir revendeur PinkPawPal',
        text: 'Animaleries, boutiques et sites marchands : proposez à vos clients une marque de soins reconnue par les éleveurs, en direct du distributeur exclusif.',
        links: [{ ref: 'url:#compte-pro', label: 'Créer mon compte professionnel' }],
      },
      {
        blockType: 'features',
        heading: 'Pourquoi revendre PinkPawPal ?',
        items: [
          { icon: 'shield', title: 'Distributeur exclusif', text: 'Produits authentiques, importés en direct de Thaïlande.' },
          { icon: 'paw', title: 'Une gamme lisible', text: '16 références numérotées, faciles à conseiller.' },
          { icon: 'chat', title: 'Contenus de conseil', text: 'Fiches et guides en 5 langues pour vos clients.' },
          { icon: 'truck', title: 'Livraison en Europe', text: 'Réassort expédié dans toute l’Union européenne.' },
        ],
      },
      {
        blockType: 'steps',
        heading: 'Comment devenir revendeur ?',
        style: 'cards',
        items: [
          { title: 'Créez votre compte pro', text: 'Sur Pet Beauty Store, avec les informations de votre entreprise.' },
          { title: 'Accédez aux prix grossiste', text: 'Une fois le compte validé, sur toute la gamme PinkPawPal.' },
          { title: 'Commandez et revendez', text: 'Livraison en France et dans toute l’Union européenne.' },
        ],
      },
      {
        blockType: 'contactCta',
        heading: 'Ouvrir votre compte revendeur',
        intro: 'Une question sur les conditions de revente avant de vous inscrire ? Appelez-nous ou écrivez-nous.',
        target: 'pro',
        showContactCard: true,
      },
      { blockType: 'faq', heading: 'Questions des revendeurs', source: 'selected', faqs: ['revendeur', 'qui-distribue', 'authentiques'] },
    ],
  },
  {
    key: 'about',
    title: 'Qui sommes-nous',
    pageType: 'standard',
    schemaType: 'AboutPage',
    navKey: 'apropos',
    slug: 'qui-sommes-nous',
    publish: true,
    metaTitle: 'PinkPawPal et Pet Beauty Store : qui sommes-nous ?',
    enBref:
      'PinkPawPal est une marque thaïlandaise de soins de toilettage pour chats et chiens, créée par Pat et Chate, éleveurs de chats persans depuis 2012. Pet Beauty Store, boutique de toilettage installée à Angliers, en Charente-Maritime, est son distributeur grossiste exclusif en France et livre toute l’Union européenne.',
    layout: [
      {
        blockType: 'hero',
        title: 'Qui sommes-nous ?',
        text: 'Une marque créée par des éleveurs, distribuée en France par une boutique de toilettage.',
      },
      {
        blockType: 'duo',
        columns: [
          {
            image: 'logo:pinkpawpal',
            title: 'La marque',
            text: 'Pat et Chate vivent à Bangkok avec trois générations de leur famille, et partagent leur vie avec des chats depuis plus de 14 ans. En 2012, ils ouvrent leur élevage de persans. Pour leurs chats d’exposition, ils créent leurs propres soins, aujourd’hui fabriqués dans leur usine en Thaïlande.',
          },
          {
            image: 'logo:petbeautystore',
            title: 'Le distributeur',
            text: 'Pet Beauty Store est une boutique française spécialisée dans le toilettage, les soins et le matériel pour animaux. Elle importe PinkPawPal en direct et livre particuliers et professionnels dans toute l’Europe.',
            link: [{ ref: 'url:https://www.petbeautystore.com/fr/', label: 'Visiter la boutique' }],
          },
        ],
      },
      { blockType: 'identity', heading: 'PinkPawPal en quelques mots' },
      { blockType: 'faq', heading: 'Questions sur la marque', source: 'selected', faqs: ['origine', 'qui-distribue', 'authentiques'] },
    ],
  },
  {
    key: 'contact',
    title: 'Contact',
    pageType: 'standard',
    schemaType: 'ContactPage',
    navKey: 'contact',
    slug: 'contact',
    publish: true,
    metaTitle: 'Contacter PinkPawPal France – Pet Beauty Store',
    enBref:
      'Pour toute question sur un produit PinkPawPal ou sur une commande, contactez Pet Beauty Store, le distributeur exclusif en France : par téléphone au (+33) 09 52 71 07 97, par e-mail à contact@petbeautystore.com ou depuis la page contact de la boutique. L’équipe répond en français, anglais, italien, espagnol et allemand.',
    layout: [
      {
        blockType: 'hero',
        title: 'Nous contacter',
        text: 'Une question sur un produit ou une commande ? L’équipe de Pet Beauty Store vous répond en français, anglais, italien, espagnol et allemand.',
      },
      {
        blockType: 'contactCta',
        heading: 'Pet Beauty Store, distributeur exclusif',
        intro: 'Écrivez-nous ou appelez-nous : nous vous conseillons sur le bon soin et suivons votre commande.',
        target: 'contact',
        showContactCard: true,
      },
      { blockType: 'faq', heading: 'Avant de nous écrire', source: 'selected', faqs: ['ou-acheter', 'livraison-gratuite', 'etranger'] },
    ],
  },
  {
    key: 'legal',
    title: 'Mentions légales',
    pageType: 'standard',
    schemaType: 'WebPage',
    slug: 'mentions-legales',
    publish: true,
    enBref:
      'Le site PinkPawPal France est édité par Pet Beauty Store, SAS au capital de 200 €, 16 rue des Boulines, 17540 Angliers, distributeur exclusif de la marque PinkPawPal en France. Il est hébergé par OVH à Roubaix. Cette page présente l’éditeur, la directrice de la publication, l’hébergeur et les règles de propriété intellectuelle.',
    layout: [
      { blockType: 'hero', title: 'Mentions légales' },
      {
        blockType: 'richText',
        content: `## Éditeur du site
Le site PinkPawPal France est édité par la société **Pet Beauty Store**, société par actions simplifiée au capital de 200 €, immatriculée au RCS de La Rochelle sous le numéro 832 104 731.

Siège social : 16 rue des Boulines, 17540 Angliers, France. SIRET : 832 104 731 00027. TVA intracommunautaire : FR 96 832 104 731. Téléphone : 09 52 71 07 97. E-mail : contact@petbeautystore.com.

Directrice de la publication : Céline Bruel.

## Hébergeur
OVH SAS, 2 rue Kellermann, 59100 Roubaix, France ([ovhcloud.com](https://www.ovhcloud.com/fr/)).

## Objet du site
Ce site présente la marque PinkPawPal et donne des conseils de toilettage. Il ne vend rien directement : les boutons « Acheter » mènent à la boutique [petbeautystore.com](https://www.petbeautystore.com/fr/), dont les conditions générales de vente s’appliquent aux commandes.

Les informations publiées ne constituent pas un avis vétérinaire. Pour un animal malade ou blessé, consultez un vétérinaire.

## Propriété intellectuelle
La marque PinkPawPal, ses logos et ses visuels appartiennent à leur titulaire et sont utilisés par Pet Beauty Store dans le cadre de sa distribution exclusive. Les textes de ce site sont la propriété de Pet Beauty Store. Toute reproduction sans autorisation écrite préalable est interdite.

## Liens externes
Le site renvoie vers des sites tiers, notamment la boutique Pet Beauty Store. Pet Beauty Store ne répond pas du contenu des sites qu’elle ne contrôle pas.

## Droit applicable
Les présentes mentions légales sont régies par le droit français.`,
      },
    ],
  },
  {
    key: 'privacy',
    title: 'Politique de confidentialité',
    pageType: 'standard',
    schemaType: 'WebPage',
    slug: 'confidentialite',
    publish: true,
    enBref:
      'Le site PinkPawPal France ne propose aucun formulaire et ne demande aucune donnée personnelle. Seule une mesure d’audience anonyme, réalisée avec Matomo hébergé en Europe et sans cookie, compte les visites pour améliorer le site. Les commandes et les échanges avec Pet Beauty Store relèvent de la politique de confidentialité de la boutique.',
    layout: [
      { blockType: 'hero', title: 'Politique de confidentialité' },
      {
        blockType: 'richText',
        content: `## Responsable du traitement
Pet Beauty Store, 16 rue des Boulines, 17540 Angliers, France. E-mail : contact@petbeautystore.com.

## Données collectées sur ce site
Aucune donnée personnelle n’est demandée : le site ne comporte ni formulaire, ni compte, ni lettre d’information.

## Mesure d’audience
Nous utilisons Matomo, hébergé dans l’Union européenne, configuré sans cookie et avec des adresses IP anonymisées. Ces statistiques servent uniquement à comprendre quelles pages sont utiles et ne sont jamais transmises à des tiers.

## Liens vers la boutique
Lorsque vous cliquez sur « Acheter » ou « Contacter Pet Beauty Store », vous quittez ce site. Vos données sont alors traitées selon la [politique de Pet Beauty Store](https://www.petbeautystore.com/fr/content/2-mentions-legales).

## Vos droits
Pour toute question sur vos données, écrivez à contact@petbeautystore.com. Vous pouvez aussi saisir la CNIL ([cnil.fr](https://www.cnil.fr)).`,
      },
    ],
  },
  {
    key: 'cookies',
    title: 'Cookies',
    pageType: 'standard',
    schemaType: 'WebPage',
    slug: 'cookies',
    publish: true,
    enBref:
      'Le site PinkPawPal France ne dépose aucun cookie publicitaire ni aucun cookie de suivi. La mesure d’audience Matomo fonctionne sans cookie et avec des adresses IP anonymisées, ce qui la dispense de consentement selon les recommandations de la CNIL. Aucun bandeau ne vous est donc demandé pour naviguer sur ce site.',
    layout: [
      { blockType: 'hero', title: 'Cookies' },
      {
        blockType: 'richText',
        content: `## Cookies déposés
Aucun. Le site ne dépose ni cookie publicitaire, ni cookie de réseau social, ni cookie de mesure d’audience.

## Mesure d’audience sans cookie
Matomo, hébergé dans l’Union européenne, compte les visites sans cookie et avec des adresses IP anonymisées. Cette configuration correspond à l’exemption de consentement prévue par la CNIL.

## Sites tiers
La boutique Pet Beauty Store, vers laquelle mènent les boutons « Acheter », gère ses propres cookies et son propre bandeau de consentement.`,
      },
    ],
  },
]
