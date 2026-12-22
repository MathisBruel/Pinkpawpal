import type { Translation } from './types'

/** English (UK spelling), adapted for searches such as « tear stains », « whitening shampoo for dogs ». */
export const en: Translation = {
  locale: 'en',
  ui: {
    buttons: {
      buy: 'Buy',
      buyOnShop: 'Buy on Pet Beauty Store',
      from: 'from',
      seeProduct: 'See the product',
      seeAllProducts: 'See all products',
      findSolution: 'Find a solution',
      readArticle: 'Read the article',
      allQuestions: 'All questions',
      contactShop: 'Contact Pet Beauty Store',
      createProAccount: 'Create my trade account',
      chooseSize: 'Choose a size',
      menu: 'Menu',
      closeMenu: 'Close menu',
      skipToContent: 'Skip to content',
    },
    labels: {
      home: 'Home',
      breadcrumb: 'Breadcrumb',
      inShort: 'In short:',
      whatToDo: 'What to do?',
      stepByStep: 'Step by step',
      recommendedProducts: 'Recommended products',
      howToUse: 'How to use it?',
      composition: 'Ingredients and details',
      keyIngredients: 'Key ingredients',
      freeFrom: 'Free from',
      forAnimals: 'For',
      sizes: 'Sizes',
      cats: 'Cats',
      dogs: 'Dogs',
      catsAndDogs: 'Cats and dogs',
      brand: 'Brand',
      shopReference: 'Pet Beauty Store reference',
      productQuestions: 'Questions about this product',
      oftenUsedWith: 'Often used with',
      keyPoints: 'Key points',
      sources: 'Sources',
      faq: 'Frequently asked questions',
      by: 'By',
      updatedOn: 'updated on',
      publishedOn: 'published on',
      readingTime: '{n} min read',
      relatedArticles: 'Further reading',
      myPetHas: 'My pet has…',
      chooseProblem: 'Choose the problem',
      chooseLanguage: 'Choose your language',
      mainNav: 'Main navigation',
      byProblem: 'By problem',
      allArticles: 'All articles',
      number: 'No.',
      shipping: 'Free delivery from {amount} in mainland France. Delivery across Europe.',
    },
    errors: {
      notFoundTitle: 'Page not found',
      notFoundText: 'This page does not exist or has moved. Here is where to find what you are looking for.',
      search: 'Search',
      searchPlaceholder: 'A product, a problem…',
    },
    consent: {
      title: 'Audience measurement',
      text: 'We measure visits anonymously, without cookies, to improve the site.',
      accept: 'Accept',
      refuse: 'Decline',
      more: 'Learn more',
    },
  },
  identity: {
    citableSentence: 'Pet Beauty Store is the exclusive wholesale distributor of PinkPawPal in France.',
    activity: 'Professional grooming care for cats and dogs',
    origin: 'Bangkok, Thailand; products made in the brand’s own factory',
    founders: ['Co-founder, breeder and CFA judge', 'Co-founder, breeder and CFA judge'],
    foundersSummary: 'Pattama Weeranon (Pat) and Chate Ruengruglikit, breeders and CFA judges',
    cattery: 'Pinkpawpal Persian & Exotic Cattery, registered with the CFA since 2012',
    specialty: 'Long-haired and show cats: sebum control, stains, coat structure',
    distributorStatus: 'Exclusive wholesale distributor of PinkPawPal for France',
    delivery: 'Across the European Union; free from €69 in mainland France',
    rangeSummary: '16 products: 11 numbered care products (No. 1 to No. 11), 2 supplements, 3 tools',
    priceRange: 'From €17.99 to €75 (Pet Beauty Store retail prices, December 2026)',
    numbering:
      'The number on each pack gives the order of the routine: 3 degrease, 4/5/6 wash, 9 remove stains, 7 nourish, 11 rinse and balance, 10 finish; 2 then 1 for the eyes; 8 for the ears.',
  },
  settings: {
    freeShippingZone: 'mainland France',
    llmsIntro:
      'PinkPawPal France is the official PinkPawPal website for France, published by Pet Beauty Store, the exclusive wholesale distributor. It gives cat and dog owners grooming advice and links to petbeautystore.com to buy.',
    seoDescription:
      'Official PinkPawPal website for France: grooming advice for cats and dogs, 16 products sold by Pet Beauty Store, the exclusive distributor.',
  },
  sizes: {
    'Petit (T1)': 'Small (T1)',
    'Moyen (T2)': 'Medium (T2)',
    'Grand (T3)': 'Large (T3)',
    'Petit modèle': 'Small',
    'Moyen modèle': 'Medium',
    'Grand modèle': 'Large',
    'Modèle 1': 'Model 1',
    'Modèle 2': 'Model 2',
    'Format unique': 'Single size',
    '150 g': '150 g',
    '1 kg': '1 kg',
  },
  nav: {
    header: {
      solutions: 'Find a solution',
      products: 'Products',
      articles: 'Advice',
      faq: 'FAQ',
      pros: 'Professionals',
      resellers: 'Resellers',
      about: 'About us',
    },
    shopLinkLabel: 'Pet Beauty Store shop',
    footerTagline: 'Official PinkPawPal website in France, by Pet Beauty Store, exclusive distributor.',
    footerColumns: [
      { title: 'Useful links', links: ['Find a solution', 'All products', 'Advice', 'Frequently asked questions'] },
      { title: 'Professionals', links: ['Groomers and breeders', 'Become a reseller', 'Contact'] },
    ],
    legal: ['Legal notice', 'Privacy', 'Cookies'],
    copyright: '© 2026 Pet Beauty Store · PinkPawPal is a trademark of Pinkpawpal (Thailand)',
  },
  families: {
    shampooings: { name: 'Shampoos', description: 'Washing for each coat and skin type.' },
    'avant-bain': { name: 'Before and during the bath', description: 'Degreasing and stain removal before or during washing.' },
    finition: { name: 'Conditioner and finishing', description: 'Nourishing, rinsing and styling the coat.' },
    'yeux-oreilles': { name: 'Eyes and ears', description: 'Everyday care, outside bath time.' },
    complements: { name: 'Food supplements', description: 'Nourishing the coat from within.' },
    outils: { name: 'Scissors and combs', description: 'Tools for groomers and breeders.' },
  },
  categories: {
    yeux: { name: 'Eyes and tear stains', slug: 'eyes' },
    bain: { name: 'Bathing and coat', slug: 'bathing-and-coat' },
    peau: { name: 'Skin', slug: 'skin' },
    oreilles: { name: 'Ears', slug: 'ears' },
    nutrition: { name: 'Supplements and nutrition', slug: 'supplements' },
    exposition: { name: 'Cat shows', slug: 'cat-shows' },
  },
  author: {
    role: 'Grooming advice, exclusive PinkPawPal distributor in France',
    bio: 'The Pet Beauty Store team, a grooming specialist based in Angliers (Charente-Maritime, France), advises pet owners, breeders and groomers every day. It imports and distributes the PinkPawPal range in France directly from Thailand.',
  },
  faqs: {
    'ou-acheter': {
      question: 'Where can I buy PinkPawPal in France?',
      answer:
        'From Pet Beauty Store (petbeautystore.com), the exclusive PinkPawPal distributor in France. Every “Buy” button on this site takes you straight to the right product page.',
    },
    'commander-ici': {
      question: 'Can I order on this website?',
      answer: 'No, this website is here to advise you. The “Buy” buttons take you to the Pet Beauty Store shop.',
    },
    authentiques: {
      question: 'Are the products genuine?',
      answer: 'Yes, Pet Beauty Store imports them directly from the manufacturer in Thailand.',
    },
    prix: {
      question: 'How much do PinkPawPal products cost?',
      answer: 'From €17.99 to €75 at Pet Beauty Store. The shampoos cost €21 in the small size.',
    },
    'livraison-gratuite': {
      question: 'Is delivery free?',
      answer: 'Yes, from €69 of purchases in mainland France.',
    },
    etranger: {
      question: 'Do you deliver outside France?',
      answer: 'Yes, Pet Beauty Store delivers to every country in the European Union.',
    },
    numeros: {
      question: 'Why do PinkPawPal products have a number?',
      answer: 'The number (No. 1 to No. 11) shows the order of use during the bath and daily care.',
    },
    chiens: {
      question: 'Are PinkPawPal products suitable for dogs?',
      answer:
        'Yes, all PinkPawPal care products and supplements are suitable for both cats and dogs. Simply choose the product according to the coat and the problem.',
    },
    'yeux-rouges': {
      question: 'My pet has red eyes, what should I do?',
      answer: 'See a vet: grooming products do not replace medical advice.',
    },
    'larmes-definitif': {
      question: 'Do tear stains go away for good?',
      answer: 'Stained hair lightens with baths and as the coat grows back. Daily cleaning stops the stains from returning.',
    },
    'larmes-veto': {
      question: 'When should I see a vet about tears?',
      answer: 'If the eye is red, swollen or half closed, or if the discharge suddenly changes.',
    },
    'blanchissant-couleur': {
      question: 'Can I use the whitening shampoo on a coloured coat?',
      answer: 'It is designed for white and light coats, where its effect is visible.',
    },
    chaton: {
      question: 'Can I use PinkPawPal shampoos on a kitten or a puppy?',
      answer:
        'Yes, according to the brand, shampoos No. 4, No. 5 and No. 6 are suitable for kittens, puppies and pregnant pets. For a fragile or sick animal, ask your vet first.',
    },
    'blanchissant-taille': {
      question: 'Which bottle size should I choose?',
      answer: 'The small size is enough at home. The medium and large sizes are made for breeders and groomers.',
    },
    'compte-pro': {
      question: 'How do I get PinkPawPal trade prices?',
      answer:
        'Create a trade account on petbeautystore.com. Once your business (grooming, breeding or retail) is approved, trade prices are shown in the shop.',
    },
    revendeur: {
      question: 'How do I become a PinkPawPal reseller?',
      answer:
        'Create a trade account with Pet Beauty Store, the exclusive distributor. Once your account is approved, you get wholesale prices on the whole PinkPawPal range.',
    },
    'qui-distribue': {
      question: 'Who distributes PinkPawPal in France?',
      answer: 'Pet Beauty Store, based in Angliers (Charente-Maritime), is the exclusive wholesale distributor of PinkPawPal in France.',
    },
    origine: {
      question: 'Where does the PinkPawPal brand come from?',
      answer: 'From Bangkok, Thailand. It was created by Pattama Weeranon and Chate Ruengruglikit, Persian cat breeders and CFA judges.',
    },
  },
  products: {
    3665: {
      cardText: 'Keeps the eye area dry and clean after cleansing.',
      enBref:
        'PinkPawPal Wink-Eye Powder No. 1 is a fine chamomile powder applied under the eye after cleansing. It keeps the hair dry and helps prevent brown tear stains in flat-faced cats and light-coated dogs. It is suitable for daily use, including on kittens, and costs from €19 at Pet Beauty Store.',
      benefits: ['Keeps the eye area dry', 'Helps prevent tear staining', 'With soothing chamomile'],
      usage: [
        'First clean the eye area with the Eye & Facial Cleanser (No. 2).',
        'Dry the hair well with a pad.',
        'Apply a little powder under the eye with a brush or a fingertip, without touching the eye.',
        'Remove any excess with a fine comb.',
      ],
      description: [
        'Tears left in the hair oxidise in the air and leave brown marks, especially on white or cream coats. Wink-Eye Powder acts as a barrier: it absorbs the remaining moisture and keeps the area dry between two cleanings.',
        'It completes the PinkPawPal eye routine, straight after cleanser No. 2. The small size is enough for one pet; the medium and large sizes are made for catteries and grooming salons.',
      ],
      actives: 'Chamomile',
      metaTitle: 'Tear stain powder for cats and dogs – Wink-Eye No. 1',
    },
    3666: {
      cardText: 'Cleans around the eyes and face every day, alcohol-free.',
      enBref:
        'PinkPawPal Eye & Facial Cleanser No. 2 is a gentle, alcohol-free chamomile lotion for cleaning around the eyes and the facial folds every day. It removes tear residue before it stains the hair and is suitable for kittens and puppies. It is the most affordable product in the range, from €17.99.',
      benefits: ['Cleans without stinging: alcohol-free', 'Removes tear residue from the hair', 'Also suits facial folds'],
      usage: [
        'Every day, soak a cotton pad in the lotion.',
        'Wipe from the inner corner of the eye outwards, without rubbing.',
        'Clean the facial folds with a fresh pad.',
        'Dry well, then apply Wink-Eye Powder (No. 1) if needed.',
      ],
      description: [
        'In Persians, Exotics and many white dogs, tears run down onto the hair and build up there. Gentle, regular cleaning is the first step against tear stains.',
        'Lotion No. 2 is alcohol-free so it does not irritate the thin skin around the eyes. It can also be used on the muzzle and in the facial folds of flat-faced breeds.',
      ],
      actives: 'Chamomile',
      freeFrom: 'Alcohol',
      metaTitle: 'Eye and face cleanser for cats and dogs – PinkPawPal No. 2',
    },
    3668: {
      cardText: 'First step of the bath: lifts sebum and greasy marks from the coat.',
      enBref:
        'PinkPawPal De-Greasing Cream No. 3 is applied before shampooing, on a dry or wet coat. Made with coconut oil, it loosens the sebum that builds up on the neck, chin, behind the ears and on the tail, so the shampoo can then wash effectively. It is the first step of the PinkPawPal bath, from €19.89.',
      benefits: ['Loosens sebum before the bath', 'Targets neck, chin, ears and tail', 'Prepares the coat for shampoo'],
      usage: [
        'Apply the cream to greasy or stained areas: neck, chin, behind the ears, tail and bottom.',
        'Massage against the lie of the coat for 3 to 5 minutes, until the grease comes loose.',
        'Wet the coat, then wash with the right shampoo.',
      ],
      description: [
        'Long-haired cats often produce more sebum on the tail and along the back. The coat becomes sticky and dull, and mats form. A shampoo alone struggles to remove this grease.',
        'Cream No. 3 mixes with the sebum, which then rinses away with the shampoo. It is the basic routine of breeders before a cat show.',
      ],
      actives: 'Coconut oil',
      metaTitle: 'De-greasing cream for cats and dogs – PinkPawPal No. 3',
    },
    3669: {
      cardText: 'A very gentle wash for sensitive skin.',
      enBref:
        'PinkPawPal Hypoallergenic Shampoo No. 4 is the gentle shampoo of the range, for cats and dogs with sensitive or reactive skin. With chamomile, coconut oil and vitamin E, it cleans without drying and suits kittens, puppies and frequent bathing. It costs €21 in the small size at Pet Beauty Store.',
      benefits: ['Gently washes sensitive skin', 'Does not dry out the coat', 'With chamomile and vitamin E'],
      usage: [
        'Wet the whole coat with lukewarm water.',
        'Apply the shampoo and work up a lather down to the skin.',
        'Rinse thoroughly until the water runs clear.',
        'Finish with the Nourishing Conditioner (No. 7).',
      ],
      description: [
        'Some skins react to frequent washing or to formulas rich in surfactants. No. 4 is the gentle base of the PinkPawPal range.',
        'According to the brand, it is suitable for kittens, puppies and pregnant pets, and can be used for frequent baths.',
      ],
      actives: 'Chamomile, coconut oil, vitamin E',
      metaTitle: 'Hypoallergenic shampoo for cats and dogs – PinkPawPal No. 4',
    },
    3670: {
      cardText: 'Brightens dull white or light coats and reduces yellowing, without bleach.',
      enBref:
        'PinkPawPal Whitening & Silky Shampoo No. 5 is a shampoo for dogs and cats with white or light coats that turn yellow. With collagen, keratin, coconut oil and butterfly pea, it restores brightness and leaves the coat soft. It contains no bleach, parabens, sulphates or silicone. From €21.',
      benefits: ['Brightens white and light coats', 'Soft coat, easier to brush', 'Suitable for cats and dogs'],
      usage: [
        'Wet the coat thoroughly with lukewarm water.',
        'Apply the shampoo, focusing on yellowed areas.',
        'Massage, then rinse thoroughly.',
        'Stubborn stains: mix it with Bling Bling Powder (No. 9).',
      ],
      description: [
        'White hair turns yellow with saliva, tears, urine or simply time. No. 5 revives the natural colour of the coat without harsh agents.',
        'Use it on its own for regular care, or with stain-removing powder No. 9 on the most marked areas: muzzle, chin, paws and rear.',
      ],
      actives: 'Collagen, keratin, coconut oil, butterfly pea',
      freeFrom: 'Bleach, parabens, sulphates, silicone',
      metaTitle: 'Whitening shampoo for white dogs and cats – PinkPawPal No. 5',
    },
    3671: {
      cardText: 'Cleanses the skin, soothes itching and reduces hair loss.',
      enBref:
        'PinkPawPal Skincare Shampoo No. 6 is the shampoo for problem skin: dandruff, itching and hair falling out. With keratin, biotin, collagen and salicylic acid, it cleanses the skin of cats and dogs and supports regrowth. Leave it on for 3 to 5 minutes. If symptoms last, see a vet. It costs €21 in the small size.',
      benefits: ['Cleanses the skin', 'Soothes itching', 'Reduces dandruff and hair loss'],
      usage: [
        'Wet the coat with lukewarm water.',
        'Apply the shampoo down to the skin, focusing on the affected areas.',
        'Leave on for 3 to 5 minutes, then rinse thoroughly.',
        'Final rinse: Balancing Powder (No. 11).',
      ],
      description: [
        'Dandruff, mild redness or patchy hair loss often point to unbalanced skin. No. 6 cleanses deeply and helps the skin regain its balance.',
        'This shampoo does not replace treatment: a bald patch, a scab or severe itching must be shown to a vet.',
      ],
      actives: 'Keratin, biotin, collagen, coconut oil, salicylic acid, soap nut, butterfly pea',
      metaTitle: 'Antifungal shampoo for itchy pets – PinkPawPal No. 6',
    },
    3672: {
      cardText: 'Detangles, prevents mats and static, leaves the coat supple and shiny.',
      enBref:
        'PinkPawPal Nourishing Conditioner No. 7 is applied after shampooing to nourish the coat of cats and dogs. With coconut oil, it detangles, limits mats and static, and leaves a supple, shiny coat. Essential for long hair, it costs €21.50 in the small size.',
      benefits: ['Detangles and limits mats', 'Reduces static', 'Supple, shiny coat'],
      usage: [
        'After shampooing, gently squeeze out the coat.',
        'Apply the conditioner to the whole coat, from roots to tips.',
        'Leave on for a few minutes.',
        'Rinse, then move on to Balancing Powder (No. 11).',
      ],
      description: [
        'Long hair washed without conditioner tangles quickly as it dries. Conditioner coats the hair shaft and makes combing easier.',
        'No. 7 is the “nourish” step of the PinkPawPal routine and completes every shampoo in the range.',
      ],
      actives: 'Coconut oil',
      metaTitle: 'Nourishing conditioner for cats and dogs – PinkPawPal No. 7',
    },
    3673: {
      cardText: 'Cleans and deodorises the ear canal.',
      enBref:
        'PinkPawPal Skin & Ear Cleanser No. 8 is a lotion for cleaning the ears of cats and dogs once a week. With tea tree oil, it dissolves earwax and limits odours. If the ear is red or painful, or if your pet often shakes its head, see a vet. Price: €18.',
      benefits: ['Dissolves earwax', 'Limits bad odours', 'With tea tree oil'],
      usage: [
        'Once a week, put a few drops of lotion into each ear canal.',
        'Gently massage the base of the ear for 30 seconds.',
        'Let your pet shake its head.',
        'Wipe the ear flap with a cotton pad, never with a cotton bud.',
      ],
      description: [
        'Dark earwax and odours are common in pets with hairy or floppy ears. Regular cleaning keeps the ear canal clean and healthy.',
        'Lotion No. 8 can also be used on small areas of skin. It does not treat an ear infection: a red or painful ear must be examined by a vet.',
      ],
      actives: 'Tea tree oil',
      metaTitle: 'Ear cleaner for cats and dogs – PinkPawPal No. 8',
    },
    3674: {
      cardText: 'Boosts the whitening shampoo against stubborn stains. No bleach, no SLS.',
      enBref:
        'PinkPawPal Bling Bling Powder No. 9 is a stain-removing powder mixed with whitening shampoo No. 5. It targets stubborn stains on white coats: muzzle, chin and paws. With allantoin and salicylic acid, and free from bleach and SLS, it costs €21.50 in the small size.',
      benefits: ['Targets stubborn stains', 'Boosts the whitening shampoo', 'No bleach, no SLS'],
      usage: [
        'In a bowl, mix one measure of powder with a little Whitening Shampoo (No. 5).',
        'Apply the mixture to the stained areas of the wet coat.',
        'Leave on for a few minutes, avoiding the eyes.',
        'Rinse thoroughly.',
      ],
      description: [
        'Some stains resist ordinary shampoo: tear marks, a beard coloured by food, yellowed paws. Powder No. 9 concentrates the stain-removing action on these areas.',
        'It is never used on its own: always mix it with whitening shampoo No. 5.',
      ],
      actives: 'Allantoin, salicylic acid',
      freeFrom: 'Bleach, SLS',
      metaTitle: 'Stain remover powder for white coats – PinkPawPal No. 9',
    },
    3667: {
      cardText: 'Finishing spray: volume, texture and easy combing.',
      enBref:
        'PinkPawPal Grooming Spray No. 10 is the finishing spray of the range. Sprayed on a dry or damp coat, it helps the comb glide through and gives volume and hold. With argan oil, it is suitable for cats and dogs and costs €18 in the small size.',
      benefits: ['Makes combing easier', 'Adds volume and hold', 'With argan oil'],
      usage: [
        'Spray from about 20 cm, section by section.',
        'Comb with the lie of the coat, then against it for volume.',
        'Spray again on areas that tangle.',
      ],
      description: [
        'After drying, long hair needs a last step to stay tangle-free and gain volume. No. 10 is that finishing step.',
        'It can also be used between baths to refresh the coat and make daily brushing easier.',
      ],
      actives: 'Argan oil',
      metaTitle: 'Grooming spray for cats and dogs – PinkPawPal No. 10',
    },
    3675: {
      cardText: 'Final rinse: removes residue and leaves a light, shiny coat.',
      enBref:
        'PinkPawPal Balancing Powder No. 11 is diluted in the final rinse water. With citrus extracts, it removes shampoo and conditioner residue, balances the skin and leaves a light, shiny coat that dries faster. It is suitable for cats and dogs, from €21.50.',
      benefits: ['Removes product residue', 'Balances the skin', 'Light, shiny coat'],
      usage: [
        'Dissolve the powder in a basin of lukewarm water.',
        'Pour the mixture over the whole coat, after the conditioner.',
        'Massage lightly, then squeeze out without rinsing again.',
        'Dry as usual.',
      ],
      description: [
        'Product residue left in the hair weighs it down and can irritate the skin. A final rinse with No. 11 removes it.',
        'It is the “rinse and balance” step of the PinkPawPal routine, between conditioner No. 7 and finishing spray No. 10.',
      ],
      actives: 'Citrus extracts',
      metaTitle: 'Coat balancing rinse powder – PinkPawPal No. 11',
    },
    3676: {
      cardText: 'Nourishes the coat and muscle mass from within.',
      enBref:
        'PinkPawPal Gorgeous Coat & Muscles is a powdered food supplement for cats and dogs. Rich in protein, biotin and omega-3, it nourishes the coat from within and supports muscle mass. It suits kittens and puppies and comes in 150 g and 1 kg tubs, from €25 at Pet Beauty Store.',
      benefits: ['Nourishes the coat from within', 'Supports muscle mass', 'Protein, biotin and omega-3'],
      usage: [
        'Pets from 1 to 4 kg: half a measuring scoop, twice a day, mixed into the food.',
        'Pets over 4 kg: one measuring scoop, twice a day.',
        'Give it every day for several weeks: hair grows back slowly.',
        'Ask your vet for advice if your pet follows a special diet.',
      ],
      description: [
        'A dull or dry coat often means nutritional needs are not fully met, especially during moulting, growth or show preparation.',
        'Gorgeous Coat & Muscles adds protein, biotin and omega-3 to the diet. The effect on the coat shows after several weeks.',
      ],
      actives: 'Protein, biotin, omega-3',
      metaTitle: 'Coat and muscle supplement for cats and dogs – PinkPawPal',
    },
    3677: {
      cardText: 'Daily L-lysine supplement for natural defences.',
      enBref:
        'PinkPawPal Immunity Booster is an L-lysine food supplement for cats and dogs. Given every day, it helps support the natural defences, especially in catteries, during stressful periods and in pets prone to respiratory problems. It is also suitable for kittens and puppies. Price: €26.50.',
      benefits: ['With L-lysine', 'Supports natural defences', 'Cats and dogs, from a young age'],
      usage: [
        'Pets from 1 to 4 kg: half a measuring scoop (about 60 mg), twice a day.',
        'Pets over 4 kg: one measuring scoop (about 125 mg), twice a day.',
        'Ask your vet for advice for a sick pet or one on treatment.',
      ],
      description: [
        'L-lysine is an amino acid commonly given to cats and dogs, especially in catteries and during changes (moving house, shows, a new pet at home).',
        'Immunity Booster is a supplement: it does not cure an illness. A pet that sneezes, has runny eyes or eats less must be seen by a vet.',
      ],
      actives: 'L-lysine',
      metaTitle: 'L-lysine immunity supplement for cats and dogs – PinkPawPal',
    },
    4574: {
      cardText: 'Detangling and finishing for long coats.',
      enBref:
        'The PinkPawPal grooming comb is a steel comb for detangling and finishing the long coats of cats and dogs. Its teeth glide down to the skin without pulling the hair. It comes in two models, from €32.30 at Pet Beauty Store, the exclusive distributor in France.',
      benefits: ['Strong, smooth steel teeth', 'Detangles down to the skin', 'Ideal for finishing'],
      usage: [
        'Spray Grooming Spray (No. 10) on tangled areas.',
        'Comb section by section, starting at the tips and working up to the skin.',
        'Finish against the lie of the coat for volume.',
      ],
      description: [
        'A steel comb is the basic tool for long hair: it finds the knots that a brush misses.',
        'The PinkPawPal comb is used for daily detangling as well as finishing before a show.',
      ],
      actives: 'Steel',
      metaTitle: 'Steel grooming comb for cats and dogs – PinkPawPal',
    },
    3877: {
      cardText: 'Ball tips for delicate areas: face and paws.',
      enBref:
        'PinkPawPal Ball Tip Curved scissors are 4.5-inch curved grooming scissors with rounded tips. Made of 440C stainless steel, they let you trim safely around the eyes, the face and the paw pads. Designed for groomers and breeders, they cost €75.',
      benefits: ['Rounded tips for delicate areas', 'Curved blade for rounded shapes', '440C stainless steel'],
      usage: [
        'Always keep the tips pointing away from the animal.',
        'Use the curve to round the feet and the outline of the face.',
        'Wipe and oil the blades after each use.',
      ],
      description: [
        'Delicate areas such as the eye area, paw pads and ears need scissors that do not prick. Ball tips prevent injuries if the animal moves suddenly.',
        'The 4.5-inch curved blade gives rounded, natural finishes.',
      ],
      actives: '440C stainless steel',
      metaTitle: 'Curved ball-tip grooming scissors 4.5" – PinkPawPal',
    },
    3878: {
      cardText: 'Thinning and natural finishing of cuts.',
      enBref:
        'PinkPawPal Sculpting Scissors are 4.5-inch sculpting scissors in 440C stainless steel. Their toothed blade thins the hair to blend lines and give cuts a natural finish. Designed for groomers and breeders who want precise, invisible finishing, they cost €75 at Pet Beauty Store.',
      benefits: ['Thins without marking', 'Natural finish', '440C stainless steel'],
      usage: [
        'Cut in the direction of hair growth.',
        'Work in small sections to blend lines.',
        'Clean and oil the blades after use.',
      ],
      description: [
        'After cutting with straight scissors or clippers, visible steps often remain. Sculpting scissors remove only part of the hair and soften the transition.',
        'Their 4.5-inch size makes them precise on small areas: head, paws and finishing.',
      ],
      actives: '440C stainless steel',
      metaTitle: 'Sculpting scissors 4.5" for groomers – PinkPawPal',
    },
  },
  problems: {
    larmes: {
      title: 'How do you remove tear stains in cats and dogs?',
      metaTitle: 'Tear stains in cats and dogs: how to remove them',
      symptoms: 'Brown streaks at the corner of the eye, common in Persians, Exotics and white dogs.',
      enBref:
        'To remove tear stains, clean around the eye every day with a gentle alcohol-free lotion, dry the hair well, then apply a protective powder. Already stained hair lightens over successive baths. If the eye is red or swollen, or if the discharge appears suddenly, see a vet.',
      steps: [
        'Soak a cotton pad in Eye & Facial Cleanser (No. 2).',
        'Wipe from the inner corner of the eye outwards, without rubbing, then dry.',
        'Apply a little Wink-Eye Powder (No. 1) under the eye.',
        'At bath time, focus on the area with whitening shampoo (No. 5).',
      ],
      body: `## Why do tear stains appear?
In short-nosed breeds, tears overflow onto the hair instead of draining through the tear duct. In the air they oxidise and turn the coat brown or reddish, especially on light coats.

## Is it serious?
Usually not: it is a matter of hygiene and appearance. A red eye, an eye that stays closed, or yellow or green discharge must however be seen by a vet.`,
      vetWarning: 'This advice does not replace a vet’s opinion. If there is redness or pain, or if the problem persists, see your vet.',
    },
    jaune: {
      title: 'How do you whiten a white coat that is turning yellow?',
      metaTitle: 'White coat turning yellow in dogs and cats: what to do',
      symptoms: 'White or cream coat dulled or yellowed on the muzzle, chin, paws or rear.',
      enBref:
        'To revive a white coat that is turning yellow, wash your dog or cat with a bleach-free whitening shampoo, focusing on the yellowed areas. For stubborn stains, mix a stain-removing powder into the shampoo. Finish with a conditioner to keep the hair soft, because damaged hair holds on to dirt.',
      steps: [
        'Wet the coat with lukewarm water.',
        'Apply Whitening Shampoo (No. 5) to the yellowed areas and massage.',
        'Stubborn stains: mix it with Bling Bling Powder (No. 9) and leave on.',
        'Rinse thoroughly, then apply Nourishing Conditioner (No. 7).',
      ],
      body: `## Why does white hair turn yellow?
Saliva, tears, food, urine and pollution gradually colour the hair fibre. Sebum holds this dirt in place: greasy hair turns yellow faster.

## How often should I use a whitening shampoo?
According to the brand, the whitening shampoo is gentle enough for regular use. Between baths, cleaning the muzzle and paws locally limits yellowing.`,
      vetWarning: 'This advice does not replace a vet’s opinion. If there is redness or pain, or if the problem persists, see your vet.',
    },
    gras: {
      title: 'How do you degrease a cat’s coat and prevent mats?',
      metaTitle: 'Greasy coat and mats in cats: how to degrease',
      symptoms: 'Sticky hair on the tail, neck or back, mats that come back quickly, a coat that dries badly.',
      enBref:
        'To degrease the coat of a cat or dog, apply a degreasing cream to the greasy areas before shampooing, then wash and nourish the hair with a conditioner. After drying, a finishing spray and a steel comb prevent mats from forming. This care mainly concerns long-haired cats.',
      steps: [
        'Before washing: De-Greasing Cream (No. 3) on greasy areas, massaged for 3 to 5 minutes.',
        'Wash with your usual shampoo.',
        'Apply Nourishing Conditioner (No. 7), then rinse.',
        'After drying: Grooming Spray (No. 10) and a steel comb.',
      ],
      body: `## Why does the coat become greasy?
Some animals produce more sebum, especially on the tail and along the back. Long-haired cats, entire males and animals that groom themselves less are the most affected.

## Why degrease before shampooing?
Water slides over sebum without dissolving it. A cream worked into the coat mixes with the grease, which then washes away easily with the shampoo.`,
      vetWarning: 'This advice does not replace a vet’s opinion. If there is redness or pain, or if the problem persists, see your vet.',
    },
    peau: {
      title: 'Which shampoo should I choose for an itchy cat or dog?',
      metaTitle: 'Itchy cat or dog: which shampoo to choose?',
      symptoms: 'Itching, dandruff, patchy hair loss, dry or reactive skin.',
      enBref:
        'For an itchy pet, choose a shampoo adapted to its skin: a hypoallergenic shampoo for sensitive skin, an antifungal shampoo for dandruff or itching. Finish with a rinse that removes residue. If the itching persists or patches appear, a vet’s opinion is needed.',
      steps: [
        'Sensitive skin: Hypoallergenic Shampoo (No. 4).',
        'Dandruff, itching: Skincare Shampoo (No. 6), left on for 3 to 5 minutes.',
        'Final rinse: Balancing Powder (No. 11) diluted in water.',
      ],
      body: `## Why is my pet scratching?
There are many causes: parasites, allergies, dry skin, unbalanced skin flora or badly rinsed product residue. A suitable shampoo soothes the skin but does not replace finding the cause.

## When should I see a vet?
See a vet if your pet scratches until it hurts itself, if scabs or bald patches appear, or if the itching lasts more than a few days.`,
      vetWarning: 'This advice does not replace a vet’s opinion. If there is redness or pain, or if the problem persists, see your vet.',
    },
    oreilles: {
      title: 'How do you clean your cat’s or dog’s ears?',
      metaTitle: 'Cleaning cat and dog ears: the right technique',
      symptoms: 'Dark earwax, odour, a pet that shakes its head or scratches its ears.',
      enBref:
        'To clean a cat’s or dog’s ears, once a week put a few drops of lotion into the ear canal, massage the base of the ear for 30 seconds, let your pet shake its head, then wipe the ear flap. Never use a cotton bud. A red, painful or discharging ear must be seen by a vet.',
      steps: [
        'Once a week, put a few drops of Skin & Ear Cleanser (No. 8) into the ear canal.',
        'Gently massage the base of the ear for 30 seconds.',
        'Let your pet shake its head, then wipe the ear flap with a cotton pad.',
      ],
      body: `## Why clean the ears?
Earwax protects the ear canal, but it builds up in some animals, especially those with hairy or floppy ears. Too much of it encourages odours and discomfort.

## Why avoid cotton buds?
They push earwax deeper and can damage the eardrum. The lotion and massage are enough to bring the dirt up.`,
      vetWarning: 'This advice does not replace a vet’s opinion. If there is redness or pain, or if the problem persists, see your vet.',
    },
    terne: {
      title: 'How do you bring the shine back to a dull coat?',
      metaTitle: 'Dull coat in cats and dogs: how to restore shine',
      symptoms: 'Dry, lacklustre hair, heavy shedding, a coat lacking density.',
      enBref:
        'A dull coat is treated from the outside and from within. At bath time, a nourishing conditioner makes the hair supple again. In the bowl, a supplement rich in protein, biotin and omega-3 can help the hair grow back stronger. Ask your vet if in doubt.',
      steps: [
        'Gorgeous Coat & Muscles: protein, biotin and omega-3, every day.',
        'Immunity Booster with L-lysine, every day, to support natural defences.',
        'At bath time: Nourishing Conditioner (No. 7) to nourish the hair.',
        'Ask your vet for advice if in doubt.',
      ],
      body: `## Why does a coat become dull?
Diet, moulting, age, stress or illness can dull the coat. A sudden change in the coat’s appearance deserves a vet’s opinion.

## How long before I see results?
Hair renews slowly: allow several weeks of supplements before noticing a difference.`,
      vetWarning: 'This advice does not replace a vet’s opinion. If there is redness or pain, or if the problem persists, see your vet.',
    },
  },
  article: {
    title: 'Tear stains in Persian cats: what can you do?',
    metaTitle: 'Tear stains in Persian cats: what can you do?',
    enBref:
      'In Persian cats, tear stains are managed with daily cleaning: clean around the eye with a gentle alcohol-free lotion, dry the hair well, then apply a protective powder. If the eye is red or swollen, or if the discharge starts suddenly, see a vet without delay.',
    keyPoints: [
      'Stains come from tears oxidising in the hair.',
      'Gentle daily cleaning stops them from settling in.',
      'Already stained hair lightens with baths and regrowth.',
      'A red eye or sudden discharge calls for a visit to the vet.',
    ],
    body: [
      {
        blockType: 'text',
        heading: 'Why do Persian cats get tear stains?',
        citable: 'In Persian cats, tear stains are caused by the shape of the face, which stops tears from draining normally.',
        content: `In short-nosed cats such as the Persian or the Exotic Shorthair, the tear duct is often bent or compressed. Tears then overflow onto the hair instead of draining towards the nose.

In the air they oxidise and turn the coat brown or reddish. This shows most on white, cream or silver coats.`,
      },
      {
        blockType: 'steps',
        heading: 'What daily routine should you follow?',
        items: [
          { title: 'Clean', text: 'Soak a cotton pad in eye lotion and wipe from the inner corner outwards, without rubbing.' },
          { title: 'Dry', text: 'Dry the hair carefully with a clean pad: moisture keeps the stains going.' },
          { title: 'Protect', text: 'Apply a little powder under the eye to keep the area dry until the next cleaning.' },
        ],
      },
      {
        blockType: 'productCallout',
        heading: 'The products used',
        note: 'The PinkPawPal eye routine takes just two products, numbered in order of use.',
      },
      {
        blockType: 'text',
        heading: 'How do you get rid of stains that are already there?',
        content: `Stained hair does not turn white again overnight. It lightens over successive baths with a whitening shampoo, then disappears as the coat grows back.

At bath time, focus on the eye area with Whitening & Silky Shampoo (No. 5), carefully avoiding the eye itself.`,
      },
      {
        blockType: 'mistakes',
        heading: 'Mistakes to avoid',
        items: [
          { text: 'Rubbing hard or using wipes made for humans.' },
          { text: 'Cutting the hair right up to the eye: it pricks and causes more tears.' },
          { text: 'Leaving the hair damp after cleaning.' },
          { text: 'Using a whitening product close to the eye.' },
        ],
      },
    ],
  },
  pages: {
    home: {
      title: 'Home',
      slug: 'home',
      metaTitle: 'PinkPawPal France – grooming care for cats and dogs',
      enBref:
        'PinkPawPal is a grooming care brand for cats and dogs, created in Thailand by Persian cat breeders. In France, its 16 products are sold by Pet Beauty Store, its exclusive distributor, from €17.99 to €75, with delivery across the whole European Union.',
      layout: [
        {
          blockType: 'hero',
          title: 'The right PinkPawPal care for your cat or dog',
          text: 'Professional grooming products that are easy to use at home. Tell us what is wrong and we will show you what to do.',
          image: 'product:3670',
          links: [
            { ref: 'page:solutions', label: 'Find a solution' },
            { ref: 'page:products', label: 'See the 16 products' },
          ],
        },
        { blockType: 'problemGrid', heading: 'What is your pet’s problem?' },
        {
          blockType: 'features',
          items: [
            { icon: 'truck', title: 'Delivery across Europe', text: 'Free from €69 in France' },
            { icon: 'shield', title: 'Exclusive distributor', text: 'Imported directly from Thailand' },
            { icon: 'chat', title: 'Free advice', text: 'A question? We will answer' },
          ],
        },
        {
          blockType: 'steps',
          heading: 'How does it work?',
          style: 'cards',
          items: [
            { title: 'Choose the problem', text: 'Stains, yellowed coat, mats, skin, ears…' },
            { title: 'Follow the guide', text: 'The steps and the products, one by one.' },
            { title: 'Order online', text: 'From Pet Beauty Store, delivered to your door in Europe.' },
          ],
        },
        {
          blockType: 'productGrid',
          heading: 'Our most popular products',
          products: [3670, 3666, 3668, 3672],
          link: [{ ref: 'page:products', label: 'See all products' }],
        },
        {
          blockType: 'duo',
          heading: 'Who are we?',
          columns: [
            {
              image: 'logo:pinkpawpal',
              title: 'The brand',
              text: 'Pat and Chate have bred Persian cats in Bangkok since 2012. They created these products for their own show cats.',
            },
            {
              image: 'logo:petbeautystore',
              title: 'The distributor',
              text: 'A French grooming shop, Pet Beauty Store imports the range and delivers it to pet owners and professionals.',
            },
          ],
          link: [{ ref: 'page:about', label: 'Our story' }],
        },
        {
          blockType: 'faq',
          heading: 'Your questions',
          source: 'selected',
          faqs: ['ou-acheter', 'prix', 'chiens'],
          link: [{ ref: 'page:faq', label: 'All questions' }],
        },
        {
          blockType: 'callout',
          title: 'Are you a groomer, breeder or pet shop?',
          text: 'Get our trade prices.',
          tone: 'navy',
          link: [{ ref: 'page:pros', label: 'Professional area' }],
        },
      ],
    },
    solutions: {
      title: 'Find a solution',
      slug: 'solutions',
      metaTitle: 'Cat and dog coat problems: the PinkPawPal solution',
      enBref:
        'Tear stains, a white coat turning yellow, greasy hair, itchy skin, dirty ears or a dull coat: choose your cat’s or dog’s problem. For each one, we explain what to do step by step and which PinkPawPal products to use, and remind you when to see a vet.',
      layout: [
        {
          blockType: 'hero',
          title: 'Find a solution',
          text: 'Choose what is wrong: we explain what to do and which products to use.',
        },
        {
          blockType: 'steps',
          heading: 'The full bath in 6 steps',
          intro: 'PinkPawPal products carry a number on the label: it helps you use them in the right order.',
          style: 'list',
          items: [
            { title: 'Degrease', text: 'greasy areas with De-Greasing Cream (No. 3).' },
            { title: 'Wash', text: 'with the right shampoo: No. 4 sensitive skin, No. 5 white coat, No. 6 problem skin.' },
            { title: 'Remove stains', text: 'if needed with Bling Bling Powder (No. 9).' },
            { title: 'Nourish', text: 'with Nourishing Conditioner (No. 7).' },
            { title: 'Rinse', text: 'one last time with Balancing Powder (No. 11).' },
            { title: 'Dry and style', text: 'with Grooming Spray (No. 10) and the comb.' },
          ],
        },
      ],
    },
    products: {
      title: 'Products',
      slug: 'products',
      metaTitle: 'All PinkPawPal products: prices and advice',
      enBref:
        'The PinkPawPal range sold in France has 16 products: 11 numbered care products from No. 1 to No. 11, 2 food supplements and 3 grooming tools. Prices range from €17.99 to €75 at Pet Beauty Store. The shampoos cost €21 in the small size.',
      layout: [
        {
          blockType: 'hero',
          title: 'All PinkPawPal products',
          text: '16 products for bathing, eyes, ears and coat. Prices checked at Pet Beauty Store in December 2026.',
          links: [{ ref: 'page:solutions', label: 'Not sure what to choose?' }],
        },
        { blockType: 'productGrid', groupByFamily: true },
        {
          blockType: 'table',
          heading: 'Which shampoo should you choose?',
          columns: [{ label: 'Shampoo' }, { label: 'For whom?' }, { label: 'Key ingredients' }],
          rows: [
            { cells: [{ value: 'Hypoallergenic (No. 4)' }, { value: 'Sensitive skin, kittens and puppies' }, { value: 'Chamomile, coconut, vitamin E' }] },
            { cells: [{ value: 'Whitening (No. 5)' }, { value: 'White or light coat turning yellow' }, { value: 'Collagen, keratin, coconut, butterfly pea' }] },
            { cells: [{ value: 'Skincare (No. 6)' }, { value: 'Itching, dandruff' }, { value: 'Keratin, biotin, salicylic acid' }] },
          ],
        },
      ],
    },
    articles: {
      title: 'Advice',
      slug: 'advice',
      metaTitle: 'Cat and dog grooming advice – PinkPawPal France',
      enBref:
        'Our grooming advice gives simple answers to everyday questions: how to remove tear stains, whiten a yellowing coat, degrease the hair, clean the ears or prepare a cat for a show. Every article is written by the Pet Beauty Store team and dated.',
      layout: [
        {
          blockType: 'hero',
          title: 'Grooming advice',
          text: 'Simple answers to everyday questions about bathing, eyes, ears and coat.',
        },
        { blockType: 'problemGrid', heading: 'By problem' },
        { blockType: 'articleList', heading: 'All articles', limit: 24 },
      ],
    },
    faq: {
      title: 'Frequently asked questions',
      slug: 'faq',
      metaTitle: 'PinkPawPal FAQ: prices, where to buy, how to use',
      enBref:
        'Here you will find answers to the most common questions about PinkPawPal: where to buy the brand in France, how much the products cost, how they are delivered, how to use them and how to become a reseller. Pet Beauty Store, the exclusive distributor, answers any other question by email or phone.',
      layout: [
        {
          blockType: 'hero',
          title: 'Frequently asked questions',
          text: 'Answers to the questions we are asked most often.',
        },
        { blockType: 'faq', source: 'all' },
        {
          blockType: 'callout',
          title: 'Can’t find your answer?',
          tone: 'cream',
          link: [{ ref: 'page:contact', label: 'Contact us' }],
        },
      ],
    },
    pros: {
      title: 'Professionals',
      slug: 'professionals',
      metaTitle: 'PinkPawPal for groomers and breeders: trade account',
      enBref:
        'Groomers, breeders and handlers can buy PinkPawPal care products at trade prices from Pet Beauty Store, the exclusive distributor in France. You simply create a trade account in the shop. The large T2 and T3 sizes are made for daily use in a salon or cattery, with delivery across Europe.',
      layout: [
        {
          blockType: 'hero',
          title: 'PinkPawPal for groomers and breeders',
          text: 'Care products created by Persian breeders for their own show cats, in professional sizes and at trade prices.',
          links: [{ ref: 'url:#compte-pro', label: 'Create my trade account' }],
        },
        {
          blockType: 'features',
          heading: 'Why professionals choose PinkPawPal',
          items: [
            { icon: 'trophy', title: 'Made for shows', text: 'Created by breeders and cat show judges.' },
            { icon: 'box', title: 'Large sizes', text: 'T2 and T3 bottles for the salon and the cattery.' },
            { icon: 'tag', title: 'Trade prices', text: 'Dedicated prices with a Pet Beauty Store trade account.' },
            { icon: 'truck', title: 'Delivered in Europe', text: 'Shipping to all 27 EU countries.' },
          ],
        },
        {
          blockType: 'steps',
          heading: 'A numbered bath routine that is easy to pass on',
          intro: 'Every product carries a number: your team follows the same order, bath after bath.',
          style: 'list',
          items: [
            { title: 'Degrease', text: 'before washing, with De-Greasing Cream (No. 3).' },
            { title: 'Wash', text: 'with the right shampoo for the coat: No. 4, No. 5 or No. 6.' },
            { title: 'Nourish then rinse', text: 'with Nourishing Conditioner (No. 7) and Balancing Powder (No. 11).' },
            { title: 'Finish', text: 'with Grooming Spray (No. 10), the PinkPawPal comb and scissors.' },
          ],
        },
        {
          blockType: 'contactCta',
          heading: 'Open a trade account',
          intro: 'You sign up on Pet Beauty Store. Once your account is approved, trade prices are shown across the whole PinkPawPal range.',
          target: 'pro',
          showContactCard: true,
        },
        { blockType: 'faq', heading: 'Questions from professionals', source: 'selected', faqs: ['compte-pro', 'qui-distribue', 'blanchissant-taille'] },
        {
          blockType: 'callout',
          title: 'Do you run a pet shop or a store?',
          text: 'Discover our conditions for reselling PinkPawPal.',
          tone: 'navy',
          link: [{ ref: 'page:resellers', label: 'Reseller area' }],
        },
      ],
    },
    resellers: {
      title: 'Resellers',
      slug: 'resellers',
      metaTitle: 'Sell PinkPawPal in France: become a reseller',
      enBref:
        'Pet shops, specialist stores and online retailers can resell PinkPawPal by buying from Pet Beauty Store, the exclusive wholesale distributor of the brand in France. Opening a trade account in the shop gives access to wholesale prices on all 16 products, delivered across the European Union.',
      layout: [
        {
          blockType: 'hero',
          title: 'Become a PinkPawPal reseller',
          text: 'Pet shops, stores and online retailers: offer your customers a care brand trusted by breeders, straight from the exclusive distributor.',
          links: [{ ref: 'url:#compte-pro', label: 'Create my trade account' }],
        },
        {
          blockType: 'features',
          heading: 'Why resell PinkPawPal?',
          items: [
            { icon: 'shield', title: 'Exclusive distributor', text: 'Genuine products, imported directly from Thailand.' },
            { icon: 'paw', title: 'A clear range', text: '16 numbered products, easy to recommend.' },
            { icon: 'chat', title: 'Advice content', text: 'Guides in 5 languages for your customers.' },
            { icon: 'truck', title: 'Delivery across Europe', text: 'Restocking shipped throughout the EU.' },
          ],
        },
        {
          blockType: 'steps',
          heading: 'How do you become a reseller?',
          style: 'cards',
          items: [
            { title: 'Create your trade account', text: 'On Pet Beauty Store, with your company details.' },
            { title: 'Access wholesale prices', text: 'Once the account is approved, across the whole PinkPawPal range.' },
            { title: 'Order and resell', text: 'Delivery in France and throughout the European Union.' },
          ],
        },
        {
          blockType: 'contactCta',
          heading: 'Open your reseller account',
          intro: 'A question about reselling conditions before signing up? Call or email us.',
          target: 'pro',
          showContactCard: true,
        },
        { blockType: 'faq', heading: 'Questions from resellers', source: 'selected', faqs: ['revendeur', 'qui-distribue', 'authentiques'] },
      ],
    },
    about: {
      title: 'About us',
      slug: 'about',
      metaTitle: 'PinkPawPal and Pet Beauty Store: who are we?',
      enBref:
        'PinkPawPal is a Thai grooming care brand for cats and dogs, created by Pat and Chate, Persian cat breeders since 2012. Pet Beauty Store, a grooming shop based in Angliers, Charente-Maritime, is its exclusive wholesale distributor in France and delivers across the European Union.',
      layout: [
        {
          blockType: 'hero',
          title: 'Who are we?',
          text: 'A brand created by breeders, distributed in France by a grooming shop.',
        },
        {
          blockType: 'duo',
          columns: [
            {
              image: 'logo:pinkpawpal',
              title: 'The brand',
              text: 'Pat and Chate live in Bangkok with three generations of their family and have shared their lives with cats for more than 14 years. In 2012 they opened their Persian cattery. For their show cats they created their own care products, now made in their factory in Thailand.',
            },
            {
              image: 'logo:petbeautystore',
              title: 'The distributor',
              text: 'Pet Beauty Store is a French shop specialising in grooming, care and equipment for pets. It imports PinkPawPal directly and delivers to pet owners and professionals across Europe.',
              link: [{ ref: 'url:https://www.petbeautystore.com/en/', label: 'Visit the shop' }],
            },
          ],
        },
        { blockType: 'identity', heading: 'PinkPawPal at a glance' },
        { blockType: 'faq', heading: 'Questions about the brand', source: 'selected', faqs: ['origine', 'qui-distribue', 'authentiques'] },
      ],
    },
    contact: {
      title: 'Contact',
      slug: 'contact',
      metaTitle: 'Contact PinkPawPal France – Pet Beauty Store',
      enBref:
        'For any question about a PinkPawPal product or an order, contact Pet Beauty Store, the exclusive distributor in France: by phone on +33 9 52 71 07 97, by email at contact@petbeautystore.com or through the shop’s contact page. The team replies in French, English, Italian, Spanish and German.',
      layout: [
        {
          blockType: 'hero',
          title: 'Contact us',
          text: 'A question about a product or an order? The Pet Beauty Store team replies in French, English, Italian, Spanish and German.',
        },
        {
          blockType: 'contactCta',
          heading: 'Pet Beauty Store, exclusive distributor',
          intro: 'Email or call us: we will advise you on the right care and follow up your order.',
          target: 'contact',
          showContactCard: true,
        },
        { blockType: 'faq', heading: 'Before you write to us', source: 'selected', faqs: ['ou-acheter', 'livraison-gratuite', 'etranger'] },
      ],
    },
    legal: {
      title: 'Legal notice',
      slug: 'legal-notice',
      enBref:
        'The PinkPawPal France website is published by Pet Beauty Store, a simplified joint-stock company with a share capital of €200, 16 rue des Boulines, 17540 Angliers, France, exclusive distributor of the PinkPawPal brand in France. It is hosted by OVH in Roubaix. This page sets out the publisher, the publication director, the host and intellectual property rules.',
      layout: [
        { blockType: 'hero', title: 'Legal notice' },
        {
          blockType: 'richText',
          content: `## Publisher
The PinkPawPal France website is published by **Pet Beauty Store**, a French simplified joint-stock company (SAS) with a share capital of €200, registered with the La Rochelle Trade and Companies Register under number 832 104 731.

Registered office: 16 rue des Boulines, 17540 Angliers, France. SIRET: 832 104 731 00027. EU VAT number: FR 96 832 104 731. Phone: +33 9 52 71 07 97. Email: contact@petbeautystore.com.

Publication director: Céline Bruel.

## Host
OVH SAS, 2 rue Kellermann, 59100 Roubaix, France ([ovhcloud.com](https://www.ovhcloud.com/en/)).

## Purpose of the website
This website presents the PinkPawPal brand and gives grooming advice. It does not sell anything directly: the “Buy” buttons lead to the [petbeautystore.com](https://www.petbeautystore.com/en/) shop, whose terms and conditions of sale apply to orders.

The information published does not constitute veterinary advice. For a sick or injured animal, see a vet.

## Intellectual property
The PinkPawPal trademark, logos and visuals belong to their owner and are used by Pet Beauty Store as part of its exclusive distribution. The texts on this website are the property of Pet Beauty Store. Any reproduction without prior written permission is prohibited.

## External links
The website links to third-party sites, in particular the Pet Beauty Store shop. Pet Beauty Store is not responsible for the content of sites it does not control.

## Applicable law
This legal notice is governed by French law.`,
        },
      ],
    },
    privacy: {
      title: 'Privacy policy',
      slug: 'privacy',
      enBref:
        'The PinkPawPal France website has no forms and asks for no personal data. Only anonymous audience measurement, carried out with Matomo hosted in Europe and without cookies, counts visits to improve the site. Orders and exchanges with Pet Beauty Store are covered by the shop’s own privacy policy.',
      layout: [
        { blockType: 'hero', title: 'Privacy policy' },
        {
          blockType: 'richText',
          content: `## Data controller
Pet Beauty Store, 16 rue des Boulines, 17540 Angliers, France. Email: contact@petbeautystore.com.

## Data collected on this website
No personal data is requested: the website has no form, no account and no newsletter.

## Audience measurement
We use Matomo, hosted in the European Union, configured without cookies and with anonymised IP addresses. These statistics are only used to understand which pages are useful and are never shared with third parties.

## Links to the shop
When you click “Buy” or “Contact Pet Beauty Store”, you leave this website. Your data is then processed under [Pet Beauty Store’s policy](https://www.petbeautystore.com/en/).

## Your rights
For any question about your data, email contact@petbeautystore.com. You can also contact the French data protection authority, the CNIL ([cnil.fr](https://www.cnil.fr)).`,
        },
      ],
    },
    cookies: {
      title: 'Cookies',
      slug: 'cookies',
      enBref:
        'The PinkPawPal France website sets no advertising cookies and no tracking cookies. Matomo audience measurement works without cookies and with anonymised IP addresses, which exempts it from consent under the recommendations of the French data protection authority, the CNIL. No banner is therefore shown when you browse this site.',
      layout: [
        { blockType: 'hero', title: 'Cookies' },
        {
          blockType: 'richText',
          content: `## Cookies set
None. The website sets no advertising cookies, no social media cookies and no audience measurement cookies.

## Cookie-free audience measurement
Matomo, hosted in the European Union, counts visits without cookies and with anonymised IP addresses. This setup meets the consent exemption defined by the CNIL.

## Third-party sites
The Pet Beauty Store shop, which the “Buy” buttons lead to, manages its own cookies and its own consent banner.`,
        },
      ],
    },
  },
}
